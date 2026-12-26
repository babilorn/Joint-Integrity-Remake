#!/usr/bin/env python3
"""
Synthesize Part 2/4 (Gasket Selection, Color Coding & Inspection) narration with Charon (0.95x)
via Gemini 3.8 TTS (`gemini-3.8-flash-lite-tts` / `gemini-3.8-flash-tts`), normalize to -16 LUFS
(48kHz stereo MP3) in `public/audio_part2/`, write `src/timings_part2.json`, and extract exact
spoken beat timestamps via `gemini-helium` (with strict 35s HTTP timeout) into `src/beats_part2.json`.
"""

import base64
import concurrent.futures
import json
import os
import subprocess
import time
from pathlib import Path

from google import genai

ROOT = Path(__file__).resolve().parent

MALE_STYLE = (
    "Natural, relaxed, warm, conversational yet authoritative Thai male senior piping engineer "
    "and industrial trainer. Speak smoothly like explaining to colleagues on site — natural "
    "Thai cadence and breathing pauses, clear pronunciation of English engineering terms "
    "(Gasket, Static Seal, Non-Metallic, Semi-Metallic, ASME B16.20, ASME B16.21, Spiral Wound Gasket, "
    "Inner Ring, Winding, Outer Ring, Centering Ring, PTFE, Graphite, Kamprofile, Serrated Metal Core, "
    "Double Gasket, Isolation Blind List, Plant Piping Spec, Joint Checker)."
)

PART2_SCENE_CUES = {
    "p2_s01_intro": {
        "static_seal": "when narrator says 'Static Seal'",
    },
    "p2_s02_gasket_types": {
        "non_metal": "when narrator says 'ประเภทแรก Non-Metallic'",
        "semi_metal": "when narrator says 'ประเภทที่สอง Semi-Metallic'",
        "metallic": "when narrator says 'และประเภทที่สาม Metallic'",
    },
    "p2_s03_spw_anatomy": {
        "inner_ring": "when narrator says 'หนึ่ง Inner Ring'",
        "winding": "when narrator says 'สอง Winding'",
        "outer_ring": "when narrator says 'และสาม Outer Ring'",
    },
    "p2_s04_spw_marking": {
        "id_stamp": "when narrator says 'ขอบวงแหวนด้านใน' or 'Inner Ring'",
        "od_stamp": "when narrator says 'ส่วนบนหน้าแผ่นวงแหวนด้านนอก' or 'Outer Ring'",
    },
    "p2_s05_color_codes": {
        "winding_col": "when narrator says 'สีพื้นตลอดแนวขอบนอก'",
        "filler_col": "when narrator says 'ส่วนแถบสีที่คาดตัด'",
        "rating_col": "when narrator says 'พ่นสีระบุ Class Rating' or '4 มุม'",
    },
    "p2_s06_kamprofile": {
        "serrated": "when narrator says 'กลึงร่องฟันปลา' or 'Serrated'",
        "benefits": "when narrator says 'จุดเด่นคือ'",
        "recond": "when narrator says 'ปรับสภาพใช้ซ้ำได้'",
    },
    "p2_s07_good_condition": {
        "disassembly": "when narrator says 'ขั้นตอนถอดหน้าแปลน'",
        "count_all": "when narrator says 'ตรวจนับจำนวนปะเก็นใหม่'",
        "job_owner": "when narrator says 'แจ้ง Job Owner'",
        "no_double": "when narrator says 'ห้ามนำปะเก็นเก่า' or 'Double Gasket'",
    },
    "p2_s08_documents": {
        "doc1": "when narrator says 'หนึ่ง Plant Piping Spec'",
        "doc2": "when narrator says 'สอง Isolation Blind List'",
        "doc3": "when narrator says 'สาม Piping Isometric Drawing'",
        "doc4": "when narrator says 'และสี่ Flange Assembly Check Sheet'",
    },
    "p2_s09_joint_checker": {
        "flashlight": "when narrator says 'ใช้ไฟฉายส่อง'",
        "no_double": "when narrator says 'ไม่มี Double Gasket'",
        "od_clearance": "when narrator says 'สังเกตขอบนอกของปะเก็น'",
        "passed": "when narrator says 'ลงบันทึกผ่านเกณฑ์'",
    },
}


def load_env_defaults() -> dict[str, str]:
    loaded: dict[str, str] = {}
    candidate_envs = [
        ROOT / ".env",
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
                k, v = k.strip(), v.strip().strip('"').strip("'")
                if k and v:
                    loaded[k] = v
    return loaded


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
        "silenceremove=start_periods=1:start_duration=0.04:start_threshold=-46dB",
        "silenceremove=stop_periods=-1:stop_duration=0.35:stop_threshold=-46dB",
        "areverse",
        "silenceremove=start_periods=1:start_duration=0.06:start_threshold=-50dB",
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


def synth_rest(api_key: str, text: str, voice: str, model: str, out_wav: Path) -> str:
    import requests
    models_to_try = [model]
    alt = "gemini-3.8-flash-lite-tts" if model != "gemini-3.8-flash-lite-tts" else "gemini-3.8-flash-tts"
    models_to_try.append(alt)

    last_err = None
    for m in models_to_try:
        for attempt in range(1, 4):
            try:
                r = requests.post(
                    "https://generativelanguage.googleapis.com/v1beta/interactions",
                    headers={"x-goog-api-key": api_key, "Content-Type": "application/json"},
                    json={
                        "model": m,
                        "input": [{
                            "type": "user_input",
                            "content": [{
                                "type": "text",
                                "text": text,
                                "annotations": [{"type": "speech_metadata", "style": MALE_STYLE}],
                            }],
                        }],
                        "response_format": {"type": "audio"},
                        "generation_config": {"speech_config": [{"voice": voice}]},
                    },
                    timeout=45,
                )
                if r.status_code == 429:
                    print(f"  [{m} HTTP 429] {r.text[:140]}", flush=True)
                    break
                r.raise_for_status()
                data = r.json()
                audio_b64 = None
                for step in data.get("steps", []):
                    if step.get("type") == "model_output":
                        for c in step.get("content", []):
                            if c.get("type") == "audio" and c.get("data"):
                                audio_b64 = c["data"]
                if not audio_b64:
                    raise RuntimeError("Empty audio data in REST response")
                out_wav.write_bytes(base64.b64decode(audio_b64))
                return m
            except Exception as exc:
                last_err = exc
                print(f"  [{m} attempt {attempt}] {str(exc)[:140]}", flush=True)
                time.sleep(2 * attempt)
    raise RuntimeError(f"TTS failed for {out_wav.name}: {last_err}")


def extract_scene_beats(api_key: str, sid: str, mp3_path: Path, cues: dict[str, str], dur: float) -> tuple[str, dict[str, float]]:
    import requests
    b64 = base64.b64encode(mp3_path.read_bytes()).decode("ascii")
    cue_lines = "\n".join(f'- "{k}": {v}' for k, v in cues.items())
    prompt = (
        "Listen carefully to this Thai industrial training narration audio.\n"
        "Return ONLY a valid JSON object mapping each key below to the EXACT timestamp in seconds "
        "(number, 2 decimal places) when the narrator begins speaking that cue:\n"
        f"{cue_lines}"
    )
    schema = {
        "type": "object",
        "properties": {k: {"type": "number"} for k in cues},
        "required": list(cues.keys()),
    }
    for attempt in range(1, 3):
        try:
            r = requests.post(
                "https://generativelanguage.googleapis.com/v1/interactions",
                headers={"x-goog-api-key": api_key, "Content-Type": "application/json"},
                json={
                    "model": "gemini-helium",
                    "input": [
                        {"type": "audio", "data": b64, "mime_type": "audio/mp3"},
                        {"type": "text", "text": prompt},
                    ],
                    "response_format": {
                        "type": "text",
                        "mime_type": "application/json",
                        "schema": schema,
                    },
                },
                timeout=35,
            )
            r.raise_for_status()
            data = r.json()
            raw_txt = ""
            for step in data.get("steps", []):
                if step.get("type") == "model_output":
                    for c in step.get("content", []):
                        if c.get("type") == "text":
                            raw_txt = c.get("text", "")
            parsed = json.loads(raw_txt.strip())
            out = {k: round(float(parsed.get(k, 0.0)), 2) for k in cues}
            print(f"  [beats] {sid}: {out}", flush=True)
            return sid, out
        except Exception as exc:
            print(f"  [beats retry {attempt}] {sid}: {exc}", flush=True)
            time.sleep(2)

    keys = list(cues.keys())
    fallback = {k: round(dur * (i + 1) / (len(keys) + 1), 2) for i, k in enumerate(keys)}
    print(f"  [beats fallback] {sid}: {fallback}", flush=True)
    return sid, fallback


def main() -> None:
    env = load_env_defaults()
    api_key = os.environ.get("GEMINI_API_KEY") or env.get("GEMINI_API_KEY", "")
    if not api_key:
        raise RuntimeError("GEMINI_API_KEY not found")

    voice = os.environ.get("GEMINI_TTS_VOICE") or env.get("GEMINI_TTS_VOICE") or "Charon"
    model = os.environ.get("GEMINI_TTS_MODEL") or "gemini-3.8-flash-lite-tts"
    speed = float(os.environ.get("PART2_VOICE_SPEED", "0.95"))

    data = json.loads((ROOT / "script_part2_full.json").read_text(encoding="utf-8"))
    fps = int(data.get("fps", 30))

    pub_audio = ROOT / "public" / "audio_part2"
    raw_dir = ROOT / "audio_part2_charon" / "raw"
    pub_audio.mkdir(parents=True, exist_ok=True)
    raw_dir.mkdir(parents=True, exist_ok=True)

    tts_client = genai.Client(api_key=api_key, http_options={"api_version": "v1beta", "timeout": 60000})

    timings = []
    dur_map: dict[str, float] = {}
    total_frames = 0

    for idx, s in enumerate(data["scenes"]):
        sid = s["id"]
        raw_wav = raw_dir / f"{sid}.wav"
        out_mp3 = pub_audio / f"{sid}.mp3"

        if raw_wav.exists() and raw_wav.stat().st_size > 1000:
            used_model = "cached_wav"
            print(f"[{idx+1}/{len(data['scenes'])}] Reusing cached {raw_wav.name}", flush=True)
        else:
            print(f"[{idx+1}/{len(data['scenes'])}] Synthesizing {sid} ({voice}, model={model})...", flush=True)
            used_model = synth_rest(api_key, s["narration"], voice, model, raw_wav)

        dur = normalize_clip(raw_wav, out_mp3, speed=speed)
        dur_map[sid] = dur
        print(f"  -> {out_mp3.name} ({dur:.2f}s @ {speed}x, {used_model})", flush=True)

        pad = 1.5 if idx == len(data["scenes"]) - 1 else 0.75
        frames = int(round((dur + pad) * fps))
        total_frames += frames
        timings.append({
            "id": sid,
            "chapter": s["chapter"],
            "title": s["title"],
            "subtitle": s["subtitle"],
            "audioFile": f"audio_part2/{sid}.mp3",
            "audioDurationSec": round(dur, 3),
            "durationInFrames": frames,
            "engine": used_model,
        })

    timings_path = ROOT / "src" / "timings_part2.json"
    timings_path.write_text(json.dumps(timings, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"\nSaved {timings_path} ({len(timings)} scenes, {total_frames} frames = {total_frames/fps:.1f}s)")

    print("\nExtracting spoken beat timestamps with gemini-helium...", flush=True)
    beat_results = {}
    with concurrent.futures.ThreadPoolExecutor(max_workers=4) as ex:
        futs = {
            ex.submit(extract_scene_beats, api_key, sid, pub_audio / f"{sid}.mp3", cues, dur_map[sid]): sid
            for sid, cues in PART2_SCENE_CUES.items()
        }
        for f in concurrent.futures.as_completed(futs):
            sid, out = f.result()
            beat_results[sid] = out

    ordered_beats = {k: beat_results[k] for k in PART2_SCENE_CUES}
    beats_path = ROOT / "src" / "beats_part2.json"
    beats_path.write_text(json.dumps(ordered_beats, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"Saved {beats_path}")


if __name__ == "__main__":
    main()
