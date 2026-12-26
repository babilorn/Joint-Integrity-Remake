#!/usr/bin/env python3
"""
Synthesize Part 4/4 (Bolt Tightening, Sequence & Inspection) narration with Charon (0.95x)
via Gemini 3.8 Flash TTS (`gemini-3.8-flash-tts` -> `gemini-3.8-flash-lite-tts` fallback),
normalize to -16 LUFS (48kHz stereo MP3) in `public/audio_part4/`, write `src/timings_part4.json`,
and extract exact spoken beat timestamps via `gemini-helium` into `src/beats_part4.json`.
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
    "(Bolt Tightening, Clamping Force, GCRP-10, ASME PCC-1, Hydraulic Bolt Torque, Bolt Tensioning, "
    "Bolt Elongation, Star Pattern, Final Rotational Pass, Bolt Relaxation, Hand Tighten, "
    "Flange Gap, Isolation Blind List, Torque Table, Hammer Testing, Joint Checker, Zero Leak)."
)

PART4_SCENE_CUES = {
    "p4_s01_intro": {
        "part1_method": "when narrator says 'หนึ่ง การเลือกวิธีขันโบลต์'",
        "part2_seq": "when narrator says 'และสอง ลำดับการขันโบลต์'",
    },
    "p4_s02_clamping_force": {
        "no_damage": "when narrator says 'และต้องไม่สูงเกินไป'",
        "torque_method": "when narrator says 'ประแจทอร์ก'",
        "tension_method": "when narrator says 'Bolt Tensioning'",
        "elongation_method": "when narrator says 'Bolt Elongation'",
    },
    "p4_s03_gcrp10_table": {
        "white": "when narrator says 'แถบสีขาว'",
        "yellow": "when narrator says 'แถบสีเหลือง'",
        "green": "when narrator says 'แถบสีเขียว'",
        "blue": "when narrator says 'แถบสีฟ้า'",
    },
    "p4_s04_star_pattern": {
        "b12": "when narrator says 'ตัวที่ 1'",
        "b34": "when narrator says 'ตัวที่ 3'",
        "b58": "when narrator says 'ตัวที่ 5'",
        "even_crush": "when narrator says 'บีบอัดปะเก็น'",
    },
    "p4_s05_four_rounds": {
        "r1_30": "when narrator says 'รอบที่ 1'",
        "r2_60": "when narrator says 'รอบที่ 2'",
        "r3_100": "when narrator says 'รอบที่ 3'",
        "r4_rot": "when narrator says 'และรอบที่ 4'",
        "relaxation": "when narrator says 'Bolt Relaxation' or 'ชดเชยการคลายตัว'",
    },
    "p4_s06_field_steps": {
        "s1_align": "when narrator says 'หนึ่ง ตรวจสอบ Flange Alignment'",
        "s2_gasket": "when narrator says 'สอง ใส่ปะเก็นใหม่'",
        "s3_mark": "when narrator says 'สาม ทาสารหล่อลื่น'",
        "s4_hand": "when narrator says 'และสี่' or 'Hand Tighten'",
    },
    "p4_s07_flange_gap_check": {
        "four_pts": "when narrator says 'น้อยกว่า 12 นิ้ว' or '4 มุม'",
        "eight_pts": "when narrator says 'ตั้งแต่ 14 นิ้วขึ้นไป' or '8 มุม'",
    },
    "p4_s08_docs_workflow": {
        "doc1": "when narrator says 'หนึ่ง Isolation Blind List'",
        "doc2": "when narrator says 'สอง Torque Table'",
        "doc3": "when narrator says 'และสาม Flange Assembly Check Sheet'",
        "tier1": "when narrator says 'ทีมช่าง Contractor'",
        "tier2": "when narrator says 'QA/QC'",
        "tier3": "when narrator says 'Joint Checker'",
    },
    "p4_s09_joint_checker_final": {
        "t1_table": "when narrator says 'หนึ่ง ตรวจสอบวิธีขัน'",
        "t2_hammer": "when narrator says 'สอง ทำ Hammer Testing'",
        "t3_mirror": "when narrator says 'สาม ใช้ไฟฉาย'",
        "t4_thread": "when narrator says 'และสี่ สุ่มตรวจระยะเกลียว'",
        "passed": "when narrator says 'ลงนามใน Check Sheet' or 'Zero Leak'",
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
                if "429" in msg or "RESOURCE_EXHAUSTED" in msg or "too_many_requests" in msg.lower():
                    break
                time.sleep(2 * attempt)
    raise RuntimeError(f"TTS failed for {out_wav.name}: {last_err}")


def extract_scene_beats(api_key: str, sid: str, mp3_path: Path, cues: dict[str, str]) -> tuple[str, dict[str, float]]:
    client = genai.Client(api_key=api_key, http_options={"timeout": 35000})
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
    res = client.interactions.create(
        model="gemini-helium",
        input=[
            {"type": "audio", "data": b64, "mime_type": "audio/mp3"},
            {"type": "text", "text": prompt},
        ],
        response_format={
            "type": "text",
            "mime_type": "application/json",
            "schema": schema,
        },
    )
    parsed = json.loads(res.output_text.strip())
    out = {k: round(float(parsed.get(k, 0.0)), 2) for k in cues}
    print(f"  [beats] {sid}: {out}", flush=True)
    return sid, out


def main() -> None:
    env = load_env_defaults()
    api_key = os.environ.get("GEMINI_API_KEY") or env.get("GEMINI_API_KEY", "")
    if not api_key:
        raise RuntimeError("GEMINI_API_KEY not found")

    voice = os.environ.get("GEMINI_TTS_VOICE") or env.get("GEMINI_TTS_VOICE") or "Charon"
    # Default directly to gemini-3.8-flash-lite-tts if flash-tts daily 10-RPD quota was already consumed by Part 3
    model = os.environ.get("GEMINI_TTS_MODEL") or env.get("GEMINI_TTS_MODEL") or "gemini-3.8-flash-tts"
    speed = float(os.environ.get("PART4_VOICE_SPEED", "0.95"))

    data = json.loads((ROOT / "script_part4_full.json").read_text(encoding="utf-8"))
    fps = int(data.get("fps", 30))

    pub_audio = ROOT / "public" / "audio_part4"
    raw_dir = ROOT / "audio_part4_charon" / "raw"
    pub_audio.mkdir(parents=True, exist_ok=True)
    raw_dir.mkdir(parents=True, exist_ok=True)

    tts_client = genai.Client(api_key=api_key, http_options={"api_version": "v1beta", "timeout": 60000})

    timings = []
    total_frames = 0
    active_model = model

    for idx, s in enumerate(data["scenes"]):
        sid = s["id"]
        raw_wav = raw_dir / f"{sid}.wav"
        out_mp3 = pub_audio / f"{sid}.mp3"

        if raw_wav.exists() and raw_wav.stat().st_size > 1000:
            used_model = "cached_wav"
            print(f"[{idx+1}/{len(data['scenes'])}] Reusing cached {raw_wav.name}", flush=True)
        else:
            print(f"[{idx+1}/{len(data['scenes'])}] Synthesizing {sid} ({voice}, model={active_model})...", flush=True)
            used_model = synth(tts_client, s["narration"], voice, active_model, raw_wav)
            # Once flash-tts hits 429 daily limit, stick to flash-lite-tts so we don't waste 429 roundtrips
            if used_model == "gemini-3.8-flash-lite-tts":
                active_model = "gemini-3.8-flash-lite-tts"

        dur = normalize_clip(raw_wav, out_mp3, speed=speed)
        print(f"  -> {out_mp3.name} ({dur:.2f}s @ {speed}x, {used_model})", flush=True)

        pad = 1.5 if idx == len(data["scenes"]) - 1 else 0.75
        frames = int(round((dur + pad) * fps))
        total_frames += frames
        timings.append({
            "id": sid,
            "chapter": s["chapter"],
            "title": s["title"],
            "subtitle": s["subtitle"],
            "audioFile": f"audio_part4/{sid}.mp3",
            "audioDurationSec": round(dur, 3),
            "durationInFrames": frames,
            "engine": used_model,
        })

    timings_path = ROOT / "src" / "timings_part4.json"
    timings_path.write_text(json.dumps(timings, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"\nSaved {timings_path} ({len(timings)} scenes, {total_frames} frames = {total_frames/fps:.1f}s)")

    print("\nExtracting spoken beat timestamps with gemini-helium...", flush=True)
    beat_results = {}
    with concurrent.futures.ThreadPoolExecutor(max_workers=5) as ex:
        futs = {
            ex.submit(extract_scene_beats, api_key, sid, pub_audio / f"{sid}.mp3", cues): sid
            for sid, cues in PART4_SCENE_CUES.items()
        }
        for f in concurrent.futures.as_completed(futs):
            sid, out = f.result()
            beat_results[sid] = out

    ordered_beats = {k: beat_results[k] for k in PART4_SCENE_CUES}
    beats_path = ROOT / "src" / "beats_part4.json"
    beats_path.write_text(json.dumps(ordered_beats, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"Saved {beats_path}")


if __name__ == "__main__":
    main()
