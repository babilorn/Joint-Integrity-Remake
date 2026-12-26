# Storyboard Draft — Joint Integrity Part 2/4: Gasket Selection, Color Coding & Inspection (Hybrid 2D + 3D)

> [!IMPORTANT]
> **Approval Gate (ตรวจสอบ Storyboard + Keyframe Stills ก่อนเรนเดอร์):**
> เอกสารนี้สรุป Layout, อุปกรณ์ 3D PBR, กราฟิก 2D, จุด Beat-to-Voice Sync และคิวเสียง Clean Industrial Training Mix สำหรับ **Part 2/4** (`9 ซีน`, `1920×1080 @ 30fps`, เสียงชาย `Charon` 0.95x, ฟอนต์ Offline `Noto Sans Thai` + `JetBrains Mono`, **โลโก้ GC อย่างเดียว ไม่แสดง GCME**)

---

## มาตรฐาน UI & Audio Architecture

- **Composition ID:** `JointIntegrityPart2Full` (`1920×1080 @ 30 fps`, React 18 + Remotion + `@remotion/three`)
- **GC Branding & Header/Footer:**
  - **Opener (`p2_s01_intro`):** ป้ายโลโก้ `public/logo-gc.png` มุมซ้ายบนอย่างเดียว (ไม่แสดง GCME) + ฉาก 3D Hero Orbit ของปะเก็น Spiral Wound วางคั่นระหว่างหน้าแปลน Weld-Neck
  - **EpisodeHeader (S02–S09):** `logo-gc.png` + `JOINT INTEGRITY PART 2/4 • CHAPTER X OF 4` + 4 Progress Pills + ป้าย `ASME B16.20 • PCC-1`
  - **DocControlFooter:** ซ้าย `GC TECHNICAL TRAINING • DOC: GC-JI-02 REV.02` | ขวา `REF: ASME B16.20 / ASME B16.21 / ASME PCC-1-2019`
- **Audio & Beat-Sync Pipeline:**
  - เสียงชาย **`Charon` (`0.95x`)** เก็บใน `public/audio_part2/` + `src/timings_part2.json` + `src/beats_part2.json`
  - Clean Industrial Training Mix (`bgm_bed.mp3`, `whoosh_soft.mp3`, `tick_clean.mp3`, `warn_chime.mp3`, `passed_chime.mp3`)

---

## Shot-by-Shot Storyboard (4 Chapters, 9 Scenes)

| ซีน | Chapter | 3D PBR Viewport | 2D Vector Card / กราฟิก | จุด Beat-Sync ที่ต้องตรงเสียงพูด |
| :--- | :--- | :--- | :--- | :--- |
| **p2_s01_intro** | Ch.1 | Full-screen 3D Exploded Flange + Spiral Wound Gasket บีบเข้าหากันเป็น Static Seal กั้นของไหลภายใน | โลโก้ `GC` มุมซ้ายบน + Title `Gasket Selection / Color Coding & Inspection` | ปะเก็นประกบซีลเรืองแสงสีเขียวตรงคำว่า `"Static Seal"` |
| **p2_s02_gasket_types** | Ch.1 | 3D โชว์ปะเก็น 3 ชนิดสลับตามเสียงพูด (`Non-Metallic Sheet` → `Spiral Wound` → `Metallic RTJ Ring`) | ตารางเปรียบเทียบ **3 Gasket Categories** (`ASME B16.21` vs `ASME B16.20` Semi-Metallic & Metallic) | ไฮไลต์การ์ดประเภทที่ 1 → 2 → 3 พร้อมสลับโมเดล 3D ตามเสียงพูด |
| **p2_s03_spw_anatomy** | Ch.2 | 3D Axial Exploded View แยก 3 วงแหวนของ **Spiral Wound Gasket** (`Inner Ring` • `V-Winding + Filler` • `Outer Centering Ring`) | แผนภาพตัดขวาง 3 ส่วนประกอบและหน้าที่หลัก (`กันโก่ง/Erosion` • `รับแรงบีบอัดกันรั่ว` • `จัดศูนย์กลาง`) | วงแหวน 3D แยกและเรืองแสงทีละชั้น `Inner Ring` → `Winding` → `Outer Ring` |
| **p2_s04_spw_marking** | Ch.2 | 3D Macro ซูมหน้าแผ่นปะเก็นที่มีตัวอักษรตอกจริง (`CanvasTexture`: `IR SS316L` & `4" 150# 316L/PTFE ASME B16.20`) | แผนผังถอดรหัส **ASME B16.20 Stamping** ทั้งขอบ ID และแผ่น Outer Ring | ไฮไลต์วงแสงชี้ขอบ `Inner Ring` → สลับชี้รหัสบน `Outer Ring` ตามเสียงพูด |
| **p2_s05_color_codes** | Ch.2 | 3D ปะเก็นหมุนโชว์สีขอบ OD จริง (พื้นเขียว `316L` + แถบคาดขาว `PTFE` + แต้มสีน้ำเงิน `150#` 4 มุม) | ตาราง **3-Layer Color Coding Matrix** (Winding Metal • Filler Stripe • GCWI 4-Corner Pressure Rating) | ไฮไลต์ตาราง `Winding` → `Filler` → `GC Pressure Rating 4 มุม` ตามเสียงพูด |
| **p2_s06_kamprofile** | Ch.2 | 3D Cutaway **Kamprofile Gasket** โชว์ร่องฟันปลาโลหะ `Serrated Core` เงาวับพร้อมชั้นเคลือบ Graphite ด้านบน-ล่าง | การ์ดโครงสร้างและตารางเทียบข้อดี-ข้อจำกัด (`High P/T`, `Low Seating Stress`, `Re-conditionable Core` vs `High Cost`) | ไฮไลต์ชั้น `Serrated Core` → `Filler Layer` → `Re-conditionable` |
| **p2_s07_good_condition** | Ch.3 | 3D เปรียบเทียบปะเก็นใหม่สมบูรณ์ (`✓`) vs ปะเก็นเก่าบี้แบน / ใส่ซ้อน 2 แผ่น `Double Gasket` (`✕`) | Checklist หน้างาน (บันทึกตอนถอด • นับรวม Vent/Drain/Manhole • แจ้ง Job Owner) + แถบแดง `⛔ ห้าม Re-use & ห้าม Double Gasket` | ไฮไลต์ครบทุกข้อ + `warn_chime.mp3` ตอนขึ้นแถบแดงห้าม Double Gasket |
| **p2_s08_documents** | Ch.4 | 3D Flange + Gasket + Bolt Circle พร้อม EngineerAvatar callout | 4 การ์ดเอกสารบังคับ (`1. Plant Piping Spec` • `2. Isolation Blind List` • `3. Piping ISO Drawing` • `4. Check Sheet`) | การ์ดเอกสาร 1 → 2 → 3 → 4 สว่างเรียงตามเสียงพูด |
| **p2_s09_joint_checker** | Ch.4 | 3D ลำแสงไฟฉาย + กระจกพับส่องตรวจแถบสีขอบ OD ปะเก็นที่แตะชิดสตัดโบลต์พอดี → หน้าแปลนสีเขียว `✓ PASSED` | **Flange Inspection Sheet (Item 2)** ตรวจรหัสสี • ไม่ซ้อน 2 แผ่น • OD ไม่ชนโบลต์และไม่ห่างผิดขนาด → **`✓ PASSED`** | ติ๊กครบตามลำดับเสียงพูด + `passed_chime.mp3` ปิดท้าย |
