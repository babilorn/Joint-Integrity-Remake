import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONT_MONO, FONT_SANS } from '../theme';

/* -------------------------------------------------------------------------- */
/*  S02: Quality Clamping Force & 4 Measurement Methods                       */
/* -------------------------------------------------------------------------- */
export const ClampingForceBoard: React.FC<{
  noDamageFrame: number;
  torqueFrame: number;
  tensionFrame: number;
  elongFrame: number;
}> = ({ noDamageFrame, torqueFrame, tensionFrame, elongFrame }) => {
  const frame = useCurrentFrame();

  const methods = [
    {
      code: 'METHOD 01',
      title: 'Manual / Hydraulic Torque',
      desc: 'ควบคุมแรงบิดที่หัวนัท (ประแจทอร์ก / ไฮดรอลิกทอร์ก) สะดวกรวดเร็วสำหรับโบลต์ขนาดเล็ก-กลาง',
      active: frame >= torqueFrame,
      color: COLORS.orange,
    },
    {
      code: 'METHOD 02',
      title: 'Hydraulic Bolt Tensioning',
      desc: 'ดึงสตัดโบลต์ให้ยืดตัวตามแกนตรงด้วยกระบอกไฮดรอลิก ไร้แรงเสียดทานบิดเกลียว แม่นยำสูง',
      active: frame >= tensionFrame,
      color: COLORS.blue,
    },
    {
      code: 'METHOD 03',
      title: 'Bolt Elongation / Ultrasonic & DTI',
      desc: 'วัดระยะยืดตัวจริงของสตัดโบลต์ (ΔL) หรือใช้แหวน Direct Tension Indicator ยืนยัน Preload ตรง',
      active: frame >= elongFrame,
      color: COLORS.green,
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18, fontFamily: FONT_SANS }}>
      <div
        style={{
          background: COLORS.white,
          borderRadius: 18,
          border: `2.5px solid ${frame >= noDamageFrame ? COLORS.green : COLORS.blue}`,
          padding: '20px 24px',
          boxShadow: '0 14px 32px rgba(15,23,42,0.08)',
        }}
      >
        <div style={{ fontFamily: FONT_MONO, fontSize: 13, fontWeight: 800, color: COLORS.blue }}>
          CORE OBJECTIVE • QUALITY CLAMPING FORCE
        </div>
        <div style={{ fontSize: 23, fontWeight: 800, color: COLORS.navy, marginTop: 4, lineHeight: 1.45, paddingTop: 2, paddingBottom: 2 }}>
          แรงกดประทับระหว่างหน้าแปลนที่สมดุล (ชนะความดันภายใน • ไม่รั่ว • ปะเก็นไม่พัง)
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginTop: 12 }}>
          <div style={{ background: COLORS.greenSoft, border: `1.5px solid ${COLORS.green}`, borderRadius: 12, padding: '12px 16px' }}>
            <div style={{ fontSize: 16.5, fontWeight: 800, color: '#065F46' }}>✓ แรงกดเพียงพอ (Sealing Integrity)</div>
            <div style={{ fontSize: 14.5, color: COLORS.navy, marginTop: 3, lineHeight: 1.48 }}>
              เอาชนะแรงดันของไหลในท่อ (Internal Pressure) ป้องกันการรั่วซึมตลอดอายุเดินเครื่อง
            </div>
          </div>
          <div style={{ background: frame >= noDamageFrame ? COLORS.amberSoft : '#F8FAFC', border: `1.5px solid ${frame >= noDamageFrame ? COLORS.amber : COLORS.border}`, borderRadius: 12, padding: '12px 16px' }}>
            <div style={{ fontSize: 16.5, fontWeight: 800, color: '#92400E' }}>⚠ ไม่ขันเกินพิกัด (Over-Torque Protection)</div>
            <div style={{ fontSize: 14.5, color: COLORS.navy, marginTop: 3, lineHeight: 1.48 }}>
              ป้องกันปะเก็นแตกยุบตัว (Gasket Crushing) และป้องกันโบลต์ยืดถาวรเกิน 75% Yield
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {methods.map((m) => (
          <div
            key={m.code}
            style={{
              background: COLORS.white,
              borderRadius: 16,
              border: `2px solid ${m.active ? m.color : COLORS.border}`,
              borderLeft: `8px solid ${m.active ? m.color : '#CBD5E1'}`,
              padding: '14px 20px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 16,
            }}
          >
            <div>
              <div style={{ fontSize: 18.5, fontWeight: 800, color: COLORS.navy, lineHeight: 1.45, paddingTop: 1, paddingBottom: 1 }}>{m.title}</div>
              <div style={{ fontSize: 15, color: COLORS.slate, marginTop: 2, lineHeight: 1.48 }}>{m.desc}</div>
            </div>
            <span style={{ fontFamily: FONT_MONO, fontSize: 12, fontWeight: 800, color: m.active ? COLORS.white : COLORS.slate, background: m.active ? m.color : '#E2E8F0', padding: '5px 12px', borderRadius: 8, flexShrink: 0 }}>
              {m.code}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  S03: GCRP-10 4-Color Torque & Tool Selection Matrix                       */
/* -------------------------------------------------------------------------- */
export const Gcrp10ColorTableBoard: React.FC<{
  whiteFrame: number;
  yellowFrame: number;
  greenFrame: number;
  blueFrame: number;
}> = ({ whiteFrame, yellowFrame, greenFrame, blueFrame }) => {
  const frame = useCurrentFrame();

  const tiers = [
    {
      zone: 'WHITE ZONE',
      badgeBg: '#F8FAFC',
      badgeBorder: '#64748B',
      badgeText: '#0F172A',
      rowActiveBg: '#F8FAFC',
      activeBorder: '#475569',
      boltSize: 'Bolt < 1"',
      torque: '< 200 ft-lb',
      tool: 'ประแจธรรมดา (Spanner) หรือ ประแจทอร์ก (Manual Torque Wrench)',
      active: frame >= whiteFrame,
    },
    {
      zone: 'YELLOW ZONE',
      badgeBg: '#FEF3C7',
      badgeBorder: '#D97706',
      badgeText: '#92400E',
      rowActiveBg: '#FFFBEB',
      activeBorder: '#F59E0B',
      boltSize: 'Bolt < 1"',
      torque: '≥ 200 ft-lb',
      tool: 'ประแจทอร์ก (Torque Wrench) หรือ Hydraulic Bolt Torque',
      active: frame >= yellowFrame,
    },
    {
      zone: 'GREEN ZONE',
      badgeBg: '#D1FAE5',
      badgeBorder: '#059669',
      badgeText: '#065F46',
      rowActiveBg: '#ECFDF5',
      activeBorder: '#10B981',
      boltSize: '1" ≤ Bolt < 2"',
      torque: 'ตามตาราง GCRP-10',
      tool: 'Hydraulic Bolt Torque หรือ Hydraulic Bolt Tensioning',
      active: frame >= greenFrame,
    },
    {
      zone: 'BLUE ZONE',
      badgeBg: '#E0F2FE',
      badgeBorder: '#0284C7',
      badgeText: '#075985',
      rowActiveBg: '#F0F9FF',
      activeBorder: '#0284C7',
      boltSize: 'Bolt ≥ 2" (หรือ H₂ ≥ 1.5")',
      torque: 'High Preload / H₂ Service',
      tool: 'Hydraulic Bolt Tensioning (ใช้ได้กับทุกขนาด Flange Joint)',
      active: frame >= blueFrame,
    },
  ];

  return (
    <div
      style={{
        background: COLORS.white,
        borderRadius: 20,
        border: `2px solid ${COLORS.border}`,
        overflow: 'hidden',
        boxShadow: '0 16px 38px rgba(15,23,42,0.09)',
        fontFamily: FONT_SANS,
      }}
    >
      <div style={{ background: COLORS.navyDark, color: COLORS.white, padding: '16px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontFamily: FONT_MONO, fontSize: 12, fontWeight: 800, color: COLORS.blueBright }}>
            GC RECOMMENDED PRACTICE • GCRP-10 TORQUE &amp; TOOL SELECTION MATRIX
          </div>
          <div style={{ fontSize: 21, fontWeight: 800, paddingTop: 2, paddingBottom: 2 }}>
            ตาราง 4 แถบสีสำหรับเลือกวิธีขันโบลต์ตามขนาดและค่า Torque
          </div>
        </div>
        <span style={{ background: 'rgba(56,189,248,0.16)', border: '1.5px solid #38BDF8', color: '#38BDF8', padding: '6px 14px', borderRadius: 10, fontFamily: FONT_MONO, fontSize: 14, fontWeight: 800 }}>
          GCRP-10
        </span>
      </div>

      <div style={{ padding: '16px 22px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        {tiers.map((t) => (
          <div
            key={t.zone}
            style={{
              display: 'grid',
              gridTemplateColumns: '165px 215px 175px 1fr',
              alignItems: 'center',
              gap: 14,
              padding: '15px 18px',
              borderRadius: 14,
              background: t.active ? t.rowActiveBg : '#FFFFFF',
              border: `2.5px solid ${t.active ? t.activeBorder : COLORS.bgGrid}`,
            }}
          >
            <span
              style={{
                background: t.badgeBg,
                border: `2px solid ${t.badgeBorder}`,
                color: t.badgeText,
                padding: '6px 12px',
                borderRadius: 10,
                fontFamily: FONT_MONO,
                fontSize: 13.5,
                fontWeight: 800,
                textAlign: 'center',
              }}
            >
              ● {t.zone}
            </span>
            <span style={{ fontFamily: FONT_MONO, fontSize: 15.5, fontWeight: 800, color: COLORS.navy }}>{t.boltSize}</span>
            <span style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 700, color: COLORS.orange }}>{t.torque}</span>
            <span style={{ fontSize: 16, fontWeight: 700, color: COLORS.navy, lineHeight: 1.48, paddingTop: 2, paddingBottom: 2 }}>{t.tool}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  S04: 2D Interactive 8-Bolt Star Pattern SVG Diagram                       */
/* -------------------------------------------------------------------------- */
export const StarPatternDiagramBoard: React.FC<{
  activeStarCount: number;
  evenCrush: boolean;
}> = ({ activeStarCount, evenCrush }) => {
  // SVG center (230, 215), radius 142; 0 deg = Top
  const starAngles = [0, 180, 90, 270, 45, 225, 135, 315];
  const pts = starAngles.map((deg) => {
    const rad = ((deg - 90) * Math.PI) / 180;
    return {
      x: 230 + Math.cos(rad) * 142,
      y: 215 + Math.sin(rad) * 142,
    };
  });

  return (
    <div
      style={{
        background: COLORS.white,
        borderRadius: 20,
        border: `2px solid ${COLORS.border}`,
        padding: '22px 26px',
        display: 'grid',
        gridTemplateColumns: '460px 1fr',
        gap: 24,
        alignItems: 'center',
        boxShadow: '0 16px 38px rgba(15,23,42,0.08)',
        fontFamily: FONT_SANS,
      }}
    >
      {/* Left Polar Star SVG */}
      <svg width="460" height="430" viewBox="0 0 460 430">
        <circle cx="230" cy="215" r="178" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="3" />
        <circle cx="230" cy="215" r="142" fill="none" stroke="#94A3B8" strokeWidth="2" strokeDasharray="6 6" />

        {/* Cross-Tightening Sequence Lines 1->2->3->4->5->6->7->8 */}
        {pts.map((p, idx) => {
          if (idx === 0 || idx >= activeStarCount) return null;
          const prev = pts[idx - 1];
          return (
            <line
              key={`line-${idx}`}
              x1={prev.x}
              y1={prev.y}
              x2={p.x}
              y2={p.y}
              stroke="#F97316"
              strokeWidth="4"
              strokeDasharray={idx === activeStarCount - 1 ? 'none' : '7 5'}
              opacity={idx === activeStarCount - 1 ? 1 : 0.65}
            />
          );
        })}

        {/* Center Bore Pill painted ABOVE cross lines for crisp legibility */}
        <circle cx="230" cy="215" r="56" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3" />
        <text x="230" y="211" textAnchor="middle" fill="#0B132B" fontSize="14" fontWeight="800" fontFamily="monospace">
          ASME PCC-1
        </text>
        <text x="230" y="230" textAnchor="middle" fill="#0284C7" fontSize="12.5" fontWeight="800" fontFamily="monospace">
          STAR PATTERN
        </text>

        {/* 8 Numbered Bolt Nodes */}
        {pts.map((p, idx) => {
          const num = idx + 1;
          const isLatest = idx === activeStarCount - 1;
          const isDone = idx < activeStarCount;
          return (
            <g key={num} transform={`translate(${p.x}, ${p.y})`}>
              <circle
                r={isLatest ? 26 : 22}
                fill={isLatest ? '#F97316' : isDone ? '#10B981' : '#334155'}
                stroke="#FFFFFF"
                strokeWidth="3.5"
              />
              <text x="0" y="6" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="800" fontFamily="monospace">
                {num}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Right Explanation */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ fontFamily: FONT_MONO, fontSize: 13, fontWeight: 800, color: COLORS.orange }}>
          CROSS-PATTERN TIGHTENING SEQUENCE (8-BOLT)
        </div>
        <div style={{ fontSize: 25, fontWeight: 800, color: COLORS.navy, lineHeight: 1.4, paddingTop: 2, paddingBottom: 2 }}>
          ขันสลับฝั่งตรงข้าม 180° และทแยงมุมตามลำดับ 1 ถึง 8
        </div>

        <div style={{ background: '#0B132B', color: '#38BDF8', padding: '14px 18px', borderRadius: 14, fontFamily: FONT_MONO, fontSize: 22, fontWeight: 800, textAlign: 'center', letterSpacing: 2 }}>
          1 → 2 → 3 → 4 → 5 → 6 → 7 → 8
        </div>

        <div
          style={{
            background: evenCrush ? COLORS.greenSoft : '#F8FAFC',
            border: `2px solid ${evenCrush ? COLORS.green : COLORS.border}`,
            borderRadius: 16,
            padding: '16px 20px',
          }}
        >
          <div style={{ fontSize: 18, fontWeight: 800, color: '#065F46', lineHeight: 1.45, paddingTop: 2, paddingBottom: 2 }}>
            ✓ ทำไมต้องขันแบบ Star Pattern?
          </div>
          <p style={{ fontSize: 16, color: COLORS.navy, marginTop: 6, lineHeight: 1.55 }}>
            ช่วยให้หน้าแปลนทั้งสองฝั่งบีบอัดปะเก็น (Gasket Seating) ลงพร้อมกันอย่างขนานและสม่ำเสมอ ป้องกันหน้าแปลนกระดกเอียงหรือปะเก็นปลิ้นเสียหาย
          </p>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  S05: 4-Round Tightening & Bolt Relaxation Balancing Chart                 */
/* -------------------------------------------------------------------------- */
export const FourRoundsChartBoard: React.FC<{
  r1Frame: number;
  r2Frame: number;
  r3Frame: number;
  r4Frame: number;
  relaxFrame: number;
}> = ({ r1Frame, r2Frame, r3Frame, r4Frame, relaxFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const rounds = [
    { r: 'ROUND 1', pct: '30%', mode: 'Star Pattern (ขันไขว้)', active: frame >= r1Frame, color: COLORS.blue },
    { r: 'ROUND 2', pct: '60%', mode: 'Star Pattern (ขันไขว้)', active: frame >= r2Frame, color: '#0EA5E9' },
    { r: 'ROUND 3', pct: '100%', mode: 'Star Pattern (ขันไขว้)', active: frame >= r3Frame, color: COLORS.orange },
    { r: 'ROUND 4', pct: 'FINAL 100%', mode: 'Rotational Pass (วนตามเข็มจนหยุดหมุน)', active: frame >= r4Frame, color: COLORS.green },
  ];

  const isBalanced = spring({ frame: frame - r4Frame, fps, config: { damping: 14 } });
  // Simulated 8 bolt loads after Round 3 (first bolts relaxed down to ~72-86%) vs Round 4 (all balanced at 100%)
  const r3Loads = [74, 78, 82, 85, 89, 92, 96, 100];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, fontFamily: FONT_SANS }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
        {rounds.map((rd) => (
          <div
            key={rd.r}
            style={{
              background: rd.active ? COLORS.white : '#F8FAFC',
              borderRadius: 16,
              border: `2.5px solid ${rd.active ? rd.color : COLORS.border}`,
              padding: '14px 16px',
              boxShadow: rd.active ? '0 10px 24px rgba(15,23,42,0.08)' : 'none',
            }}
          >
            <div style={{ fontFamily: FONT_MONO, fontSize: 12, fontWeight: 800, color: rd.color }}>{rd.r}</div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 26, fontWeight: 800, color: COLORS.navy, marginTop: 4 }}>{rd.pct}</div>
            <div style={{ fontSize: 13.5, fontWeight: 700, color: COLORS.slate, marginTop: 4, lineHeight: 1.4, paddingTop: 2, paddingBottom: 2 }}>
              {rd.mode}
            </div>
          </div>
        ))}
      </div>

      {/* Bolt Load Balancing Bar Chart across Bolts #1..#8 */}
      <div style={{ background: COLORS.white, borderRadius: 18, border: `2px solid ${COLORS.border}`, padding: '18px 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 12.5, fontWeight: 800, color: COLORS.blue }}>
              ELASTIC INTERACTION (BOLT RELAXATION) VS. ROUND 4 LOAD BALANCING
            </div>
            <div style={{ fontSize: 19, fontWeight: 800, color: COLORS.navy, lineHeight: 1.45, paddingTop: 2, paddingBottom: 2 }}>
              {frame >= relaxFrame
                ? 'รอบที่ 4 ขันวนตามเข็มนาฬิกาซ้ำ 100% เพื่อดึงโบลต์ที่คลายตัวให้กลับมาตึงเท่ากันทุกตัว!'
                : 'เปรียบเทียบแรงดึงโบลต์แต่ละตัว (#1–#8) ในแต่ละรอบการขัน'}
            </div>
          </div>
          <span style={{ background: frame >= r4Frame ? COLORS.greenSoft : COLORS.amberSoft, border: `1.5px solid ${frame >= r4Frame ? COLORS.green : COLORS.amber}`, color: frame >= r4Frame ? '#065F46' : '#92400E', padding: '5px 12px', borderRadius: 8, fontFamily: FONT_MONO, fontSize: 13, fontWeight: 800 }}>
            {frame >= r4Frame ? '100% BALANCED LOAD ✓' : 'TARGET = 100% TORQUE'}
          </span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: 14, height: 175, alignItems: 'end', paddingTop: 14, borderBottom: `2px solid ${COLORS.navy}` }}>
          {r3Loads.map((r3Val, idx) => {
            const basePct = frame >= r3Frame ? r3Val : frame >= r2Frame ? 60 : frame >= r1Frame ? 30 : 10;
            const finalPct = basePct + (100 - basePct) * isBalanced;
            const barCol = frame >= r4Frame ? COLORS.green : frame >= r3Frame && r3Val < 90 ? COLORS.orange : COLORS.blue;
            return (
              <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end' }}>
                <span style={{ fontFamily: FONT_MONO, fontSize: 12.5, fontWeight: 800, color: COLORS.navy, marginBottom: 4 }}>
                  {Math.round(finalPct)}%
                </span>
                <div style={{ width: '72%', height: `${finalPct * 1.35}px`, background: barCol, borderRadius: '8px 8px 0 0' }} />
              </div>
            );
          })}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: 14, marginTop: 6, textAlign: 'center', fontFamily: FONT_MONO, fontSize: 13, fontWeight: 800, color: COLORS.slate }}>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <span key={n}>BOLT #{n}</span>
          ))}
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  S06: 4 Pre-Torque Field Good Practice Steps                               */
/* -------------------------------------------------------------------------- */
export const FieldPreTorqueBoard: React.FC<{
  s1Frame: number;
  s2Frame: number;
  s3Frame: number;
  s4Frame: number;
}> = ({ s1Frame, s2Frame, s3Frame, s4Frame }) => {
  const frame = useCurrentFrame();
  const steps = [
    {
      no: '01',
      title: 'ตรวจสอบ Flange Alignment ให้ผ่านเกณฑ์มาตรฐาน',
      desc: 'เช็ก Centerline (≤1.5 mm), Parallelism (≤0.8 mm), Two-Hole (≤3 mm) และ Gap ก่อนประกอบ',
      active: frame >= s1Frame,
      color: COLORS.blue,
    },
    {
      no: '02',
      title: 'ใส่ปะเก็นใหม่ (New Gasket) ให้ตรงตามสเปก',
      desc: 'ตรวจ Material, Size และ Class Rating ให้ตรงแบบ ISO ห้ามใช้ปะเก็นเก่าหรือใส่ซ้อนเด็ดขาด',
      active: frame >= s2Frame,
      color: '#0EA5E9',
    },
    {
      no: '03',
      title: 'ทาสารหล่อลื่น Anti-Seize & มาร์กเลขลำดับขัน 1–8',
      desc: 'หล่อลื่นเกลียวและหน้าสัมผัสหัวนัท พร้อมเขียนตัวเลขลำดับ Star Pattern บนขอบหน้าแปลนให้ชัดเจน',
      active: frame >= s3Frame,
      color: COLORS.orange,
    },
    {
      no: '04',
      title: 'ขันตึงมือ (Hand Tighten ≤ 20% Target Torque)',
      desc: 'ประกอบสตัดโบลต์และนัทให้ครบทุกตัว ขันประคองด้วยมือจนตึงสม่ำเสมอและเช็กเกลียวโผล่เท่ากันสองฝั่ง',
      active: frame >= s4Frame,
      color: COLORS.green,
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14, fontFamily: FONT_SANS }}>
      {steps.map((st) => (
        <div
          key={st.no}
          style={{
            background: COLORS.white,
            borderRadius: 18,
            border: `2.5px solid ${st.active ? st.color : COLORS.border}`,
            padding: '15px 22px',
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            boxShadow: st.active ? '0 10px 26px rgba(15,23,42,0.08)' : 'none',
          }}
        >
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 14,
              background: st.active ? st.color : '#E2E8F0',
              color: st.active ? COLORS.white : COLORS.slate,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: FONT_MONO,
              fontSize: 20,
              fontWeight: 800,
              flexShrink: 0,
            }}
          >
            {st.no}
          </div>
          <div>
            <div style={{ fontSize: 19, fontWeight: 800, color: COLORS.navy, lineHeight: 1.45, paddingTop: 2, paddingBottom: 2 }}>{st.title}</div>
            <div style={{ fontSize: 15, color: COLORS.slate, marginTop: 3, lineHeight: 1.48 }}>{st.desc}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  S07: 4-Point (<12") vs 8-Point (>=14") Flange Gap Check Board             */
/* -------------------------------------------------------------------------- */
export const FlangeGapPointsBoard: React.FC<{
  fourFrame: number;
  eightFrame: number;
}> = ({ fourFrame, eightFrame }) => {
  const frame = useCurrentFrame();
  const active4 = frame >= fourFrame;
  const active8 = frame >= eightFrame;

  const renderDial = (angles: number[], color: string) => (
    <svg width="210" height="210" viewBox="0 0 210 210">
      <circle cx="105" cy="105" r="78" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="3" />
      <circle cx="105" cy="105" r="46" fill="#E2E8F0" stroke="#64748B" strokeWidth="2" />
      {angles.map((deg) => {
        const rad = ((deg - 90) * Math.PI) / 180;
        const x = 105 + Math.cos(rad) * 78;
        const y = 105 + Math.sin(rad) * 78;
        return <circle key={deg} cx={x} cy={y} r="10" fill={color} stroke="#FFFFFF" strokeWidth="3" />;
      })}
      <text x="105" y="110" textAnchor="middle" fill="#0F172A" fontSize="18" fontWeight="800" fontFamily="monospace">
        {angles.length} PTS
      </text>
    </svg>
  );

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, fontFamily: FONT_SANS }}>
      {/* < 12" -> 4 Points */}
      <div
        style={{
          background: COLORS.white,
          borderRadius: 20,
          border: `3px solid ${active4 && !active8 ? COLORS.blue : active4 ? '#38BDF8' : COLORS.border}`,
          padding: '22px 24px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        <span style={{ background: COLORS.blueSoft, color: COLORS.blue, padding: '5px 14px', borderRadius: 999, fontFamily: FONT_MONO, fontSize: 14, fontWeight: 800 }}>
          PIPE SIZE: NPS &lt; 12&quot;
        </span>
        <div style={{ fontSize: 22, fontWeight: 800, color: COLORS.navy, marginTop: 10, lineHeight: 1.45, paddingTop: 2, paddingBottom: 2 }}>
          หน้าแปลนน้อยกว่า 12 นิ้ว
        </div>
        <div style={{ margin: '12px 0' }}>{renderDial([0, 90, 180, 270], COLORS.blue)}</div>
        <div style={{ fontSize: 18, fontWeight: 800, color: COLORS.blue }}>วัด Flange Gap 4 มุม (ห่าง 90°)</div>
        <div style={{ fontSize: 14.5, color: COLORS.slate, marginTop: 6, lineHeight: 1.48 }}>
          ตรวจวัดที่ตำแหน่ง 0°, 90°, 180° และ 270° หลัง Hand Tighten และหลังจบทุกรอบการขัน
        </div>
      </div>

      {/* >= 14" -> 8 Points */}
      <div
        style={{
          background: COLORS.white,
          borderRadius: 20,
          border: `3px solid ${active8 ? COLORS.orange : COLORS.border}`,
          padding: '22px 24px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        <span style={{ background: COLORS.orangeSoft, color: '#C2410C', padding: '5px 14px', borderRadius: 999, fontFamily: FONT_MONO, fontSize: 14, fontWeight: 800 }}>
          LARGE FLANGE: NPS ≥ 14&quot;
        </span>
        <div style={{ fontSize: 22, fontWeight: 800, color: COLORS.navy, marginTop: 10, lineHeight: 1.45, paddingTop: 2, paddingBottom: 2 }}>
          หน้าแปลนตั้งแต่ 14 นิ้วขึ้นไป
        </div>
        <div style={{ margin: '12px 0' }}>{renderDial([0, 45, 90, 135, 180, 225, 270, 315], COLORS.orange)}</div>
        <div style={{ fontSize: 18, fontWeight: 800, color: '#C2410C' }}>วัดละเอียด 8 มุม (ห่าง 45°)</div>
        <div style={{ fontSize: 14.5, color: COLORS.slate, marginTop: 6, lineHeight: 1.48 }}>
          ควบคุมความขนานรอบวงหน้าแปลนขนาดใหญ่ ป้องกันแรงบีบอัดปะเก็นเบี้ยวในทุกรอบที่เพิ่ม Torque
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  S08: 3 Essential Documents & 3-Tier Sign-Off Workflow                     */
/* -------------------------------------------------------------------------- */
export const DocsAndWorkflowBoard: React.FC<{
  doc1Frame: number;
  doc2Frame: number;
  doc3Frame: number;
  tier1Frame: number;
  tier2Frame: number;
  tier3Frame: number;
}> = ({ doc1Frame, doc2Frame, doc3Frame, tier1Frame, tier2Frame, tier3Frame }) => {
  const frame = useCurrentFrame();

  const docs = [
    { no: '01', title: 'Isolation Blind List', desc: 'ตรวจเช็กจำนวนและตำแหน่งจุดต่อหน้าแปลนทั้งหมด', active: frame >= doc1Frame, color: COLORS.blue },
    { no: '02', title: 'Torque Table (GCRP-10)', desc: 'อ้างอิงวิธีขัน เครื่องมือ และค่า Target Torque ที่ถูกต้อง', active: frame >= doc2Frame, color: COLORS.orange },
    { no: '03', title: 'Flange Assembly Check Sheet', desc: 'บันทึกค่าขันจริงและลงนามตรวจรับตาม ASME PCC-1', active: frame >= doc3Frame, color: COLORS.green },
  ];

  const tiers = [
    { role: '1. Contractor Assembly', sub: 'ประกอบ • หล่อลื่น • ขัน 4 รอบ', active: frame >= tier1Frame, col: COLORS.blue },
    { role: '2. Contractor QA/QC', sub: 'First Inspection ตรวจซ้ำจุดต่อ', active: frame >= tier2Frame, col: COLORS.orange },
    { role: '3. Joint Checker', sub: 'Final Verification & Sign-off', active: frame >= tier3Frame, col: COLORS.green },
    { role: '4. Plant Operation', sub: 'รับมอบเดินระบบปลอดภัย (Zero Leak)', active: frame >= tier3Frame + 45, col: COLORS.navyDark },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18, fontFamily: FONT_SANS }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
        {docs.map((d) => (
          <div key={d.no} style={{ background: COLORS.white, borderRadius: 18, border: `2.5px solid ${d.active ? d.color : COLORS.border}`, padding: '18px 20px' }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 13, fontWeight: 800, color: d.color }}>DOCUMENT {d.no}</div>
            <div style={{ fontSize: 19, fontWeight: 800, color: COLORS.navy, marginTop: 6, lineHeight: 1.4, paddingTop: 2, paddingBottom: 2 }}>{d.title}</div>
            <div style={{ fontSize: 14.5, color: COLORS.slate, marginTop: 6, lineHeight: 1.48 }}>{d.desc}</div>
          </div>
        ))}
      </div>

      <div style={{ background: COLORS.white, borderRadius: 20, border: `2px solid ${COLORS.border}`, padding: '20px 24px' }}>
        <div style={{ fontFamily: FONT_MONO, fontSize: 13, fontWeight: 800, color: COLORS.blue }}>
          3-TIER FLANGE ASSURANCE &amp; HANDOVER WORKFLOW
        </div>
        <div style={{ fontSize: 20, fontWeight: 800, color: COLORS.navy, marginTop: 4, lineHeight: 1.45, paddingTop: 2, paddingBottom: 2 }}>
          ลำดับการตรวจสอบและส่งมอบงานหน้าแปลนก่อนเดินระบบ
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginTop: 14 }}>
          {tiers.map((tr) => (
            <div
              key={tr.role}
              style={{
                background: tr.active ? tr.col : '#F1F5F9',
                color: tr.active ? COLORS.white : COLORS.slate,
                borderRadius: 14,
                padding: '16px 16px',
              }}
            >
              <div style={{ fontSize: 16.5, fontWeight: 800, lineHeight: 1.4 }}>{tr.role}</div>
              <div style={{ fontSize: 13.5, opacity: 0.92, marginTop: 6, lineHeight: 1.45 }}>{tr.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  S09: Joint Checker Item 6 Final Trick Points & Zero Leak Sign-Off         */
/* -------------------------------------------------------------------------- */
export const Part4JointCheckerFinalBoard: React.FC<{
  t1Frame: number;
  t2Frame: number;
  t3Frame: number;
  t4Frame: number;
  passedFrame: number;
}> = ({ t1Frame, t2Frame, t3Frame, t4Frame, passedFrame }) => {
  const frame = useCurrentFrame();
  const passed = frame >= passedFrame;

  const tricks = [
    {
      no: '6.1',
      title: 'Verify Tightening Method & Torque Value vs. GCRP-10 Table',
      desc: 'ตรวจบันทึกวิธีขันและค่าทอร์กใน Check Sheet ให้ตรงกับ Torque Table และ Isolation Blind List',
      done: frame >= t1Frame,
    },
    {
      no: '6.2',
      title: 'Brass Hammer Testing on Heavy Hex Nuts',
      desc: 'ใช้ค้อนทองเหลืองเคาะเช็กเสียงความแน่นสม่ำเสมอที่หัว Heavy Hex Nut ทุกตัวรอบหน้าแปลน',
      done: frame >= t2Frame,
    },
    {
      no: '6.3',
      title: 'Flashlight & Folding Mirror Gasket Inspection',
      desc: 'ส่องไฟฉายและกระจกพับผ่านช่อง Flange Gap ยืนยันปะเก็นอยู่ในตำแหน่งสมบูรณ์ ไม่ชนโบลต์เสียหาย',
      done: frame >= t3Frame,
    },
    {
      no: '6.4',
      title: 'Spot-Check Bolt Engagement (≥ 1 Full Thread) & Sign-off',
      desc: 'สุ่มตรวจเกลียวโผล่พ้นนัทอย่างน้อย 1 เกลียวเต็ม แล้วลงนามอนุมัติส่งมอบเข้าสู่การเดินระบบ',
      done: frame >= t4Frame,
    },
  ];

  return (
    <div
      style={{
        background: COLORS.white,
        borderRadius: 20,
        border: `3px solid ${passed ? COLORS.green : COLORS.navy}`,
        overflow: 'hidden',
        boxShadow: '0 18px 42px rgba(15,23,42,0.12)',
        fontFamily: FONT_SANS,
      }}
    >
      <div style={{ background: COLORS.navyDark, color: COLORS.white, padding: '16px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontFamily: FONT_MONO, fontSize: 12, fontWeight: 800, color: COLORS.blueBright }}>
            FLANGE ASSEMBLY FINAL INSPECTION SHEET • ITEM 6 FINAL SIGN-OFF
          </div>
          <div style={{ fontSize: 21, fontWeight: 800, paddingTop: 2, paddingBottom: 2 }}>
            4 จุดสังเกตสำคัญของ Joint Checker ก่อนส่งมอบเดินระบบ (Zero Leak)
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
          {passed ? '✓ SIGNED OFF • ZERO LEAK READY' : '● FINAL INSPECTION'}
        </div>
      </div>

      <div style={{ padding: '16px 22px', display: 'flex', flexDirection: 'column', gap: 11 }}>
        {tricks.map((tr) => (
          <div
            key={tr.no}
            style={{
              background: tr.done ? COLORS.greenSoft : '#F8FAFC',
              border: `2px solid ${tr.done ? COLORS.green : COLORS.border}`,
              borderRadius: 14,
              padding: '12px 18px',
              display: 'flex',
              alignItems: 'center',
              gap: 14,
            }}
          >
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 10,
                background: tr.done ? COLORS.green : '#CBD5E1',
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
              {tr.done ? '✓' : tr.no}
            </div>
            <div>
              <div style={{ fontSize: 16.5, fontWeight: 800, color: COLORS.navy, lineHeight: 1.4 }}>{tr.title}</div>
              <div style={{ fontSize: 14.5, color: COLORS.slate, marginTop: 2, lineHeight: 1.45 }}>{tr.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
