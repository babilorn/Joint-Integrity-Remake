# Joint Integrity Remake — Industrial Training Video & Gemini TTS Pipeline

Industrial training video remake pipeline (ASME PCC-1 Flange Alignment) featuring **Gemini 3.8 Flash TTS (`gemini-3.8-flash-tts`)** Thai/English narration synthesis, FFmpeg `-16 LUFS` loudness normalization, Remotion `timings.json` generation, and 2D / 3D / Hybrid Remotion skill guides.

## Contents

- `generate_gemini_tts.py` — Synthesizes per-scene narration from `Skills/script.json` via the official `google-genai` Interactions API (`gemini-3.8-flash-tts`), normalizes audio to `-16 LUFS` / `48 kHz` stereo MP3, writes `audio_gemini/timings.json`, and optionally muxes onto 16:9 MP4 renders (`--mux`).
- `Skills/`
  - `script.json` — 6-scene narration and subtitle script (ASME PCC-1).
  - `industrial-training-2d-SKILL.md` — 2D Motion Graphics (Remotion) workflow.
  - `industrial-training-3d-SKILL.md` — 3D CAD/PBR Equipment (Remotion + Three.js) workflow.
  - `industrial-training-hybrid-SKILL.md` — Hybrid 2D + 3D workflow.
  - `storyboard_3d_equipment.md`, `ffmpeg-skill-SKILL.md`, `real-sound-SKILL.md` — Supporting production guides.
- `audio_gemini/` — Normalized per-scene Gemini TTS MP3 clips (`scene1_intro.mp3` – `scene6_parallelism.mp3`) and `timings.json`.

## Quick Start

```bash
pip install -U google-genai
export GEMINI_API_KEY="your-api-key"   # PowerShell: $env:GEMINI_API_KEY="your-api-key"

# Generate per-scene MP3s + timings.json
python generate_gemini_tts.py --voice Kore

# Re-synthesize with a different voice and mux onto local MP4 renders
python generate_gemini_tts.py --voice Sulafat --force --mux
```
