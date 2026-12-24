# Joint Integrity Remake — Industrial Training Video Starter Kit

ชุด **Starter Kit พร้อมใช้งานข้ามเครื่อง** สำหรับผลิตและรีเมควิดีโออบรมอุตสาหกรรม (**ASME PCC-1 — Flange Alignment**) ครบทั้ง 5 หมวด: **ตัดต่อ (FFmpeg)**, **เสียงพากย์ (Gemini 3.8 Flash TTS)**, **Sound & SFX (`real-sound`)**, **ตรวจวัดคุณภาพเสียง (`earshot`)**, **ฟอนต์ Offline + Brand Spec (`brand.json`)**, และ **กราฟิก 2D / 3D / Hybrid (Remotion + Three.js)**

---

## โครงสร้างโปรเจกต์ (Starter Kit Structure)

```text
Joint-Integrity-Remake/
├── README.md                              # คู่มือการใช้งาน (ไทย / อังกฤษ)
├── .env.example                           # ตัวอย่างตั้งค่า GEMINI_API_KEY, VOICE, MODEL, SPEED
├── brand.json                             # สเปกสี Blueprint Navy/Orange, ฟอนต์, Thai lineHeight, Audio Mix Spec
├── generate_gemini_tts.py                 # สคริปต์สร้างเสียงพากย์ Gemini 3.8 Flash TTS + FFmpeg -16 LUFS + Mux
├── assets/
│   └── fonts/                             # Bundled Offline Fonts (OFL) — เรนเดอร์ภาษาไทยได้แม้ไม่มีเน็ต
│       ├── NotoSansThai-Regular.ttf       # Variable font (Regular–Bold)
│       ├── JetBrainsMono-Regular.ttf
│       └── JetBrainsMono-Bold.ttf
├── audio_gemini/                          # เสียงพากย์ 6 ซีน (-16 LUFS, 48kHz stereo) + timings.json
└── Skills/
    ├── script.json                        # บทพากย์ + ซับไตเติล Part 1/4
    ├── storyboard_3d_equipment.md         # สตอรี่บอร์ดอุปกรณ์ 3D
    ├── industrial-training-pipeline/      # ★ Master Skill คุม Pipeline ตั้งแต่ Script → TTS → Graphic → SFX/BGM → Export → Earshot QA
    ├── industrial-training-2d/            # 2D Motion Graphics (Remotion)
    ├── industrial-training-3d/            # 3D CAD/PBR Equipment (Remotion + Three.js)
    ├── industrial-training-hybrid/        # Hybrid 2D + 3D
    ├── ffmpeg-skill/                      # ตัดต่อ & Export ครบชุด (SKILL.md + scripts/ + templates/ + references/)
    ├── real-sound/                        # Sound Design, BGM & SFX Mix/Master (SKILL.md + scripts/ + templates/ + references/)
    └── earshot/                           # วัดค่า LUFS/dBTP/Clipping, ฟังเสียง และคลัง SFX (SKILL.md)
```

---

## มาตรฐานการทำงาน & ระบบเสียง (Approval Gate & Clean Mix)

- **Storyboard & Render Approval Gate (กฎเหล็ก):** ต้องจัดทำและส่ง **Storyboard + ภาพนิ่งตัวอย่าง (Keyframe Stills)** ให้ผู้ใช้ตรวจสอบก่อนเสมอ และ **ห้ามสั่งเรนเดอร์เต็มจนกว่าจะได้รับอนุญาต ("เรนเดอร์")**
- **Voiceover (Gemini 3.8 Flash TTS):** `-16.0 LUFS` integrated, `48 kHz` stereo
- **SFX (Earshot SFX Bank):** ใส่เฉพาะจุดสำคัญแบบนุ่มนวล (เปลี่ยนซีน, ติ๊กเช็กลิสต์, เตือนสเปกไม่ตรง, ปั๊ม `✓ PASSED`)
- **BGM (Corporate Soft Bed):** เบาและไม่กวนเสียงบรรยาย (ducking `-28` ถึง `-32 dB` ใต้เสียงพูด)
- **Earshot QA Gate:** ต้องผ่านเกณฑ์ `-16.0 ± 0.5 LUFS`, True Peak `≤ -1.5 dBTP`, Clipped Samples `= 0` ทุกตอน

---

## วิธีเริ่มต้นใช้งาน (Quick Start)

### 1. ติดตั้งแพ็กเกจที่จำเป็น
ต้องมี **Python 3.10+** และ **FFmpeg** ในเครื่อง จากนั้นติดตั้ง `google-genai`:

```bash
pip install -U google-genai
```

### 2. ตั้งค่า API Key และโทนเสียง
คัดลอกไฟล์ `.env.example` เป็น `.env` แล้วใส่ `GEMINI_API_KEY` ของคุณ (ขอคีย์ฟรีได้ที่ [Google AI Studio](https://aistudio.google.com/apikey)):

```powershell
# Windows PowerShell
Copy-Item .env.example .env
```

```bash
# macOS / Linux
cp .env.example .env
```

ตัวอย่างค่าใน `.env`:
```env
GEMINI_API_KEY=your_key_here
GEMINI_TTS_VOICE=Charon
GEMINI_TTS_MODEL=gemini-3.8-flash-tts
VOICE_SPEED=1.06
```

### 3. สร้างเสียงพากย์และรวมลงวิดีโอ
```bash
# ใช้ค่าจาก .env เพื่อสร้างเสียง 6 ซีน + timings.json
python generate_gemini_tts.py

# เปลี่ยนเสียง/ความเร็วชั่วคราว และรวมลงไฟล์ MP4 ที่มีอยู่ในโฟลเดอร์
python generate_gemini_tts.py --voice Kore --speed 1.0 --force --mux
```

**ตัวเลือกเสียงแนะนำ:**
- เสียงผู้หญิง: `Kore` (คมชัด เป็นทางการ), `Sulafat` (นุ่มนวล อบอุ่น), `Aoede`
- เสียงผู้ชาย: `Charon` (สุขุม น่าเชื่อถือ), `Puck` (เป็นกันเอง)

---

## English Overview

Cross-machine **Industrial Training Video Starter Kit** (ASME PCC-1 Flange Alignment) bundling:
- **Master Pipeline & Graphic Skills:** `Skills/industrial-training-pipeline/`, `2d`, `3d`, `hybrid`
- **Realistic Voiceover:** `generate_gemini_tts.py` powered by **Gemini 3.8 Flash TTS (`gemini-3.8-flash-tts`)**
- **Editing, Sound, SFX & Audio QA:** complete `Skills/ffmpeg-skill/`, `Skills/real-sound/`, and `Skills/earshot/`
- **Offline Typography & Brand Spec:** bundled OFL fonts in `assets/fonts/` + `brand.json`

```bash
pip install -U google-genai
cp .env.example .env   # set GEMINI_API_KEY
python generate_gemini_tts.py --mux
```
