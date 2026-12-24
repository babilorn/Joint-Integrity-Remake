#!/usr/bin/env python3
"""
Generate realistic Thai/English industrial training narration using Gemini 3.8 Flash TTS
(`gemini-3.8-flash-tts`) via the official `google-genai` Interactions API, normalize with
FFmpeg (-16 LUFS, 48kHz stereo), output Remotion `timings.json`, and optionally mux onto
existing 16:9 MP4 renders synced to exact scene boundaries.

Usage:
    python generate_gemini_tts.py
    python generate_gemini_tts.py --voice Kore --mux
"""

import argparse
import base64
import json
import os
import re
import subprocess
import sys
import time
from pathlib import Path

from google import genai

# Exact scene boundaries measured from the 169.467s (5084 frames @ 30fps) MP4 renders
MP4_SCENE_SLOTS = {
    "scene1_intro": (0.000000, 14.633333),
    "scene2_isolation_blind": (14.633333, 35.233333),
    "scene3_iso_drawing": (35.233333, 63.733333),
    "scene4_check_sheet": (63.733333, 93.166667),
    "scene5_centerline": (93.166667, 134.400000),
    "scene6_parallelism": (134.400000, 169.466667),
}

DEFAULT_STYLE = (
    "Clear, warm, natural, professional Thai female industrial safety and engineering "
    "training instructor. Speak smoothly at a steady, confident, easy-to-follow instructional "
    "pace with natural Thai intonation and crisp pronunciation of English technical terms "
    "(ASME PCC-1, Flange Alignment, Isolation Blind List, Class Rating, ISO Drawing, "
    "Job Owner, Joint Checker, Centerline High-Low, Parallelism)."
)


def load_env_defaults() -> dict[str, str]:
    """Load key=value pairs from local .env or fallback .env files into a dict."""
    loaded: dict[str, str] = {}
    candidate_envs = [
        Path.cwd() / ".env",
        Path(r"C:\Users\user4\lemo-opuscar\automation\.env"),
        Path(r"C:\Users\user4\Documents\video-pipeline\.env"),
    ]
    for env_path in reversed(candidate_envs):
        if env_path.exists():
            for line in env_path.read_text(encoding="utf-8", errors="ignore").splitlines():
                line = line.strip()
                if not line or line.startswith("#") or "=" not in line:
                    continue
                k, v = line.split("=", 1)
                k = k.strip()
                v = v.strip().strip('"').strip("'")
                if k and v:
                    loaded[k] = v
    return loaded


def get_env_setting(key: str, default: str, env_map: dict[str, str]) -> str:
    return os.environ.get(key, "").strip() or env_map.get(key, "").strip() or default


def load_api_key(env_map: dict[str, str]) -> str:
    """Resolve GEMINI_API_KEY from environment or known local .env files."""
    key = get_env_setting("GEMINI_API_KEY", "", env_map)
    if key:
        return key
    raise RuntimeError(
        "GEMINI_API_KEY not found. Set the GEMINI_API_KEY environment variable or place it in .env."
    )


def probe_duration(path: Path) -> float:
    out = subprocess.check_output(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            str(path),
        ],
        text=True,
    ).strip()
    return float(out)


def synthesize_scene(
    client: genai.Client,
    text: str,
    voice: str,
    style: str,
    model: str,
    out_wav: Path,
    retries: int = 3,
) -> None:
    last_err = None
    for attempt in range(1, retries + 1):
        try:
            interaction = client.interactions.create(
                model=model,
                input=[
                    {
                        "type": "user_input",
                        "content": [
                            {
                                "type": "text",
                                "text": text,
                                "annotations": [
                                    {
                                        "type": "speech_metadata",
                                        "style": style,
                                    }
                                ],
                            }
                        ],
                    }
                ],
                response_format={"type": "audio"},
                generation_config={
                    "speech_config": [
                        {"voice": voice},
                    ]
                },
            )
            if not interaction.output_audio or not interaction.output_audio.data:
                raise RuntimeError("Empty audio response from Gemini TTS API")

            audio_bytes = base64.b64decode(interaction.output_audio.data)
            out_wav.write_bytes(audio_bytes)
            return
        except Exception as exc:
            last_err = exc
            wait_s = 2 * attempt
            print(f"  [retry {attempt}/{retries}] {exc} — waiting {wait_s}s...", flush=True)
            time.sleep(wait_s)
    raise RuntimeError(f"Failed to synthesize {out_wav.name}: {last_err}")


def normalize_clip(in_wav: Path, out_mp3: Path, speed: float = 1.0) -> float:
    """Trim outer dead air, optionally adjust speech speed, and loudnorm to -16 LUFS, 48kHz stereo MP3."""
    filters = [
        "silenceremove=start_periods=1:start_duration=0.05:start_threshold=-45dB",
        "areverse",
        "silenceremove=start_periods=1:start_duration=0.05:start_threshold=-45dB",
        "areverse",
    ]
    if abs(speed - 1.0) > 0.001:
        filters.append(f"atempo={speed:.4f}")
    filters.append("loudnorm=I=-16:TP=-1.5:LRA=11")
    af = ",".join(filters)
    subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-v",
            "error",
            "-i",
            str(in_wav),
            "-af",
            af,
            "-ar",
            "48000",
            "-ac",
            "2",
            "-b:a",
            "192k",
            str(out_mp3),
        ],
        check=True,
    )
    return probe_duration(out_mp3)


def build_synced_master_audio(
    scenes_meta: list[dict],
    out_master_wav: Path,
    total_duration: float = 169.466667,
) -> None:
    """Fit each scene's normalized MP3 into its exact MP4 scene slot and mix to master WAV."""
    inputs = []
    filter_parts = []
    mix_labels = []

    for idx, scene in enumerate(scenes_meta):
        sid = scene["id"]
        clip_path = Path(scene["localPath"])
        clip_dur = scene["audioDurationSec"]
        slot_start, slot_end = MP4_SCENE_SLOTS[sid]
        slot_dur = slot_end - slot_start

        # Original Remotion composition offsets audio by 8 frames (~0.267s)
        audio_start = slot_start + 0.267
        # Leave at least 0.55s breathing room before the next scene cut (0.9s on final scene)
        tail_pad = 0.90 if idx == len(scenes_meta) - 1 else 0.55
        max_speech = slot_dur - 0.267 - tail_pad

        tempo = 1.0
        if clip_dur > max_speech:
            tempo = min(clip_dur / max_speech, 1.35)
            print(
                f"  [sync] {sid}: {clip_dur:.2f}s > slot {max_speech:.2f}s -> atempo={tempo:.3f}x"
            )
        else:
            print(
                f"  [sync] {sid}: {clip_dur:.2f}s fits slot {max_speech:.2f}s cleanly (1.000x)"
            )

        inputs.extend(["-i", str(clip_path)])
        delay_ms = int(round(audio_start * 1000))
        chain = f"[{idx}:a]"
        if tempo > 1.001:
            chain += f"atempo={tempo:.4f},"
        chain += f"adelay={delay_ms}|{delay_ms},apad=whole_dur={total_duration:.6f}[a{idx}]"
        filter_parts.append(chain)
        mix_labels.append(f"[a{idx}]")

    mix_expr = (
        "".join(mix_labels)
        + f"amix=inputs={len(mix_labels)}:duration=first:normalize=0,"
        + f"atrim=0:{total_duration:.6f},"
        + "loudnorm=I=-16:TP=-1.5:LRA=11[out]"
    )
    filter_complex = ";".join(filter_parts + [mix_expr])

    subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-v",
            "error",
            *inputs,
            "-filter_complex",
            filter_complex,
            "-map",
            "[out]",
            "-ar",
            "48000",
            "-ac",
            "2",
            "-c:a",
            "pcm_s16le",
            str(out_master_wav),
        ],
        check=True,
    )


DEFAULT_MALE_STYLE = (
    "Natural, relaxed, warm, conversational yet authoritative Thai male senior piping engineer "
    "and industrial trainer. Speak smoothly like explaining to colleagues on site — natural "
    "Thai cadence and breathing pauses, not robotic or stiff newsreader tone, with clear natural "
    "pronunciation of English engineering terms (ASME PCC-1, Flange Alignment, Isolation Blind List, "
    "Class Rating, ISO Drawing, Job Owner, Joint Checker, Centerline High-Low, Parallelism)."
)


def mux_videos(
    master_wav: Path,
    workspace: Path,
    target_videos: list[str],
    out_suffix: str = "gemini-tts",
) -> None:
    for name in target_videos:
        src = workspace / name
        if not src.exists():
            continue
        stem = src.stem
        dst = workspace / f"{stem}-{out_suffix}.mp4"
        print(f"Muxing {src.name} -> {dst.name} ...", flush=True)
        subprocess.run(
            [
                "ffmpeg",
                "-y",
                "-v",
                "error",
                "-i",
                str(src),
                "-i",
                str(master_wav),
                "-map",
                "0:v:0",
                "-map",
                "1:a:0",
                "-c:v",
                "copy",
                "-c:a",
                "aac",
                "-b:a",
                "192k",
                "-ar",
                "48000",
                "-ac",
                "2",
                "-movflags",
                "+faststart",
                "-shortest",
                str(dst),
            ],
            check=True,
        )
        print(f"  Created: {dst}", flush=True)


def main() -> None:
    env_map = load_env_defaults()
    default_model = get_env_setting("GEMINI_TTS_MODEL", "gemini-3.8-flash-tts", env_map)
    default_voice = get_env_setting("GEMINI_TTS_VOICE", "Kore", env_map)
    default_speed = float(get_env_setting("VOICE_SPEED", "1.0", env_map))

    parser = argparse.ArgumentParser(description="Generate Gemini 3.8 Flash TTS narration.")
    parser.add_argument("--script", default="Skills/script.json", help="Path to script.json")
    parser.add_argument("--out-dir", default="audio_gemini", help="Output directory for audio")
    parser.add_argument("--model", default=default_model, help="Gemini TTS model")
    parser.add_argument("--voice", default=default_voice, help="Prebuilt voice name (e.g., Kore, Charon, Sulafat)")
    parser.add_argument("--speed", type=float, default=default_speed, help="Speech tempo multiplier (e.g., 1.06)")
    parser.add_argument("--style", default="", help="Speech style annotation (auto-selected by voice gender if omitted)")
    parser.add_argument("--male", action="store_true", help="Adapt Thai polite particle ค่ะ -> ครับ and use natural male engineer style")
    parser.add_argument("--force", action="store_true", help="Re-synthesize even if raw WAV exists")
    parser.add_argument("--mux", action="store_true", help="Mux synced audio onto existing MP4s")
    parser.add_argument(
        "--targets",
        nargs="+",
        default=[
            "joint-integrity-hybrid.mp4",
            "joint-integrity-3d.mp4",
            "joint-integrity-pilot.mp4",
        ],
        help="Target MP4 filenames to mux when --mux is enabled",
    )
    parser.add_argument("--out-suffix", default="gemini-tts", help="Output filename suffix for muxed MP4s")
    args = parser.parse_args()

    is_male = args.male or args.voice.lower() in {"charon", "puck", "fenrir", "orus", "alnilam", "rasalgethi"}
    style = args.style or (DEFAULT_MALE_STYLE if is_male else DEFAULT_STYLE)

    workspace = Path.cwd()
    script_path = workspace / args.script
    data = json.loads(script_path.read_text(encoding="utf-8"))
    fps = int(data.get("fps", 30))

    out_dir = workspace / args.out_dir
    raw_dir = out_dir / "raw"
    raw_dir.mkdir(parents=True, exist_ok=True)

    api_key = load_api_key(env_map)
    client = genai.Client(api_key=api_key, http_options={"api_version": "v1beta", "timeout": 60000})

    scenes = data["scenes"]
    scenes_meta = []
    total_frames = 0

    for idx, scene in enumerate(scenes):
        sid = scene["id"]
        narration = scene["narration"]
        if is_male:
            narration = narration.replace("ค่ะ", "ครับ")
        raw_wav = raw_dir / f"{sid}.wav"
        norm_mp3 = out_dir / f"{sid}.mp3"

        if args.force or not raw_wav.exists() or raw_wav.stat().st_size == 0:
            print(f"[{idx+1}/{len(scenes)}] Synthesizing {sid} ({args.model}, voice={args.voice})...", flush=True)
            synthesize_scene(
                client=client,
                text=narration,
                voice=args.voice,
                style=style,
                model=args.model,
                out_wav=raw_wav,
            )
        else:
            print(f"[{idx+1}/{len(scenes)}] Reusing cached {raw_wav.name}", flush=True)

        dur = normalize_clip(raw_wav, norm_mp3, speed=args.speed)
        pad = 1.8 if idx == len(scenes) - 1 else 1.2
        dur_frames = round((dur + pad) * fps)
        total_frames += dur_frames

        print(f"  -> {norm_mp3.name}: {dur:.2f}s ({dur_frames} frames @ {fps}fps)", flush=True)
        scenes_meta.append(
            {
                "id": sid,
                "title": scene["title"],
                "subtitle": scene["subtitle"],
                "audioFile": f"audio/{sid}.mp3",
                "localPath": str(norm_mp3),
                "audioDurationSec": round(dur, 3),
                "durationInFrames": dur_frames,
            }
        )

    timings_path = out_dir / "timings.json"
    timings_payload = {
        "title": data.get("title", ""),
        "ttsEngine": f"gemini:{args.model}",
        "voice": args.voice,
        "fps": fps,
        "width": data.get("width", 1920),
        "height": data.get("height", 1080),
        "totalFrames": total_frames,
        "scenes": [
            {k: v for k, v in s.items() if k != "localPath"} for s in scenes_meta
        ],
    }
    timings_path.write_text(
        json.dumps(timings_payload, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    print(f"\nWrote {timings_path} (total {total_frames} frames / {total_frames/fps:.2f}s)")

    if args.mux:
        master_wav = out_dir / "master_synced_169s.wav"
        print("\nBuilding synced 169.47s master audio track...", flush=True)
        build_synced_master_audio(scenes_meta, master_wav)
        mux_videos(
            master_wav,
            workspace,
            args.targets,
            out_suffix=args.out_suffix,
        )


if __name__ == "__main__":
    main()
