---
name: industrial-training-pipeline
description: Master orchestrator skill for producing 16:9 1080p (30 fps) industrial/engineering training videos (ASME/ISO SOPs, piping, mechanical inspection) end-to-end — connecting Script & Storyboard, Gemini 3.8 Flash TTS narration, 2D/3D/Hybrid Remotion graphics with bundled offline Thai/Mono fonts, Clean Industrial Training Mix (Earshot SFX + ducked BGM), FFmpeg delivery/muxing, and Earshot QA verification. Use when creating a new episode (e.g., Part 2–4) or remaking a technical training video from scratch.
---

# Industrial Training Video — Master Production Pipeline

> [!IMPORTANT]
> **Mandatory Storyboard & Render Approval Gate (กฎเหล็กก่อนเรนเดอร์):**
> 1. **ต้องจัดทำและส่ง Storyboard ให้ผู้ใช้ตรวจสอบก่อนเสมอ** (ระบุ Shot-by-Shot, อุปกรณ์/กราฟิกในแต่ละฉาก, มุมกล้อง, ข้อความ/ตัวเลขเทคนิค, และคิวเสียง SFX/BGM)
> 2. **ห้ามสั่งเรนเดอร์วิดีโอเต็ม (`npx remotion render` / full MP4 export) โดยพลการ** — ต้องแสดง Storyboard + ภาพนิ่งตัวอย่าง (Keyframe Stills) ให้ผู้ใช้ตรวจและได้รับคำสั่งอนุญาต **"เรนเดอร์"** ก่อนทุกครั้ง

This is the top-level orchestrator for the **Joint Integrity Remake** Starter Kit. Follow these 6 stages in order, delegating to the specialized skills inside `Skills/`.

## Shared Design System & Assets

Always load settings from the repository root before generating code or audio:
- **Brand, Colors, Typography, Audio Spec:** `brand.json`
- **Bundled Offline Fonts (OFL):**
  - Thai body & headers: `assets/fonts/NotoSansThai-Regular.ttf` (variable weight 100–900, supports Regular & Bold)
  - Technical specs, tolerances & codes: `assets/fonts/JetBrainsMono-Regular.ttf`, `assets/fonts/JetBrainsMono-Bold.ttf`
- **Thai Rendering Guardrail:** Always set `lineHeight >= 1.45` and `paddingTop/paddingBottom >= 4px` on Thai text containers so above/below vowels (`สระบน/ล่าง` and `วรรณยุกต์`) never clip.

---

## Stage 1 — Script & Equipment Storyboard (**Approval Gate #1**)
1. Extract or author the verbatim technical narration and verify every standard, dimension, and tolerance (e.g., ASME PCC-1, `≤ 1.5 mm`, `≤ 0.8 mm`).
2. Write `Skills/script.json` with `scenes[]`: `{ id, title, narration, subtitle }`.
3. Draft the complete shot-by-shot **Storyboard** (equipment, camera angles, 2D/3D overlays, tolerance callouts, and SFX/BGM cues — see `Skills/storyboard_3d_equipment.md` as reference).
- **Mandatory Gate:** Present the Script & Storyboard to the user for review and wait for approval before proceeding to full visual production.

## Stage 2 — Realistic Voiceover (Gemini 3.8 Flash TTS)
1. Configure `.env` from `.env.example` (`GEMINI_API_KEY`, `GEMINI_TTS_VOICE`, `GEMINI_TTS_MODEL=gemini-3.8-flash-tts`, `VOICE_SPEED`).
2. Run `python generate_gemini_tts.py` to synthesize per-scene WAVs via `google-genai` (`v1beta` Interactions API), trim dead air cleanly (`silenceremove` at `-46 dB` / `-50 dB` tail so pauses > `0.35s` are tightened without clipping final Thai syllables like `ครับ`/`ค่ะ`), normalize to **`-16 LUFS` / `48 kHz` stereo MP3**, and generate `audio_gemini/timings.json`.
3. Recommended voices: `Kore` (clear female instructor), `Sulafat` (warm female), `Charon` (natural senior male engineer — auto-adapts `ค่ะ` → `ครับ`), `Puck` (friendly male).
4. **Quota note:** `gemini-3.8-flash-tts` Free Tier is 10 requests/day; for high-volume episodes or fallback using the exact same voice catalog, switch `GEMINI_TTS_MODEL=gemini-3.8-flash-lite-tts`.
- **Gate:** Every scene in `audio_gemini/timings.json` has a non-empty normalized MP3, exact `durationInFrames`, and zero long dead-air gaps.

## Stage 3 — Visual Graphics (2D / 3D / Hybrid)
Choose the visual skill matching the episode:
- **Hybrid 2D + 3D (Default / Recommended):** `Skills/industrial-training-hybrid/SKILL.md`
- **Pure 3D CAD / PBR Equipment:** `Skills/industrial-training-3d/SKILL.md`
- **Pure 2D Motion Graphics:** `Skills/industrial-training-2d/SKILL.md`

Load fonts directly from `assets/fonts/` via `@font-face` / `staticFile("fonts/...")` so rendering works 100% offline on any machine. Render 3–4 representative stills (`npx remotion still`) and visually inspect them.
- **Mandatory Render Approval Gate (#2):** Present the Storyboard summary + rendered keyframe stills to the user and **wait for explicit user approval ("เรนเดอร์")** before running any full 1080p render (`--codec=h264 --crf=18 --audio-codec=aac --audio-bitrate=192k`). Never start a full render without user permission.

## Stage 4 — Clean Industrial Training Mix (SFX + Ducked BGM)
Follow `Skills/real-sound/SKILL.md` and `Skills/earshot/SKILL.md` with the **Clean Industrial Training Mix** profile from `brand.json`:
1. **Voiceover (Hero):** `-16.0 LUFS` integrated, crisp and centered.
2. **Subtle SFX (Earshot SFX Bank / Real Recordings):** Place quiet, non-distracting SFX only on meaningful visual events:
   - Scene transitions (soft whoosh)
   - Checklist / document highlight ticks
   - Spec mismatch warning chime (amber alert)
   - `✓ PASSED` inspection stamp confirmation
3. **Background Music (Optional Soft Corporate Bed):** Keep gentle and non-fatiguing, ducked **`-28` to `-32 dB`** underneath narration so training rooms and LMS speakers remain 100% intelligible.

## Stage 5 — Video Editing, Sync & Platform Export (`ffmpeg-skill`)
Use `Skills/ffmpeg-skill/SKILL.md` (runnable scripts in `Skills/ffmpeg-skill/scripts/`):
- Lossless video stream-copy (`-c:v copy`) when replacing/upgrading audio tracks (`python generate_gemini_tts.py --mux`).
- Platform compliance checks, contact-sheet inspection (`look.py`), loudness verification, and delivery exports (`export.py`, `templates/youtube.json`, etc.).

## Stage 6 — Mandatory Audio, Sync & Video QA Gate (`earshot` + `ffprobe`)
Before delivering any final MP4:
1. Run `ffprobe` to verify `1920×1080`, `30 fps`, H.264, AAC `48 kHz` stereo.
2. Run **Earshot `measure`** (`Skills/earshot/SKILL.md`) and verify:
   - Integrated loudness: **`-16.0 ± 0.5 LUFS`**
   - True peak: **`≤ -1.5 dBTP`**
   - Clipped samples: **`0`**
   - Silence ratio (`digital_silence_frac`): **`< 8%`** (no awkward multi-second dead air between scenes).
3. **Mandatory Picture-to-Voice Sync Check:** Inspect rendered video frames alongside the audio track to verify that **every key visual beat** (e.g., warning banners, measurement readouts like `0.5 mm.`, and `✓ PASSED` stamps) appears **right on the matching spoken line** — never several seconds early or late. If dubbing over an existing render, apply 2-point piecewise video retiming (`setpts`) per scene to lock visual beats to narration.
