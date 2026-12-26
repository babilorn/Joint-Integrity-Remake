# Storyboard Draft — Joint Integrity Part 4/4: Bolt Tightening, Sequence & Inspection (Hybrid 2D + 3D)

> [!IMPORTANT]
> **Approval Gate (ตรวจสอบ Storyboard + Keyframe Stills ก่อนเรนเดอร์):**
> เอกสารนี้สรุป Layout, อุปกรณ์ 3D PBR, กราฟิก 2D, จุด Beat-to-Voice Sync และคิวเสียง Clean Industrial Training Mix สำหรับ **Part 4/4** (`9 ซีน`, `1920×1080 @ 30fps`, เสียงชาย `Charon` 0.95x, ฟอนต์ Offline `Noto Sans Thai` + `JetBrains Mono`, **โลโก้ GC อย่างเดียว ไม่แสดง GCME**)

---

## มาตรฐาน UI & Audio Architecture

- **Composition ID:** `JointIntegrityPart4Full` (`1920×1080 @ 30 fps`, React 18 + Remotion + `@remotion/three`)
- **GC Branding & Header/Footer:**
  - **Opener (`p4_s01_intro`):** ป้ายโลโก้ `public/logo-gc.png` มุมซ้ายบนอย่างเดียว (ไม่แสดง GCME) + ฉาก 3D Hero Orbit เต็มจอของหน้าแปลนพร้อมหัวขันไฮดรอลิก/ทอร์กบนโบลต์
  - **EpisodeHeader (S02–S09):** `logo-gc.png` + `JOINT INTEGRITY PART 4/4 • CHAPTER X OF 4` + 4 Progress Pills + ป้าย `ASME PCC-1`
  - **DocControlFooter:** ซ้าย `GC TECHNICAL TRAINING • DOC: GC-JI-04 REV.02` | ขวา `REF: GCRP-10 / ASME PCC-1-2019`
- **Audio & Beat-Sync Pipeline:**
  - เสียงชาย **`Charon` (`0.95x`)** เก็บใน `public/audio_part4/` + `src/timings_part4.json` + `src/beats_part4.json`
  - Clean Industrial Training Mix (`bgm_bed.mp3`, `whoosh_soft.mp3`, `tick_clean.mp3`, `warn_chime.mp3`, `passed_chime.mp3`)

---

## Shot-by-Shot Storyboard (4 Chapters, 9 Scenes)

| ซีน | Chapter | 3D PBR Viewport | 2D Vector Card / กราฟิก | จุด Beat-Sync ที่ต้องตรงเสียงพูด |
| :--- | :--- | :--- | :--- | :--- |
| **p4_s01_intro** | Ch.1 | Full-screen 3D Flange Joint + Hydraulic Torque Head หมุนช้าๆ พร้อมแสงส้มวิ่งตามลำดับโบลต์ | โลโก้ `GC` มุมซ้ายบน + Title `Bolt Tightening / Sequence & Inspection` | ไฮไลต์หัวข้อ `1. GCRP-10 Method` และ `2. ASME PCC-1 Sequence` ตามเสียงพูด |
| **p4_s02_clamping_force** | Ch.1 | 3D Cutaway Flange Joint แสดงลูกศรแรงบีบอัด Clamping Force ชนะแรงดันของไหลสีฟ้าด้านในท่อ | แผนภาพสมดุลแรง + 4 การ์ดวิธีควบคุมแรงดึง (`Manual Torque`, `Hydraulic Torque`, `Bolt Tensioning`, `Bolt Elongation / DTI`) | ไฮไลต์วิธีวัดแต่ละแบบตรงคำพูด `ประแจทอร์ก` → `Bolt Tensioning` → `Bolt Elongation` |
| **p4_s03_gcrp10_table** | Ch.1 | 3D เครื่องมือขันเปลี่ยนตามขนาดโบลต์ (Spanner/Torque → Hydraulic Torque → Hydraulic Tensioner Cylinder) | **ตาราง 4 แถบสี GCRP-10** (ขาว `<200 ft-lb, <1"` • เหลือง `≥200 ft-lb, <1"` • เขียว `1"–<2"` • ฟ้า `≥2"` & Hydrogen `≥1.5"`) | ไฮไลต์แถบสีขาว → เหลือง → เขียว → ฟ้า ตรงจังหวะเสียงพูดทีละสี |
| **p4_s04_star_pattern** | Ch.2 | 3D Axial Front View หน้าแปลน 8 โบลต์ เรืองแสงวิ่งข้ามฝั่งตรงข้ามตามลำดับ `1→2→3→4→5→6→7→8` | แผนผังวงกลม **ASME PCC-1 8-Bolt Star Pattern** วาดเส้นทแยงข้ามฝั่ง `1→2→3→4→5→6→7→8` สดตามจังหวะ | โบลต์หมายเลข `1, 2`, `3, 4`, `5–8` สว่างขึ้นพร้อมเส้นโยงตรงจังหวะเสียงอ่านตัวเลข |
| **p4_s05_four_rounds** | Ch.2 | 3D หน้าแปลนแสดงรอบขัน 1–3 (Star) และรอบ 4 วงแหวนแสงวิ่งวนตามเข็มนาฬิกาครบทุกนัท | กราฟ **4-Round Bolt Load & Relaxation** (`30%` → `60%` → `100%` → **`Round 4: 100% Rotational Pass`** ปรับกราฟทุกโบลต์เรียบเท่ากัน) | แท่ง/เส้นกราฟ `30%`, `60%`, `100%`, และ `Round 4 Rotational Pass` เด้งตรงคำพูดแต่ละรอบ |
| **p4_s06_field_steps** | Ch.3 | 3D แสดงการสอดปะเก็น ทาสารหล่อลื่น และตัวเลขมาร์ก `1–8` รอบขอบหน้าแปลน + Hand Tighten | 4 การ์ดขั้นตอน Pre-Torque (`Alignment` → `New Gasket` → `Lube & Number Marking` → `Hand Tighten ≤ 20%`) | การ์ดขั้นตอน 1 → 2 → 3 → 4 สว่างเรียงตามเสียงพูด |
| **p4_s07_flange_gap_check** | Ch.3 | 3D Macro Taper/Feeler Gauge สอดวัดช่องว่าง Flange Gap รอบหน้าแปลน (สลับจุดวัด 4 มุม → 8 มุม) | Dashboard เปรียบเทียบจุดวัด **Flange Gap**: ซ้าย `< 12" → วัด 4 มุม (90°)` vs ขวา `≥ 14" → วัดละเอียด 8 มุม` | ไฮไลต์ผัง 4 มุมตอนพูด `"น้อยกว่า 12 นิ้ว"` และผัง 8 มุมตอนพูด `"ตั้งแต่ 14 นิ้วขึ้นไป"` |
| **p4_s08_docs_workflow** | Ch.4 | 3D Complete Flange Assembly พร้อม EngineerAvatar callout | การ์ดเอกสาร 3 ใบ (`Isolation Blind List`, `Torque Table`, `Check Sheet`) + แผนผัง **3-Tier Flow** (`Contractor → QA/QC → Joint Checker → Plant Operation`) | การ์ดเอกสาร 1–3 และกล่อง Flow 3 ระดับสว่างตามลำดับเสียงพูด |
| **p4_s09_joint_checker_final** | Ch.4 | 3D จำลองค้อนทองเหลืองเคาะหัวนัท (**Hammer Test**) + ลำแสงไฟฉายส่องปะเก็น → หน้าแปลนสีเขียว `ZERO LEAK` | **Flange Assembly Final Inspection Sheet (Item 6)** 4 Trick Points → ปั๊ม **`✓ PASSED • ZERO LEAK READY`** | ติ๊กครบ 4 ข้อตามเสียงพูด + `passed_chime.mp3` ตอนพูด `"Zero Leak ครับ"` |
