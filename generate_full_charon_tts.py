import base64
import json
import os
import shutil
import subprocess
import time
from pathlib import Path
from google import genai

ROOT = Path(r"C:\Users\PC\.gemini\antigravity\scratch\joint-integrity-remake")

MALE_STYLE = (
    "Natural, relaxed, warm, conversational yet authoritative Thai male senior piping engineer "
    "and industrial trainer. Speak smoothly like explaining to colleagues on site — natural "
    "Thai cadence and breathing pauses, clear pronunciation of English engineering terms "
    "(ASME B16.5, ASME B16.47, ASME PCC-1, Weld Neck, Slip-On, Socket Weld, Raised Face, RTJ, "
    "Flange Alignment, Rotational Two-Hole, Fingernail Test, Spiral Wound Gasket, Job Owner)."
)

def load_env() -> dict[str, str]:
    env = {}
    p = ROOT / ".env"
    if p.exists():
        for line in p.read_text(encoding="utf-8", errors="ignore").splitlines():
            line = line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            k, v = line.split("=", 1)
            env[k.strip()] = v.strip().strip('"').strip("'")
    return env

def probe_duration(path: Path) -> float:
    out = subprocess.check_output(
        [
            "ffprobe", "-v", "error", "-show_entries", "format=duration",
            "-of", "default=noprint_wrappers=1:nokey=1", str(path),
        ],
        text=True,
    ).strip()
    return float(out)

def normalize_clip(in_wav: Path, out_mp3: Path, speed: float) -> float:
    filters = [
        "silenceremove=start_periods=1:start_duration=0.05:start_threshold=-46dB",
        "areverse",
        "silenceremove=start_periods=1:start_duration=0.05:start_threshold=-50dB",
        "areverse",
    ]
    if abs(speed - 1.0) > 0.001:
        filters.append(f"atempo={speed:.4f}")
    filters.append("loudnorm=I=-16:TP=-1.5:LRA=11")
    subprocess.run(
        [
            "ffmpeg", "-y", "-v", "error", "-i", str(in_wav),
            "-af", ",".join(filters),
            "-ar", "48000", "-ac", "2", "-b:a", "192k", str(out_mp3),
        ],
        check=True,
    )
    return probe_duration(out_mp3)

def synth(client: genai.Client, text: str, voice: str, model: str, out_wav: Path) -> str:
    models_to_try = [model]
    if model != "gemini-3.8-flash-lite-tts":
        models_to_try.append("gemini-3.8-flash-lite-tts")

    last_err = None
    for m in models_to_try:
        for attempt in range(1, 4):
            try:
                interaction = client.interactions.create(
                    model=m,
                    input=[{
                        "type": "user_input",
                        "content": [{
                            "type": "text",
                            "text": text,
                            "annotations": [{"type": "speech_metadata", "style": MALE_STYLE}],
                        }],
                    }],
                    response_format={"type": "audio"},
                    generation_config={"speech_config": [{"voice": voice}]},
                )
                if not interaction.output_audio or not interaction.output_audio.data:
                    raise RuntimeError("Empty audio data")
                out_wav.write_bytes(base64.b64decode(interaction.output_audio.data))
                return m
            except Exception as exc:
                last_err = exc
                msg = str(exc)
                print(f"  [{m} attempt {attempt}] {msg[:140]}", flush=True)
                if "429" in msg or "RESOURCE_EXHAUSTED" in msg or "quota" in msg.lower():
                    break  # immediately fall back to lite model
                time.sleep(2 * attempt)
    raise RuntimeError(f"TTS failed for {out_wav.name}: {last_err}")

def main():
    env = load_env()
    api_key = os.environ.get("GEMINI_API_KEY") or env.get("GEMINI_API_KEY", "")
    voice = env.get("GEMINI_TTS_VOICE", "Charon")
    model = env.get("GEMINI_TTS_MODEL", "gemini-3.8-flash-tts")
    speed = float(env.get("VOICE_SPEED", "1.06"))

    # Ensure offline fonts are copied to public/fonts/
    pub_fonts = ROOT / "public" / "fonts"
    pub_fonts.mkdir(parents=True, exist_ok=True)
    for f in (ROOT / "assets" / "fonts").glob("*.ttf"):
        shutil.copy2(f, pub_fonts / f.name)

    data = json.loads((ROOT / "script_part1_full.json").read_text(encoding="utf-8"))
    fps = int(data.get("fps", 30))

    pub_audio = ROOT / "public" / "audio_full"
    raw_dir = ROOT / "audio_full_charon" / "raw"
    pub_audio.mkdir(parents=True, exist_ok=True)
    raw_dir.mkdir(parents=True, exist_ok=True)

    client = genai.Client(api_key=api_key, http_options={"api_version": "v1beta", "timeout": 60000})

    timings = []
    total_frames = 0

    for idx, s in enumerate(data["scenes"]):
        sid = s["id"]
        out_mp3 = pub_audio / f"{sid}.mp3"

        if "reuseCharon" in s:
            src_mp3 = ROOT / "audio_gemini_charon" / s["reuseCharon"]
            shutil.copy2(src_mp3, out_mp3)
            dur = probe_duration(out_mp3)
            used_model = "reused:audio_gemini_charon"
            print(f"[{idx+1}/{len(data['scenes'])}] Reused {s['reuseCharon']} -> {sid}.mp3 ({dur:.2f}s)", flush=True)
        else:
            raw_wav = raw_dir / f"{sid}.wav"
            if raw_wav.exists() and raw_wav.stat().st_size > 1000:
                used_model = "cached_wav"
                print(f"[{idx+1}/{len(data['scenes'])}] Cached {raw_wav.name}", flush=True)
            else:
                print(f"[{idx+1}/{len(data['scenes'])}] Synthesizing {sid} ({voice})...", flush=True)
                used_model = synth(client, s["narration"], voice, model, raw_wav)
            dur = normalize_clip(raw_wav, out_mp3, speed=speed)
            print(f"  -> {sid}.mp3 ({dur:.2f}s, {used_model})", flush=True)

        pad = 1.6 if idx == len(data["scenes"]) - 1 else 0.95
        frames = int(round((dur + pad) * fps))
        total_frames += frames
        timings.append({
            "id": sid,
            "chapter": s["chapter"],
            "title": s["title"],
            "subtitle": s["subtitle"],
            "audioFile": f"audio_full/{sid}.mp3",
            "audioDurationSec": round(dur, 3),
            "durationInFrames": frames,
            "engine": used_model,
        })

    out_json = ROOT / "src" / "timings_full.json"
    out_json.write_text(json.dumps(timings, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"\nDONE! Total scenes: {len(timings)} | Total frames: {total_frames} ({total_frames/fps:.1f}s = {total_frames/fps/60:.2f} min)")

if __name__ == "__main__":
    main()
