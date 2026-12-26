# Storyboard Draft — Joint Integrity Part 3/4: Bolting & Nut (Hybrid 2D + 3D)

> [!IMPORTANT]
> **Approval Gate #1 (ตรวจสอบ Storyboard ก่อนสร้างเสียงและเรนเดอร์):**
> เอกสารนี้สรุป Layout, อุปกรณ์ 3D PBR, กราฟิก 2D, จุด Beat-to-Voice Sync และคิวเสียง Clean Industrial Training Mix สำหรับ **Part 3/4** (`10 ซีน`, `1920×1080 @ 30fps`, เสียงชาย `Charon`, ฟอนต์ Offline `Noto Sans Thai` + `JetBrains Mono`, โลโก้ GC เท่านั้น ไม่ใส่ GCME) กรุณาตรวจสอบและอนุมัติก่อนเริ่มผลิตครับ

---

## มาตรฐาน UI & Audio Architecture (ตรงกับ `JointIntegrityPart1Full.tsx`)

- **Composition ID:** `JointIntegrityPart3Full` (`1920×1080 @ 30 fps`, React 18 + Remotion + `@remotion/three`)
- **GC Branding & Header/Footer:**
  - **Opener (`p3_s01_intro`):** ป้ายโลโก้ `public/logo-gc.png` มุมซ้ายบนอย่างเดียว (ไม่แสดงโลโก้ GCME) + ฉาก 3D Hero Orbit เต็มจอ
  - **EpisodeHeader (S02–S10):** `logo-gc.png` + `JOINT INTEGRITY PART 3/4 • CHAPTER X OF 4` + 4 Progress Pills + ป้าย `ASME PCC-1`
  - **DocControlFooter:** ซ้าย `GC TECHNICAL TRAINING • DOC: GC-JI-03 REV.02` | ขวา `REF: ASTM A193 / ASTM A194 / ASME PCC-1-2019`
- **Bundled Offline Fonts:** `public/fonts/NotoSansThai-Regular.ttf` (`lineHeight >= 1.45`, `padding >= 4px`) + `JetBrainsMono-Regular/Bold.ttf`
- **Audio & Beat-Sync Pipeline:**
  - เสียงชาย **`Charon`** (`gemini-3.8-flash-tts` / `gemini-3.8-flash-lite-tts` fallback, `speed = 0.95x`, `-16 LUFS` 48kHz stereo) เก็บใน `public/audio_part3/` + `src/timings_part3.json`
  - ดึงเวลาคำพูดจริงระดับทศนิยมด้วย Gemini Audio Analysis (`src/beats_part3.json`, `beatFrame(sec) = Math.round(sec * 30) + 6`)
  - **Clean Mix SFX/BGM:** ใช้ไฟล์จริงจาก `public/audio_fx/` (`bgm_bed.mp3`, `whoosh_soft.mp3`, `tick_clean.mp3`, `warn_chime.mp3`, `passed_chime.mp3`)

---

## โครงสร้าง 4 Chapters (10 Scenes)

```mermaid
flowchart LR
    C1["Ch.1 ASTM Fasteners\nS01–S03"] --> C2["Ch.2 Tightening Physics\nS04–S05"]
    C2 --> C3["Ch.3 Field Practice\nS06–S08"]
    C3 --> C4["Ch.4 ASME PCC-1 Check\nS09–S10"]
```

---

## Shot-by-Shot Storyboard & Beat-to-Voice Sync

### Chapter 1 — มาตรฐานและรหัสโบลต์-นัท (ASTM Fasteners)

| ซีน | Layout (Hybrid 2D+3D) | 3D PBR Viewport (ซ้าย/เต็มจอ) | 2D Vector Card / กราฟิก (ขวา) | จุด Beat-Sync ที่ต้องตรงเสียงพูด | SFX / BGM Cue |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **p3_s01_intro** | Full-screen Dark 3D Hero Orbit + Gradient Title Overlay ซ้าย + โลโก้ GC | โมเดล 3D Stud Bolt + Heavy Hex Nut โลหะ PBR หมุนช้าๆ แสงสะท้อนขอบเกลียว + ซูมรหัสตอก `B7` / `2H` | Title: `Bolting & Nut` + Badge `PART 3/4 • ASME PCC-1` | จังหวะพูด `"Code Stamping"` → ไฮไลต์วงแสงสีส้มที่ปลายสตัดและหัวนัท | Soft BGM Bed (`-30 dB`) + Whoosh เปิดเรื่อง |
| **p3_s02_astm_codes** | Split 2D+3D (ซ้าย 560px / ขวา 1fr) บน Blueprint Grid | 3D Stud Bolt + Nut เปลี่ยนสีวัสดุตามเกรด (Alloy Steel เข้ม → Stainless เงา) | ตารางเปรียบเทียบ **ASTM A193 / A194** (`B7/2H`, `B7M/2HM`, `B8/8`, `B8M/8M`, `B16`) + กราฟแท่งเทียบ Yield/Tensile (`B7 > B8/B8M`) | ไฮไลต์ทีละแถวตรงเสียงพูด `B7` → `B7M` → `B8/B8M` → แท่ง `B7 > B8` → `B8 Cl.2 / B16` | `tick_clean.mp3` ตอนไฮไลต์แต่ละเกรด |
| **p3_s03_nut_orientation** | Split 2D+3D | 3D Macro Cutaway ของ **Hex Nut** หมุนให้เห็น 2 ด้านชัดเจน: ด้าน `Mark-up` (หันออก) vs ด้านเรียบ `Flat Surface / Plain Area` (หันเข้า) + เทียบความหนา **Heavy Nut vs Light Nut** | การ์ดกฎ 2 ข้อ + แผนภาพลูกศรแรงกด **Bearing Surface** + ป้าย `✓ Heavy Nut` vs `✕ Light Nut` | พูด `"หันด้าน Mark-up ออก"` → ลูกศรชี้ด้านนอก; `"Flat Surface"` → เรืองแสงสีฟ้าด้านใน; `"ห้ามใช้ Light Nut"` → กากบาทแดง | `tick_clean.mp3` + `warn_chime.mp3` ที่ป้ายห้าม Light Nut |

---

### Chapter 2 — พฤติกรรมการขันและแรงเสียดทาน (Tightening Physics)

| ซีน | Layout (Hybrid 2D+3D) | 3D PBR Viewport | 2D Vector Card / กราฟิก | จุด Beat-Sync ที่ต้องตรงเสียงพูด | SFX / BGM Cue |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **p3_s04_hookes_law** | Split 2D+3D (กราฟใหญ่ขวา + 3D โบลต์ยืดซ้าย) | 3D Stud Bolt จำลองแรงดึงยืดตัวตามเฟส (ยืดแล้วคืนตัว → ยืดคอดถาวร → ขาด) | กราฟ **Force vs. Extension (Hooke's Law)** วาดเส้นเรียลไทม์ผ่าน 3 โซน: `Elastic` (เขียว) → `Plastic` (ส้ม) → `Fracture` (แดง) + เส้นประล็อก **`≤ 75% Yield`** | เส้นกราฟวิ่งเข้าโซน `Elastic`, `Plastic`, `Fracture` ตรงคำพูด และเส้นประ `≤ 75% Yield` เด้งขึ้นตอนพูด `"75 เปอร์เซ็นต์"` | `whoosh_soft.mp3` + `tick_clean.mp3` ที่เส้น 75% |
| **p3_s05_friction_lube** | Split 2D+3D | 3D แสดงจุดเสียดสีเรืองแสงสีส้มที่ **Nut Face (50%)** และ **Threads (40%)** → ทา Anti-Seize เปลี่ยนเป็นลื่นสีฟ้า | Donut/Bar Breakdown: **`50% Nut Face` + `40% Thread` → เหลือ `10% Preload`** + การ์ด `Molykote P37` / `Belzona HP8211` + แถบเตือนแดง `⚠ ห้ามใช้ใน O₂ / EO / Cl₂` | ตัวเลข `10%`, `50%`, `40%` เด้งตามลำดับเสียงพูด และแถบเตือนแดงเด้งตรงคำว่า `"Oxygen, Ethylene Oxide หรือ Chlorine"` | `tick_clean.mp3` + `warn_chime.mp3` ที่แถบเตือน O₂/EO/Cl₂ |

---

### Chapter 3 — หน้างาน: จัดเก็บ ทำความสะอาด เกลียว และห้ามผสมวัสดุ

| ซีน | Layout (Hybrid 2D+3D) | 3D PBR Viewport | 2D Vector Card / กราฟิก | จุด Beat-Sync ที่ต้องตรงเสียงพูด | SFX / BGM Cue |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **p3_s06_storage_condition** | Split 2D+3D | 3D เปรียบเทียบ Stud Bolt สภาพดีเงางาม (`✓`) vs โบลต์เป็นสนิม/คดงอ (`✕`) | Checklist การจัดเก็บแยกชุดในกล่องแห้ง + การ์ดแดง 4 อาการห้ามใช้ (`สนิม / รอยคอด / คดงอ / เกลียวล้ม`) + ป้ายเตือน `แจ้ง Job Owner ทันที` | พูด `"สนิม มีรอยคอด คดงอ หรือเกลียวล้ม"` → ไฮไลต์การ์ดแดง + แถบแจ้ง Job Owner | `warn_chime.mp3` ตอนขึ้นแถบแจ้ง Job Owner |
| **p3_s07_bolt_engagement** | Measurement Dashboard (เหมือน S16/S17 ของ Part 1) | 3D Macro ด้านข้างของ Nut & Stud Bolt แสดงระยะเกลียวโผล่ **`≥ 1 Full Thread`** (สีเขียว) + เรืองแสง **3 เกลียวแรก (Max Stress Profile)** vs โบลต์ยุบจมในนัท (หยดน้ำเข้าเกิดสนิม) | การ์ดเกณฑ์ `Bolt Engagement ≥ 1 เกลียวเต็ม` + ภาพตัดขวาง Stress 3 เกลียวแรก + ป้ายห้ามโบลต์จม | พูด `"อย่างน้อย 1 เกลียวเต็ม"` → เกจวัดเกลียวเด้งเขียว; `"3 เกลียวแรก"` → โซน Stress เรืองแสง; `"ยุบจมเข้าไปในนัท"` → สลับภาพเตือนน้ำขัง | `tick_clean.mp3` + `warn_chime.mp3` ตอนแสดงโบลต์จม |
| **p3_s08_no_mixing** | Split 2D+3D | 3D หน้าแปลนที่ใส่โบลต์คละสีวัสดุ (Carbon + Stainless) จำลองการขยายตัวไม่เท่ากันและจุดกัดกร่อน | การ์ดเตือน **ห้าม Mixing Grade & Material** แบ่ง 2 คอลัมน์: `1. Thermal Expansion Mismatch → รั่ว` และ `2. Galvanic Corrosion` | พูด `"ข้อแรก... ขยายตัวไม่เท่ากัน"` → การ์ด 1 เด้ง; `"ข้อที่สอง... Galvanic Corrosion"` → การ์ด 2 เด้ง | `warn_chime.mp3` + `tick_clean.mp3` |

---

### Chapter 4 — เอกสารและจุดตรวจ Joint Checker (ASME PCC-1 Inspection)

| ซีน | Layout (Hybrid 2D+3D) | 3D PBR Viewport | 2D Vector Card / กราฟิก | จุด Beat-Sync ที่ต้องตรงเสียงพูด | SFX / BGM Cue |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **p3_s09_documents** | Split 2D+3D | 3D Flange Joint ครบชุด (Flange + Gasket + Stud Bolts + Heavy Nuts) หมุนช้าๆ | 3 การ์ดเอกสารเรียงทีละใบ: `1. Plant Piping Spec` • `2. Piping ISO Drawing` • `3. Flange Assembly Check Sheet (ASME PCC-1)` | การ์ดเอกสารทั้ง 3 ใบเด้งเรียง 1 → 2 → 3 ตรงจังหวะเสียงพูด | `tick_clean.mp3` ×3 |
| **p3_s10_joint_checker** | Inspection Dashboard (เหมือน S15/S17 ของ Part 1) | 3D Flange Joint เรืองแสงไล่ตรวจทีละจุด (Bolts → Heavy Nuts → Thread Protrusion → Final Torque) แล้วเปลี่ยนเป็นสีเขียวทั้งชุด | **Flange Assembly Final Inspection Sheet** ไฮไลต์ **Item 3 & Item 4** + Checklist 6 จุดตรวจ → ปั๊มตรา **`✓ PASSED`** ปิดท้าย | ติ๊กถูกไล่ทีละข้อ 1–6 ตามเสียงพูด และปั๊ม **`✓ PASSED`** + หน้าแปลนสีเขียวตรงคำว่า `"ผ่านเกณฑ์พร้อมเดินระบบครับ"` | `tick_clean.mp3` + **`passed_chime.mp3`** ตอนจบ |

---

## มาตรฐาน QA ก่อนเรนเดอร์จริง (Approval Gate #2)
1. สร้างเสียงพากย์ `Charon` ทั้ง 10 ซีน (`generate_full_charon_tts.py`, `speed 0.95–1.0`, `-16 LUFS`, ตัด Dead Air ไม่ให้ค้าง) + `extract_beats.py` ล็อก Beat-Sync ทุกซีน
2. เรนเดอร์ **Keyframe Stills 4 ภาพ** (`p3_s01_intro`, `p3_s04_hookes_law`, `p3_s07_bolt_engagement`, `p3_s10_joint_checker`) ส่งให้ผู้ใช้ตรวจและ **รอคำสั่งอนุญาต `"เรนเดอร์"`** ก่อนเรนเดอร์ MP4 เต็ม
3. ตรวจ `ffprobe` (`1920×1080`, `30fps`, H.264, AAC `48kHz` stereo) + **Earshot `measure`** (`-16.0 ± 0.5 LUFS`, `≤ -1.5 dBTP`, `0 clipped`, `digital_silence_frac < 8%`)
