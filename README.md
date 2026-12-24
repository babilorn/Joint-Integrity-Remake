# Joint Integrity Remake — ระบบสร้างวิดีโอเทรนนิ่งและเสียงพากย์ Gemini TTS

โปรเจกต์รีเมควิดีโออบรมอุตสาหกรรม (**ASME PCC-1 — Flange Alignment**) ที่ใช้ **Gemini 3.8 Flash TTS (`gemini-3.8-flash-tts`)** สร้างเสียงพากย์ภาษาไทย/อังกฤษให้สมจริง ปรับความดังมาตรฐาน **`-16 LUFS`** ด้วย FFmpeg พร้อมสร้าง `timings.json` สำหรับ Remotion และคู่มือ Skill สำหรับผลิตวิดีโอแบบ 2D / 3D / Hybrid

---

## โครงสร้างไฟล์ในโปรเจกต์

- `generate_gemini_tts.py` — สคริปต์ Python สำหรับสร้างเสียงพากย์ทีละซีนจาก `Skills/script.json` ผ่าน `google-genai` Interactions API (`gemini-3.8-flash-tts`), ตัด Dead Air และ Normalize เป็น `-16 LUFS` / `48 kHz` Stereo MP3, สร้าง `audio_gemini/timings.json` และรองรับการรวมเสียงลงไฟล์วิดีโอ MP4 เดิม (`--mux`)
- `.env.example` — ไฟล์ตัวอย่างสำหรับตั้งค่า `GEMINI_API_KEY` (คัดลอกเป็น `.env` ก่อนใช้งาน)
- `Skills/`
  - `script.json` — บทพากย์และซับไตเติลทั้ง 6 ซีน (ASME PCC-1)
  - `industrial-training-2d-SKILL.md` — คู่มือผลิตวิดีโอเทรนนิ่ง 2D Motion Graphics (Remotion)
  - `industrial-training-3d-SKILL.md` — คู่มือผลิตวิดีโอเทรนนิ่ง 3D CAD/PBR (Remotion + Three.js)
  - `industrial-training-hybrid-SKILL.md` — คู่มือผลิตวิดีโอเทรนนิ่งแบบผสม 2D + 3D (Hybrid)
  - `storyboard_3d_equipment.md`, `ffmpeg-skill-SKILL.md`, `real-sound-SKILL.md` — คู่มือประกอบการผลิต
- `audio_gemini/` — ไฟล์เสียงพากย์ Gemini TTS ที่ Normalize แล้วทั้ง 6 ซีน (`scene1_intro.mp3` – `scene6_parallelism.mp3`) และ `timings.json`

---

## วิธีเริ่มต้นใช้งาน (Quick Start)

### 1. ติดตั้งแพ็กเกจที่จำเป็น
ต้องมี **Python 3.10+** และ **FFmpeg** ในเครื่อง จากนั้นติดตั้ง `google-genai`:

```bash
pip install -U google-genai
```

### 2. ตั้งค่า API Key
คัดลอกไฟล์ `.env.example` เป็น `.env` แล้วใส่ `GEMINI_API_KEY` ของคุณ (ขอคีย์ได้ที่ [Google AI Studio](https://aistudio.google.com/apikey)):

```powershell
# Windows PowerShell
Copy-Item .env.example .env
```

```bash
# macOS / Linux
cp .env.example .env
```

### 3. สร้างเสียงพากย์และรวมลงวิดีโอ
```bash
# สร้างไฟล์เสียงแยก 6 ซีน + timings.json (เสียง Kore)
python generate_gemini_tts.py --voice Kore

# สร้างเสียงใหม่ด้วยโทนเสียงอื่น และรวมลงไฟล์ MP4 ที่มีอยู่ในโฟลเดอร์
python generate_gemini_tts.py --voice Sulafat --force --mux
```

**ตัวเลือกเสียงแนะนำ:**
- เสียงผู้หญิง: `Kore` (คมชัด เป็นทางการ), `Sulafat` (นุ่มนวล อบอุ่น), `Aoede`
- เสียงผู้ชาย: `Charon` (สุขุม น่าเชื่อถือ), `Puck` (เป็นกันเอง)

---

## English Overview

Industrial training video remake pipeline (**ASME PCC-1 Flange Alignment**) powered by **Gemini 3.8 Flash TTS (`gemini-3.8-flash-tts`)** via the official `google-genai` Interactions API (`v1beta`), with FFmpeg `-16 LUFS` loudness normalization, Remotion-ready `timings.json` generation, optional MP4 audio muxing (`--mux`), and 2D / 3D / Hybrid Remotion skill guides.

```bash
pip install -U google-genai
cp .env.example .env   # then set GEMINI_API_KEY in .env
python generate_gemini_tts.py --voice Kore --mux
```
