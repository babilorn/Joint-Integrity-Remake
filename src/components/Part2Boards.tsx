import React from 'react';
import { useCurrentFrame } from 'remotion';
import { COLORS, FONT_MONO, FONT_SANS } from '../theme';

/* -------------------------------------------------------------------------- */
/*  S02: 3 ASME Gasket Categories Matrix                                      */
/* -------------------------------------------------------------------------- */
export const GasketTypesMatrixBoard: React.FC<{
  f1: number;
  f2: number;
  f3: number;
}> = ({ f1, f2, f3 }) => {
  const frame = useCurrentFrame();

  const items = [
    {
      no: '01',
      std: 'ASME B16.21',
      title: 'Non-Metallic Gasket (ปะเก็นอโลหะ)',
      materials: 'Non-Asbestos Compressed Fiber • PTFE (Teflon) • Flexible Graphite Sheet',
      usage: 'งานระบบ Utility, ความดันและอุณหภูมิต่ำ–ปานกลาง (Flat Face / Raised Face)',
      active: frame >= f1,
      color: COLORS.blue,
    },
    {
      no: '02',
      std: 'ASME B16.20',
      title: 'Semi-Metallic Gasket (ปะเก็นกึ่งโลหะ — นิยมสูงสุดใน GC)',
      materials: 'Spiral Wound Gasket (SPW) • Kamprofile • Double Jacketed',
      usage: 'ผสานความแข็งแรงของโลหะกับความยืดหยุ่นของ Filler ทนความดันและอุณหภูมิสูง คืนตัวดี',
      active: frame >= f2,
      color: COLORS.orange,
    },
    {
      no: '03',
      std: 'ASME B16.20',
      title: 'Metallic Gasket (ปะเก็นโลหะล้วน / Ring Type Joint)',
      materials: 'Solid Forged Carbon Steel • SS304 / SS316 / SS321 • Nickel Alloy (Oval / Octagonal)',
      usage: 'งานความดันและอุณหภูมิสูงจัด (High Temp & High Pressure) บนหน้าแปลนร่อง RTJ',
      active: frame >= f3,
      color: COLORS.green,
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, fontFamily: FONT_SANS }}>
      {items.map((it) => (
        <div
          key={it.no}
          style={{
            background: COLORS.white,
            borderRadius: 18,
            border: `2.5px solid ${it.active ? it.color : COLORS.border}`,
            padding: '18px 24px',
            display: 'flex',
            gap: 18,
            alignItems: 'center',
            boxShadow: it.active ? '0 14px 32px rgba(15,23,42,0.09)' : 'none',
          }}
        >
          <div
            style={{
              width: 58,
              height: 58,
              borderRadius: 14,
              background: it.active ? it.color : '#E2E8F0',
              color: it.active ? COLORS.white : COLORS.slate,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: FONT_MONO,
              fontSize: 22,
              fontWeight: 800,
              flexShrink: 0,
            }}
          >
            {it.no}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 20, fontWeight: 800, color: COLORS.navy, lineHeight: 1.45, paddingTop: 2, paddingBottom: 2 }}>{it.title}</span>
              <span style={{ fontFamily: FONT_MONO, fontSize: 13, fontWeight: 800, color: it.color, background: '#F1F5F9', padding: '5px 12px', borderRadius: 8 }}>
                {it.std}
              </span>
            </div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 13.5, fontWeight: 700, color: '#0369A1', marginTop: 4 }}>{it.materials}</div>
            <div style={{ fontSize: 15, color: COLORS.slate, marginTop: 4, lineHeight: 1.48 }}>{it.usage}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  S03: Spiral Wound Gasket 3-Part Anatomy Board                             */
/* -------------------------------------------------------------------------- */
export const SpwAnatomyBoard: React.FC<{
  fInner: number;
  fWinding: number;
  fOuter: number;
}> = ({ fInner, fWinding, fOuter }) => {
  const frame = useCurrentFrame();

  const parts = [
    {
      no: '1. INNER RING',
      th: 'วงแหวนด้านในสุด (ป้องกันขดลวดโก่งเข้าท่อ & Erosion)',
      desc: 'รับแรงอัดด้านใน ป้องกันขดลวด Winding บิดโก่งหลุดเข้าไปในกระแส Process และลดการกัดเซาะจากของไหล',
      active: frame >= fInner,
      color: COLORS.blue,
    },
    {
      no: '2. WINDING ELEMENT (HOOP)',
      th: 'ขดลวดโลหะพันสลับชั้น Filler (หัวใจหลักในการซีลกันรั่ว)',
      desc: 'แถบโลหะรูปตัว V พันสลับชั้นวัสดุอ่อน (Graphite / PTFE / Non-Asbestos) ทำหน้าที่ยุบตัวและคืนตัวรับแรงกดอัด',
      active: frame >= fWinding,
      color: COLORS.orange,
    },
    {
      no: '3. OUTER RING (GUIDE RING)',
      th: 'วงแหวนด้านนอกสุด (Centering Ring จัดศูนย์กลางปะเก็น)',
      desc: 'แตะชิดด้านในของสตัดโบลต์เพื่อจัดศูนย์กลางปะเก็นให้ตรงหน้าสัมผัสหน้าแปลนพอดีขณะสอดประกอบ',
      active: frame >= fOuter,
      color: COLORS.green,
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, fontFamily: FONT_SANS }}>
      {parts.map((p) => (
        <div
          key={p.no}
          style={{
            background: COLORS.white,
            borderRadius: 18,
            border: `2.5px solid ${p.active ? p.color : COLORS.border}`,
            borderLeft: `9px solid ${p.active ? p.color : '#CBD5E1'}`,
            padding: '18px 24px',
          }}
        >
          <div style={{ fontFamily: FONT_MONO, fontSize: 13.5, fontWeight: 800, color: p.color }}>{p.no}</div>
          <div style={{ fontSize: 20, fontWeight: 800, color: COLORS.navy, marginTop: 4, lineHeight: 1.45, paddingTop: 2, paddingBottom: 2 }}>{p.th}</div>
          <div style={{ fontSize: 15.5, color: COLORS.slate, marginTop: 5, lineHeight: 1.5 }}>{p.desc}</div>
        </div>
      ))}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  S04: ASME B16.20 ID & OD Stamping Decoder Board                           */
/* -------------------------------------------------------------------------- */
export const SpwStampingBoard: React.FC<{
  idFrame: number;
  odFrame: number;
}> = ({ idFrame, odFrame }) => {
  const frame = useCurrentFrame();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18, fontFamily: FONT_SANS }}>
      {/* Inner Ring Stamping */}
      <div
        style={{
          background: COLORS.white,
          borderRadius: 18,
          border: `2.5px solid ${frame >= idFrame ? COLORS.orange : COLORS.border}`,
          padding: '20px 24px',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontFamily: FONT_MONO, fontSize: 13, fontWeight: 800, color: COLORS.orange }}>
            ZONE 01 • INNER RING (ID) STAMPING
          </span>
          <span style={{ background: COLORS.orangeSoft, border: `1.5px solid ${COLORS.orange}`, color: '#C2410C', padding: '4px 12px', borderRadius: 8, fontFamily: FONT_MONO, fontSize: 15, fontWeight: 800 }}>
            IR : SS316L
          </span>
        </div>
        <div style={{ fontSize: 20, fontWeight: 800, color: COLORS.navy, marginTop: 8, lineHeight: 1.45, paddingTop: 2, paddingBottom: 2 }}>
          ขอบวงแหวนด้านใน (ID): ตอกรหัสเกรดวัสดุของ Inner Ring
        </div>
        <div style={{ fontSize: 15.5, color: COLORS.slate, marginTop: 4, lineHeight: 1.5 }}>
          ใช้ยืนยันว่าวงแหวนด้านในที่สัมผัสสารเคมีโดยตรงเป็นเกรดสแตนเลสหรืออัลลอยตรงตาม Piping Spec (เช่น <strong style={{ fontFamily: FONT_MONO }}>SS316L</strong>)
        </div>
      </div>

      {/* Outer Ring Stamping */}
      <div
        style={{
          background: COLORS.white,
          borderRadius: 18,
          border: `2.5px solid ${frame >= odFrame ? COLORS.blue : COLORS.border}`,
          padding: '20px 24px',
        }}
      >
        <div style={{ fontFamily: FONT_MONO, fontSize: 13, fontWeight: 800, color: COLORS.blue }}>
          ZONE 02 • OUTER CENTERING RING (OD FACE) STAMPING
        </div>
        <div style={{ background: COLORS.navyDark, color: COLORS.blueBright, padding: '14px 20px', borderRadius: 12, fontFamily: FONT_MONO, fontSize: 20, fontWeight: 800, marginTop: 10, textAlign: 'center', letterSpacing: 1 }}>
          ★ GC-MFG • 4&quot; 150# • OR: CS • 316L / PTFE • ASME B16.20
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginTop: 14 }}>
          <div style={{ background: '#F8FAFC', border: `1.5px solid ${COLORS.border}`, borderRadius: 12, padding: '10px 14px' }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 800, color: COLORS.navy }}>4&quot; 150#</div>
            <div style={{ fontSize: 13.5, color: COLORS.slate, marginTop: 2 }}>ขนาดท่อ NPS 4 นิ้ว • Class 150</div>
          </div>
          <div style={{ background: '#F8FAFC', border: `1.5px solid ${COLORS.border}`, borderRadius: 12, padding: '10px 14px' }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 800, color: COLORS.orange }}>316L / PTFE</div>
            <div style={{ fontSize: 13.5, color: COLORS.slate, marginTop: 2 }}>ลวด Winding SS316L + Filler PTFE</div>
          </div>
          <div style={{ background: '#F8FAFC', border: `1.5px solid ${COLORS.border}`, borderRadius: 12, padding: '10px 14px' }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 800, color: COLORS.blue }}>ASME B16.20</div>
            <div style={{ fontSize: 13.5, color: COLORS.slate, marginTop: 2 }}>มาตรฐานการผลิตปะเก็นกึ่งโลหะ</div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  S05: ASME B16.20 Winding/Filler & GCWI Pressure Rating Color Code Board   */
/* -------------------------------------------------------------------------- */
export const GasketColorCodeBoard: React.FC<{
  windingFrame: number;
  fillerFrame: number;
  ratingFrame: number;
}> = ({ windingFrame, fillerFrame, ratingFrame }) => {
  const frame = useCurrentFrame();

  const Chip: React.FC<{ hex: string; border?: string; label: string }> = ({ hex, border = '#CBD5E1', label }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, background: '#F8FAFC', border: `1.5px solid ${COLORS.border}`, borderRadius: 10, padding: '8px 12px' }}>
      <span style={{ width: 22, height: 22, borderRadius: 6, background: hex, border: `2px solid ${border}`, flexShrink: 0 }} />
      <span style={{ fontSize: 14.5, fontWeight: 800, color: COLORS.navy }}>{label}</span>
    </div>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14, fontFamily: FONT_SANS }}>
      {/* 1. Winding Metal Continuous OD Color */}
      <div style={{ background: COLORS.white, borderRadius: 18, border: `2.5px solid ${frame >= windingFrame ? COLORS.green : COLORS.border}`, padding: '15px 22px' }}>
        <div style={{ fontFamily: FONT_MONO, fontSize: 12.5, fontWeight: 800, color: '#047857' }}>
          1. WINDING METAL • สีพื้นตลอดแนวขอบนอกสุด (ASME B16.20 CONTINUOUS OD EDGE)
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginTop: 10 }}>
          <Chip hex="#FACC15" border="#CA8A04" label="สีเหลือง = 304 SS" />
          <Chip hex="#10B981" border="#047857" label="สีเขียว = 316L SS" />
          <Chip hex="#14B8A6" border="#0F766E" label="สีฟ้าอมเขียว = 321 SS" />
        </div>
      </div>

      {/* 2. Filler Material Stripes */}
      <div style={{ background: COLORS.white, borderRadius: 18, border: `2.5px solid ${frame >= fillerFrame ? COLORS.blue : COLORS.border}`, padding: '15px 22px' }}>
        <div style={{ fontFamily: FONT_MONO, fontSize: 12.5, fontWeight: 800, color: COLORS.blue }}>
          2. FILLER MATERIAL • แถบสีคาดตัดเป็นช่วงบนขอบ OD (ASME B16.20 STRIPES)
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginTop: 10 }}>
          <Chip hex="#64748B" border="#334155" label="แถบสีเทา = Graphite" />
          <Chip hex="#FFFFFF" border="#64748B" label="แถบสีขาว = PTFE" />
          <Chip hex="#86EFAC" border="#16A34A" label="แถบเขียวอ่อน = Ceramic" />
        </div>
      </div>

      {/* 3. GCWI 4-Corner Pressure Rating Spray Code */}
      <div style={{ background: COLORS.white, borderRadius: 18, border: `2.5px solid ${frame >= ratingFrame ? COLORS.orange : COLORS.border}`, padding: '15px 22px' }}>
        <div style={{ fontFamily: FONT_MONO, fontSize: 12.5, fontWeight: 800, color: COLORS.orange }}>
          3. GCWI PRESSURE RATING • สีพ่นที่ขอบ OD 4 มุม (ตรวจเช็กได้แม้ประกอบเข้าหน้าแปลนแล้ว)
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10, marginTop: 10 }}>
          <Chip hex="#2563EB" border="#1D4ED8" label="150# น้ำเงิน" />
          <Chip hex="#16A34A" border="#15803D" label="300# เขียว" />
          <Chip hex="#DC2626" border="#991B1B" label="600# แดง" />
          <Chip hex="#FFFFFF" border="#64748B" label="900# ขาว" />
          <Chip hex="#0F172A" border="#000000" label="1500# ดำ" />
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  S06: Kamprofile Gasket Structure & Advantages Board                       */
/* -------------------------------------------------------------------------- */
export const KamprofileBoard: React.FC<{
  serratedFrame: number;
  benefitsFrame: number;
  recondFrame: number;
}> = ({ serratedFrame, benefitsFrame, recondFrame }) => {
  const frame = useCurrentFrame();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, fontFamily: FONT_SANS }}>
      <div style={{ background: COLORS.white, borderRadius: 18, border: `2.5px solid ${frame >= serratedFrame ? COLORS.orange : COLORS.border}`, padding: '20px 24px' }}>
        <div style={{ fontFamily: FONT_MONO, fontSize: 13, fontWeight: 800, color: COLORS.orange }}>
          KAMPROFILE GASKET • SERRATED METAL CORE + SOFT FACING
        </div>
        <div style={{ fontSize: 22, fontWeight: 800, color: COLORS.navy, marginTop: 4, lineHeight: 1.45, paddingTop: 2, paddingBottom: 2 }}>
          แกนโลหะกลึงร่องฟันปลา (Serrated) สองด้าน เคลือบทับด้วยชั้น Graphite หรือ PTFE
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div style={{ background: COLORS.white, borderRadius: 18, border: `2px solid ${frame >= benefitsFrame ? COLORS.green : COLORS.border}`, padding: '18px 22px' }}>
          <div style={{ fontFamily: FONT_MONO, fontSize: 13, fontWeight: 800, color: COLORS.green }}>KEY ADVANTAGES (จุดเด่น)</div>
          <ul style={{ margin: '10px 0 0 18px', padding: 0, fontSize: 15.5, color: COLORS.navy, lineHeight: 1.65 }}>
            <li>ทนความดันและอุณหภูมิสูงมาก คืนตัวดีเยี่ยม</li>
            <li>ใช้แรงบีบอัดเริ่มต้น (Gasket Seating Stress) <strong>ต่ำกว่า SPW</strong></li>
            <li>กระจายแรงกดบนผิวหน้าแปลนสม่ำเสมอ ไม่ทำหน้าแปลนเป็นรอย</li>
          </ul>
        </div>

        <div style={{ background: COLORS.white, borderRadius: 18, border: `2px solid ${frame >= recondFrame ? COLORS.blue : COLORS.border}`, padding: '18px 22px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 13, fontWeight: 800, color: COLORS.blue }}>LIFECYCLE &amp; COST</div>
            <div style={{ fontSize: 17.5, fontWeight: 800, color: '#065F46', marginTop: 8, lineHeight: 1.45 }}>
              ✓ แกนโลหะนำกลับมา Re-condition เคลือบ Filler ใช้ซ้ำได้
            </div>
            <div style={{ fontSize: 15, color: COLORS.slate, marginTop: 6, lineHeight: 1.5 }}>
              ช่วยประหยัดค่าใช้จ่ายระยะยาวในงานซ่อมบำรุง แต่มีต้นทุนราคาเริ่มต้นต่อชิ้นสูงกว่าปะเก็นทั่วไป
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  S07: Pre-Assembly Good Condition & No Double Gasket Board                 */
/* -------------------------------------------------------------------------- */
export const GasketPreAssemblyBoard: React.FC<{
  countFrame: number;
  jobOwnerFrame: number;
  noDoubleFrame: number;
}> = ({ countFrame, jobOwnerFrame, noDoubleFrame }) => {
  const frame = useCurrentFrame();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, fontFamily: FONT_SANS }}>
      <div style={{ background: COLORS.white, borderRadius: 18, border: `2px solid ${COLORS.blue}`, padding: '18px 24px' }}>
        <div style={{ fontFamily: FONT_MONO, fontSize: 13, fontWeight: 800, color: COLORS.blue }}>
          PRE-ASSEMBLY CHECKLIST • CONTRACTOR FLANGE ASSEMBLY
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 10, fontSize: 16.5, color: COLORS.navy, lineHeight: 1.5 }}>
          <div><strong>1. บันทึกตั้งแต่ตอนถอด (Disassembly):</strong> จดสเปกปะเก็นเดิมเทียบกับแบบ ISO และ Piping Spec เสมอ</div>
          <div style={{ color: frame >= countFrame ? '#0369A1' : COLORS.navy }}>
            <strong>2. ตรวจนับครบทุกจุด:</strong> เช็กจำนวนปะเก็นใหม่ตาม Isolation Blind List รวมจุด <strong>Vent • Drain • Manhole</strong>
          </div>
          <div style={{ color: frame >= jobOwnerFrame ? '#B45309' : COLORS.navy }}>
            <strong>3. ตรวจสภาพและสเปกทุกชิ้น:</strong> หากขนาดหรือ Class Rating ไม่ตรงหน้างาน → <strong>แจ้ง Job Owner ทันที</strong>
          </div>
        </div>
      </div>

      <div
        style={{
          background: frame >= noDoubleFrame ? '#991B1B' : COLORS.redSoft,
          color: frame >= noDoubleFrame ? COLORS.white : '#991B1B',
          borderRadius: 18,
          border: '2.5px solid #EF4444',
          padding: '20px 24px',
        }}
      >
        <div style={{ fontFamily: FONT_MONO, fontSize: 13, fontWeight: 800, opacity: 0.9 }}>
          ZERO-TOLERANCE SAFETY PROHIBITION
        </div>
        <div style={{ fontSize: 22, fontWeight: 800, marginTop: 4, lineHeight: 1.45, paddingTop: 2, paddingBottom: 2 }}>
          ⛔ ห้ามนำปะเก็นเก่ากลับมาใช้ซ้ำ (No Re-use) และห้ามใส่ปะเก็นซ้อน (No Double Gasket) เด็ดขาด!
        </div>
        <div style={{ fontSize: 15.5, marginTop: 6, opacity: 0.95, lineHeight: 1.48 }}>
          การใส่ปะเก็นซ้อน 2 แผ่นเพื่อแก้ปัญหาช่องว่างหน้าแปลนห่าง จะทำให้ปะเก็นระเบิดหลุด (Blow-out) เมื่อรับความดันเดินเครื่องจริง
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  S08: 4 Mandatory Gasket Documents Board                                   */
/* -------------------------------------------------------------------------- */
export const GasketDocumentsBoard: React.FC<{
  d1: number;
  d2: number;
  d3: number;
  d4: number;
}> = ({ d1, d2, d3, d4 }) => {
  const frame = useCurrentFrame();
  const docs = [
    { no: '01', title: 'Plant Piping Specification', desc: 'ตรวจยืนยันเกรดวัสดุ Winding, Filler และ Inner Ring ตามประเภทสารเคมี', active: frame >= d1, col: COLORS.blue },
    { no: '02', title: 'Isolation Blind List', desc: 'ตรวจเช็กจำนวนจุดต่อหน้าแปลน ขนาด NPS และ Class Rating ทั้งระบบ', active: frame >= d2, col: '#0EA5E9' },
    { no: '03', title: 'Piping Isometric Drawing', desc: 'เทียบชนิดปะเก็น (Non-Asbestos / SPW / Kamprofile) กับตำแหน่งหน้างานจริง', active: frame >= d3, col: COLORS.orange },
    { no: '04', title: 'Flange Assembly Check Sheet', desc: 'บันทึกผลการตรวจปะเก็นใน Item 2 ตามมาตรฐาน ASME PCC-1', active: frame >= d4, col: COLORS.green },
  ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, fontFamily: FONT_SANS }}>
      {docs.map((d) => (
        <div
          key={d.no}
          style={{
            background: COLORS.white,
            borderRadius: 18,
            border: `2.5px solid ${d.active ? d.col : COLORS.border}`,
            padding: '20px 22px',
            boxShadow: d.active ? '0 12px 28px rgba(15,23,42,0.08)' : 'none',
          }}
        >
          <div style={{ fontFamily: FONT_MONO, fontSize: 13, fontWeight: 800, color: d.col }}>MANDATORY DOC {d.no}</div>
          <div style={{ fontSize: 20, fontWeight: 800, color: COLORS.navy, marginTop: 6, lineHeight: 1.45, paddingTop: 2, paddingBottom: 2 }}>{d.title}</div>
          <div style={{ fontSize: 15, color: COLORS.slate, marginTop: 6, lineHeight: 1.5 }}>{d.desc}</div>
        </div>
      ))}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  S09: Joint Checker Item 2 Gasket Inspection Sheet                         */
/* -------------------------------------------------------------------------- */
export const Part2JointCheckerBoard: React.FC<{
  flashFrame: number;
  noDoubleFrame: number;
  odFrame: number;
  passedFrame: number;
}> = ({ flashFrame, noDoubleFrame, odFrame, passedFrame }) => {
  const frame = useCurrentFrame();
  const passed = frame >= passedFrame;

  const checks = [
    {
      no: '2.1',
      title: 'Flashlight & Mirror Color-Code Verification',
      desc: 'ส่องไฟฉายและกระจกพับตรวจแถบสีขอบ OD (Winding • Filler • สีพ่น 4 มุม Class Rating) ตรงตามแบบ ISO & Piping Spec',
      done: frame >= flashFrame,
    },
    {
      no: '2.2',
      title: 'Confirm Single Gasket Only (Zero Double Gasket)',
      desc: 'ส่องยืนยันในช่องหน้าแปลนว่าใส่ปะเก็นใหม่เพียง 1 แผ่น ไม่มีการสอดปะเก็นซ้อนเด็ดขาด',
      done: frame >= noDoubleFrame,
    },
    {
      no: '2.3',
      title: 'Verify Outer Ring OD-to-Bolt Clearance',
      desc: 'ขอบ OD ปะเก็นไม่เบียดชนโบลต์เสียหาย และไม่ห่างจากแนวโบลต์เกินไป (ห่างเกิน = เลือกผิด Size หรือผิด Class Rating)',
      done: frame >= odFrame,
    },
  ];

  return (
    <div
      style={{
        background: COLORS.white,
        borderRadius: 20,
        border: `3px solid ${passed ? COLORS.green : COLORS.navy}`,
        overflow: 'hidden',
        boxShadow: '0 18px 42px rgba(15,23,42,0.11)',
        fontFamily: FONT_SANS,
      }}
    >
      <div style={{ background: COLORS.navyDark, color: COLORS.white, padding: '16px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontFamily: FONT_MONO, fontSize: 12, fontWeight: 800, color: COLORS.blueBright }}>
            FLANGE ASSEMBLY FINAL INSPECTION SHEET • ITEM 2 GASKET CHECK
          </div>
          <div style={{ fontSize: 21, fontWeight: 800, paddingTop: 2, paddingBottom: 2 }}>
            เทคนิคตรวจสอบปะเก็นสำหรับ Joint Checker (ASME PCC-1)
          </div>
        </div>
        <div
          style={{
            background: passed ? COLORS.green : 'rgba(249,115,22,0.2)',
            border: `2px solid ${passed ? '#A7F3D0' : COLORS.orange}`,
            color: passed ? COLORS.white : '#FDBA74',
            padding: '8px 16px',
            borderRadius: 10,
            fontFamily: FONT_MONO,
            fontSize: 15,
            fontWeight: 800,
          }}
        >
          {passed ? '✓ ITEM 2 PASSED' : '● INSPECTING GASKET'}
        </div>
      </div>

      <div style={{ padding: '18px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        {checks.map((c) => (
          <div
            key={c.no}
            style={{
              background: c.done ? COLORS.greenSoft : '#F8FAFC',
              border: `2px solid ${c.done ? COLORS.green : COLORS.border}`,
              borderRadius: 14,
              padding: '14px 18px',
              display: 'flex',
              alignItems: 'center',
              gap: 16,
            }}
          >
            <div
              style={{
                width: 42,
                height: 42,
                borderRadius: 10,
                background: c.done ? COLORS.green : '#CBD5E1',
                color: COLORS.white,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: FONT_MONO,
                fontSize: 15,
                fontWeight: 800,
                flexShrink: 0,
              }}
            >
              {c.done ? '✓' : c.no}
            </div>
            <div>
              <div style={{ fontSize: 17.5, fontWeight: 800, color: COLORS.navy, lineHeight: 1.4 }}>{c.title}</div>
              <div style={{ fontSize: 15, color: COLORS.slate, marginTop: 3, lineHeight: 1.48 }}>{c.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
