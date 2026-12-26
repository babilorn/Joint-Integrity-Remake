import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONT_MONO, FONT_SANS } from '../theme';

/* -------------------------------------------------------------------------- */
/*  S02: ASTM A193 & A194 Material Grade Matrix + Yield Strength Bar          */
/* -------------------------------------------------------------------------- */
export const AstmCodesBoard: React.FC<{
  b7Frame: number;
  b7mFrame: number;
  b8Frame: number;
  strengthFrame: number;
  highTempFrame: number;
}> = ({ b7Frame, b7mFrame, b8Frame, strengthFrame, highTempFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const rows = [
    {
      bolt: 'B7',
      nut: '2H',
      mat: 'Carbon / Alloy Steel (AISI 4140/4142)',
      service: 'งานท่อกระบวนการผลิตทั่วไป (-80 ถึง 600 °C)',
      active: frame >= b7Frame,
      accent: COLORS.blue,
    },
    {
      bolt: 'B7M',
      nut: '2HM',
      mat: 'Controlled-Hardness Alloy Steel ("M")',
      service: 'Sour Service (H₂S) ป้องกันการแตกร้าวจากไฮโดรเจน',
      active: frame >= b7mFrame,
      accent: COLORS.orange,
    },
    {
      bolt: 'B8 / B8M',
      nut: '8 / 8M',
      mat: 'Stainless Steel AISI 304 (B8) / AISI 316 (B8M)',
      service: 'งานทนการกัดกร่อน & อุณหภูมิเย็นจัด/สูง (Class 1 & 2)',
      active: frame >= b8Frame,
      accent: '#0EA5E9',
    },
    {
      bolt: 'B8 Cl.2 / B16',
      nut: '8 / 4 / 7',
      mat: 'Strain-Hardened SS / Cr-Mo-V Alloy Steel',
      service: 'High-Temperature Service (อ้างอิงตาม Plant Piping Spec)',
      active: frame >= highTempFrame,
      accent: COLORS.amber,
    },
  ];

  const showStrength = spring({ frame: frame - strengthFrame, fps, config: { damping: 16 } });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18, fontFamily: FONT_SANS }}>
      <div
        style={{
          background: COLORS.white,
          borderRadius: 18,
          border: `2px solid ${COLORS.border}`,
          overflow: 'hidden',
          boxShadow: '0 14px 32px rgba(15, 23, 42, 0.08)',
        }}
      >
        <div
          style={{
            background: COLORS.navyDark,
            color: COLORS.white,
            padding: '13px 22px',
            display: 'grid',
            gridTemplateColumns: '190px 125px 1.1fr 1.15fr',
            gap: 12,
            fontFamily: FONT_MONO,
            fontSize: 13,
            fontWeight: 800,
          }}
        >
          <span>ASTM A193 (BOLT)</span>
          <span>ASTM A194 (NUT)</span>
          <span>MATERIAL SPEC</span>
          <span>SERVICE APPLICATION</span>
        </div>

        {rows.map((r) => (
          <div
            key={r.bolt}
            style={{
              padding: '14px 22px',
              display: 'grid',
              gridTemplateColumns: '190px 125px 1.1fr 1.15fr',
              gap: 12,
              alignItems: 'center',
              borderBottom: `1px solid ${COLORS.bgGrid}`,
              background: r.active ? 'rgba(249, 115, 22, 0.07)' : COLORS.white,
              borderLeft: `6px solid ${r.active ? r.accent : 'transparent'}`,
            }}
          >
            <span style={{ fontFamily: FONT_MONO, fontSize: 19, fontWeight: 800, color: r.accent }}>{r.bolt}</span>
            <span style={{ fontFamily: FONT_MONO, fontSize: 18, fontWeight: 800, color: COLORS.navy }}>{r.nut}</span>
            <span style={{ fontSize: 15, fontWeight: 700, color: COLORS.navy, lineHeight: 1.48, paddingTop: 3, paddingBottom: 3 }}>{r.mat}</span>
            <span style={{ fontSize: 15, color: COLORS.slate, lineHeight: 1.48, paddingTop: 3, paddingBottom: 3 }}>{r.service}</span>
          </div>
        ))}
      </div>

      {/* Mechanical Strength Comparison Card */}
      <div
        style={{
          background: COLORS.white,
          borderRadius: 18,
          border: `2px solid ${COLORS.blue}`,
          padding: '16px 22px',
          opacity: showStrength,
          transform: `translateY(${(1 - showStrength) * 18}px)`,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <span style={{ fontSize: 17, fontWeight: 800, color: COLORS.navy, paddingTop: 2, paddingBottom: 2 }}>
            เปรียบเทียบความแข็งแรง (Yield Strength Comparison): <span style={{ color: COLORS.orange }}>B7 แข็งแรงกว่า B8/B8M</span>
          </span>
          <span style={{ fontFamily: FONT_MONO, fontSize: 12, fontWeight: 800, color: COLORS.blue, background: COLORS.blueSoft, padding: '4px 10px', borderRadius: 8 }}>
            MECHANICAL PROPERTY
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '180px 1fr 110px', alignItems: 'center', gap: 14 }}>
            <span style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 800, color: COLORS.navy }}>ASTM A193 B7</span>
            <div style={{ height: 18, background: '#E2E8F0', borderRadius: 999, overflow: 'hidden' }}>
              <div style={{ width: `${88 * showStrength}%`, height: '100%', background: COLORS.orange, borderRadius: 999 }} />
            </div>
            <span style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 800, color: COLORS.orange }}>105 ksi</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '180px 1fr 110px', alignItems: 'center', gap: 14 }}>
            <span style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 700, color: COLORS.slate }}>ASTM A193 B8 Cl.1</span>
            <div style={{ height: 18, background: '#E2E8F0', borderRadius: 999, overflow: 'hidden' }}>
              <div style={{ width: `${28 * showStrength}%`, height: '100%', background: COLORS.blue, borderRadius: 999 }} />
            </div>
            <span style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 700, color: COLORS.blue }}>30 ksi</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  S03: Hex Nut Orientation & Heavy Hex Nut Rule Board                       */
/* -------------------------------------------------------------------------- */
export const NutOrientationBoard: React.FC<{
  markupFrame: number;
  flatFrame: number;
  heavyFrame: number;
  noLightFrame: number;
}> = ({ markupFrame, flatFrame, heavyFrame, noLightFrame }) => {
  const frame = useCurrentFrame();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18, fontFamily: FONT_SANS }}>
      {/* Rule 1: Orientation */}
      <div
        style={{
          background: COLORS.white,
          borderRadius: 18,
          border: `2.5px solid ${frame >= flatFrame ? COLORS.green : COLORS.orange}`,
          padding: '20px 24px',
          boxShadow: '0 12px 30px rgba(15,23,42,0.07)',
        }}
      >
        <div style={{ fontFamily: FONT_MONO, fontSize: 13, fontWeight: 800, color: COLORS.orange }}>
          RULE 01 • HEX NUT ORIENTATION & BEARING SURFACE
        </div>
        <div style={{ fontSize: 22, fontWeight: 800, color: COLORS.navy, marginTop: 6, lineHeight: 1.45, paddingTop: 3, paddingBottom: 3 }}>
          ทิศทางการหันหัวนัทขณะประกอบเข้ากับสตัดโบลต์
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginTop: 14 }}>
          <div
            style={{
              background: frame >= markupFrame ? COLORS.orangeSoft : '#F8FAFC',
              border: `2px solid ${frame >= markupFrame ? COLORS.orange : COLORS.border}`,
              borderRadius: 14,
              padding: '14px 18px',
            }}
          >
            <div style={{ fontFamily: FONT_MONO, fontSize: 14, fontWeight: 800, color: '#C2410C' }}>OUTER SIDE (ด้านนอก)</div>
            <div style={{ fontSize: 17, fontWeight: 800, color: COLORS.navy, marginTop: 4, lineHeight: 1.48, paddingTop: 3, paddingBottom: 3 }}>
              หันด้านตอกรหัส Stamping ออกด้านนอก
            </div>
            <div style={{ fontSize: 14, color: COLORS.slate, lineHeight: 1.48 }}>
              อยู่ฝั่งเดียวกับปลายสตัดที่ตอกรหัส เพื่อให้ Joint Checker ตรวจย้อนกลับได้ทันที
            </div>
          </div>

          <div
            style={{
              background: frame >= flatFrame ? COLORS.greenSoft : '#F8FAFC',
              border: `2px solid ${frame >= flatFrame ? COLORS.green : COLORS.border}`,
              borderRadius: 14,
              padding: '14px 18px',
            }}
          >
            <div style={{ fontFamily: FONT_MONO, fontSize: 14, fontWeight: 800, color: '#047857' }}>INNER SIDE (ชิดหน้าแปลน)</div>
            <div style={{ fontSize: 17, fontWeight: 800, color: COLORS.navy, marginTop: 4, lineHeight: 1.48, paddingTop: 3, paddingBottom: 3 }}>
              หันด้านเรียบ Flat Surface (Plain Area) เข้าด้านใน
            </div>
            <div style={{ fontSize: 14, color: COLORS.slate, lineHeight: 1.48 }}>
              ทำหน้าที่เป็น <strong>Bearing Surface</strong> กระจายแรงกดอัด (Clamping Force) สม่ำเสมอ
            </div>
          </div>
        </div>
      </div>

      {/* Rule 2: Heavy Hex Nut vs Light Nut */}
      <div
        style={{
          background: COLORS.white,
          borderRadius: 18,
          border: `2.5px solid ${frame >= heavyFrame ? COLORS.navy : COLORS.border}`,
          padding: '20px 24px',
        }}
      >
        <div style={{ fontFamily: FONT_MONO, fontSize: 13, fontWeight: 800, color: COLORS.blue }}>
          RULE 02 • NUT GEOMETRY SPECIFICATION (ASME B18.2.2)
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginTop: 12 }}>
          <div style={{ background: COLORS.greenSoft, border: `2px solid ${COLORS.green}`, borderRadius: 14, padding: '14px 18px' }}>
            <div style={{ fontSize: 19, fontWeight: 800, color: '#065F46', lineHeight: 1.45, paddingTop: 2, paddingBottom: 2 }}>
              ✓ ใช้ Heavy Hex Nut เสมอ
            </div>
            <div style={{ fontSize: 15, color: COLORS.navy, marginTop: 4, lineHeight: 1.48 }}>
              ความหนานัท ≈ เส้นผ่านศูนย์กลางโบลต์ (<span style={{ fontFamily: FONT_MONO, fontWeight: 700 }}>H ≈ 1.0 × D</span>) รับแรงดึงได้เต็มพิกัด
            </div>
          </div>

          <div
            style={{
              background: frame >= noLightFrame ? COLORS.redSoft : '#F8FAFC',
              border: `2px solid ${frame >= noLightFrame ? COLORS.red : COLORS.border}`,
              borderRadius: 14,
              padding: '14px 18px',
            }}
          >
            <div style={{ fontSize: 19, fontWeight: 800, color: '#991B1B', lineHeight: 1.45, paddingTop: 2, paddingBottom: 2 }}>
              ✕ ห้ามใช้ Light Nut เด็ดขาด
            </div>
            <div style={{ fontSize: 15, color: '#7F1D1D', marginTop: 4, lineHeight: 1.48 }}>
              เนื้อนัทบางเกินไป เสี่ยงเกลียวรูด (Thread Stripping) เมื่อขันอัดตามค่า Torque
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  S04: Hooke's Law Force vs Extension SVG Graph + <= 75% Yield Limit        */
/* -------------------------------------------------------------------------- */
export const HookesLawChartBoard: React.FC<{
  elasticFrame: number;
  plasticFrame: number;
  fractureFrame: number;
  yield75Frame: number;
}> = ({ elasticFrame, plasticFrame, fractureFrame, yield75Frame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pElastic = interpolate(frame, [elasticFrame, plasticFrame], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const pPlastic = interpolate(frame, [plasticFrame, fractureFrame], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const showFracture = frame >= fractureFrame;
  const show75 = spring({ frame: frame - yield75Frame, fps, config: { damping: 14 } });

  return (
    <div
      style={{
        background: COLORS.white,
        borderRadius: 20,
        border: `2px solid ${COLORS.border}`,
        padding: '22px 28px',
        boxShadow: '0 16px 38px rgba(15,23,42,0.08)',
        fontFamily: FONT_SANS,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <div>
          <div style={{ fontFamily: FONT_MONO, fontSize: 13, fontWeight: 800, color: COLORS.blue }}>
            BOLT TIGHTENING MECHANICS • HOOKE&apos;S LAW
          </div>
          <div style={{ fontSize: 23, fontWeight: 800, color: COLORS.navy, lineHeight: 1.45, paddingTop: 2, paddingBottom: 2 }}>
            กราฟความสัมพันธ์ระหว่างแรงดึงและการยืดตัวของโบลต์ (Force vs. Extension)
          </div>
        </div>
        <div
          style={{
            background: COLORS.greenSoft,
            border: `2px solid ${COLORS.green}`,
            color: '#065F46',
            padding: '8px 16px',
            borderRadius: 12,
            fontFamily: FONT_MONO,
            fontSize: 16,
            fontWeight: 800,
            opacity: show75,
          }}
        >
          TARGET TORQUE ≤ 75% YIELD ✓
        </div>
      </div>

      {/* SVG Stress-Strain Curve */}
      <svg width="100%" height="360" viewBox="0 0 920 360">
        {/* Shaded Phase Zones */}
        <rect x="80" y="30" width="320" height="270" fill="#ECFDF5" opacity="0.7" />
        <rect x="400" y="30" width="280" height="270" fill="#FFFBEB" opacity="0.75" />
        <rect x="680" y="30" width="190" height="270" fill="#FEF2F2" opacity="0.75" />

        {/* Zone Headers */}
        <text x="240" y="54" textAnchor="middle" fill="#047857" fontSize="15" fontWeight="800" fontFamily="monospace">
          1. ELASTIC ZONE (คืนตัว 100%)
        </text>
        <text x="540" y="54" textAnchor="middle" fill="#B45309" fontSize="15" fontWeight="800" fontFamily="monospace">
          2. PLASTIC ZONE (ยืดถาวร)
        </text>
        <text x="775" y="54" textAnchor="middle" fill="#B91C1C" fontSize="15" fontWeight="800" fontFamily="monospace">
          3. FRACTURE (ขาด)
        </text>

        {/* Axes */}
        <line x1="80" y1="300" x2="875" y2="300" stroke="#0F172A" strokeWidth="3" />
        <line x1="80" y1="300" x2="80" y2="26" stroke="#0F172A" strokeWidth="3" />
        <text x="480" y="340" textAnchor="middle" fill="#334155" fontSize="15" fontWeight="700">
          ระยะยืดตัวของโบลต์ — Bolt Extension (ΔL) →
        </text>
        <text x="30" y="170" textAnchor="middle" fill="#334155" fontSize="15" fontWeight="700" transform="rotate(-90 30 170)">
          แรงดึง (Force / Stress) →
        </text>

        {/* Yield Boundary Line */}
        <line x1="400" y1="30" x2="400" y2="300" stroke="#F59E0B" strokeWidth="2" strokeDasharray="7 6" />
        <text x="400" y="320" textAnchor="middle" fill="#B45309" fontSize="13" fontWeight="800" fontFamily="monospace">
          YIELD POINT (100%)
        </text>

        {/* 1. Elastic Straight Line: (80,300) -> (400,110) */}
        <line
          x1="80"
          y1="300"
          x2={80 + 320 * pElastic}
          y2={300 - 190 * pElastic}
          stroke="#10B981"
          strokeWidth="6"
          strokeLinecap="round"
        />

        {/* 2. Plastic Curve: (400,110) -> (760,125) peaking at y=68 */}
        {pPlastic > 0 && (
          <path
            d="M 400 110 Q 580 52 760 132"
            fill="none"
            stroke="#F59E0B"
            strokeWidth="6"
            strokeDasharray="420"
            strokeDashoffset={420 * (1 - pPlastic)}
            strokeLinecap="round"
          />
        )}

        {/* 3. Fracture X Marker */}
        {showFracture && (
          <g transform="translate(760, 132)">
            <circle r="18" fill="#FEE2E2" stroke="#EF4444" strokeWidth="3" />
            <line x1="-8" y1="-8" x2="8" y2="8" stroke="#DC2626" strokeWidth="4" />
            <line x1="-8" y1="8" x2="8" y2="-8" stroke="#DC2626" strokeWidth="4" />
            <text x="0" y="-26" textAnchor="middle" fill="#DC2626" fontSize="14" fontWeight="800" fontFamily="monospace">
              BREAKING POINT!
            </text>
          </g>
        )}

        {/* <= 75% Yield Target Line at x=320, y=157.5 */}
        {show75 > 0.05 && (
          <g opacity={show75}>
            <line x1="80" y1="158" x2="320" y2="158" stroke="#0284C7" strokeWidth="3.5" strokeDasharray="8 5" />
            <line x1="320" y1="158" x2="320" y2="300" stroke="#0284C7" strokeWidth="3.5" strokeDasharray="8 5" />
            <circle cx="320" cy="158" r="9" fill="#0284C7" stroke="#FFFFFF" strokeWidth="3" />
            <rect x="115" y="118" width="185" height="32" rx="8" fill="#0B132B" />
            <text x="207" y="139" textAnchor="middle" fill="#38BDF8" fontSize="14" fontWeight="800" fontFamily="monospace">
              MAX TORQUE ≤ 75% YIELD
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  S05: Friction Loss Breakdown (50% / 40% / 10%) & Anti-Seize Caution       */
/* -------------------------------------------------------------------------- */
export const FrictionLossBoard: React.FC<{
  preloadFrame: number;
  nutFrame: number;
  threadFrame: number;
  lubeFrame: number;
  banFrame: number;
}> = ({ preloadFrame, nutFrame, threadFrame, lubeFrame, banFrame }) => {
  const frame = useCurrentFrame();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18, fontFamily: FONT_SANS }}>
      {/* 100% Dry Torque Breakdown */}
      <div style={{ background: COLORS.white, borderRadius: 18, border: `2px solid ${COLORS.border}`, padding: '20px 24px' }}>
        <div style={{ fontFamily: FONT_MONO, fontSize: 13, fontWeight: 800, color: COLORS.orange }}>
          DRY BOLT TORQUE BREAKDOWN (100% INPUT ENERGY)
        </div>
        <div style={{ fontSize: 21, fontWeight: 800, color: COLORS.navy, marginTop: 4, lineHeight: 1.45, paddingTop: 2, paddingBottom: 2 }}>
          เมื่อขันโบลต์แห้ง แรงขันสูญเสียไปกับความฝืดถึง 90% เหลือใช้งานจริงเพียง 10%
        </div>

        {/* Stacked Horizontal Energy Bar */}
        <div style={{ display: 'flex', height: 42, borderRadius: 12, overflow: 'hidden', marginTop: 14, fontFamily: FONT_MONO, fontWeight: 800, fontSize: 15 }}>
          <div style={{ width: '50%', background: frame >= nutFrame ? '#EF4444' : '#CBD5E1', color: COLORS.white, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            50% NUT FACE FRICTION
          </div>
          <div style={{ width: '40%', background: frame >= threadFrame ? '#F59E0B' : '#94A3B8', color: COLORS.white, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            40% THREAD FRICTION
          </div>
          <div style={{ width: '10%', background: frame >= preloadFrame ? '#10B981' : '#64748B', color: COLORS.white, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            10%
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginTop: 12 }}>
          <div style={{ background: COLORS.redSoft, borderRadius: 12, padding: '10px 14px', border: `1.5px solid ${COLORS.red}` }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 22, fontWeight: 800, color: '#DC2626' }}>50% Loss</div>
            <div style={{ fontSize: 14, color: COLORS.navy, fontWeight: 700 }}>เสียดสีที่หน้าสัมผัสหัวนัท (Nut Face)</div>
          </div>
          <div style={{ background: COLORS.amberSoft, borderRadius: 12, padding: '10px 14px', border: `1.5px solid ${COLORS.amber}` }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 22, fontWeight: 800, color: '#B45309' }}>40% Loss</div>
            <div style={{ fontSize: 14, color: COLORS.navy, fontWeight: 700 }}>เสียดสีในร่องเกลียว (Threads)</div>
          </div>
          <div style={{ background: COLORS.greenSoft, borderRadius: 12, padding: '10px 14px', border: `2px solid ${COLORS.green}` }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 22, fontWeight: 800, color: '#047857' }}>10% Preload</div>
            <div style={{ fontSize: 14, color: COLORS.navy, fontWeight: 800 }}>แรงดึงสตัดโบลต์จริง (Clamping)</div>
          </div>
        </div>
      </div>

      {/* Approved Anti-Seize Card */}
      <div
        style={{
          background: frame >= lubeFrame ? COLORS.blueSoft : COLORS.white,
          borderRadius: 18,
          border: `2px solid ${COLORS.blue}`,
          padding: '16px 24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div>
          <div style={{ fontFamily: FONT_MONO, fontSize: 13, fontWeight: 800, color: COLORS.blue }}>
            RECOMMENDED ANTI-SEIZE LUBRICANTS (LOWER NUT FACTOR K)
          </div>
          <div style={{ fontSize: 19, fontWeight: 800, color: COLORS.navy, marginTop: 4, lineHeight: 1.45, paddingTop: 2, paddingBottom: 2 }}>
            ทาสารหล่อลื่น <span style={{ fontFamily: FONT_MONO, color: '#0369A1' }}>Molykote P37</span> หรือ{' '}
            <span style={{ fontFamily: FONT_MONO, color: '#0369A1' }}>Belzona HP8211</span> เพื่อเพิ่ม Preload ให้แม่นยำ
          </div>
        </div>
        <span style={{ background: COLORS.navyDark, color: COLORS.blueBright, padding: '8px 14px', borderRadius: 10, fontFamily: FONT_MONO, fontSize: 14, fontWeight: 800 }}>
          ASME PCC-1
        </span>
      </div>

      {/* Red Safety Ban Banner */}
      {frame >= banFrame && (
        <div
          style={{
            background: '#991B1B',
            color: COLORS.white,
            borderRadius: 16,
            padding: '15px 24px',
            border: '2px solid #FCA5A5',
            display: 'flex',
            alignItems: 'center',
            gap: 16,
          }}
        >
          <span style={{ fontSize: 28 }}>⛔</span>
          <div style={{ fontSize: 17, fontWeight: 700, lineHeight: 1.48, paddingTop: 2, paddingBottom: 2 }}>
            <strong>ข้อห้ามด้านความปลอดภัย:</strong> ห้ามใช้สารหล่อลื่นที่ไม่รองรับในระบบ{' '}
            <span style={{ fontFamily: FONT_MONO, color: '#FDE047', fontWeight: 800 }}>Oxygen (O₂) • Ethylene Oxide (EO) • Chlorine (Cl₂)</span> เด็ดขาด!
          </div>
        </div>
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  S06: Storage & Condition Rejection Board                                  */
/* -------------------------------------------------------------------------- */
export const StorageConditionBoard: React.FC<{
  defectsFrame: number;
  jobOwnerFrame: number;
}> = ({ defectsFrame, jobOwnerFrame }) => {
  const frame = useCurrentFrame();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18, fontFamily: FONT_SANS }}>
      <div style={{ background: COLORS.white, borderRadius: 18, border: `2px solid ${COLORS.green}`, padding: '18px 24px' }}>
        <div style={{ fontFamily: FONT_MONO, fontSize: 13, fontWeight: 800, color: COLORS.green }}>
          GOOD STORAGE PRACTICE • CONTRACTOR RESPONSIBILITY
        </div>
        <div style={{ fontSize: 20, fontWeight: 800, color: COLORS.navy, marginTop: 4, lineHeight: 1.48, paddingTop: 3, paddingBottom: 3 }}>
          ✓ จัดเก็บในภาชนะที่แห้ง แข็งแรง มิดชิด และแยกชุดโบลต์-นัทตามหมายเลขอุปกรณ์ชัดเจน
        </div>
      </div>

      <div
        style={{
          background: COLORS.white,
          borderRadius: 18,
          border: `2.5px solid ${frame >= defectsFrame ? COLORS.red : COLORS.border}`,
          padding: '20px 24px',
        }}
      >
        <div style={{ fontFamily: FONT_MONO, fontSize: 13, fontWeight: 800, color: '#DC2626' }}>
          REJECT CRITERIA • 4 ลักษณะโบลต์และนัทที่ห้ามนำมาประกอบเด็ดขาด
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginTop: 14 }}>
          {[
            { t: '1. เป็นสนิมกัดกร่อน (Rust / Pitting)', d: 'ผิวเกลียวผุกร่อนทำให้ค่าแรงเสียดทานเพี้ยนและรับแรงลดลง' },
            { t: '2. มีรอยคอด (Necking / Over-stretched)', d: 'โบลต์เคยถูกขันเกินจุด Yield Point เสียสมบัติทางกลถาวร' },
            { t: '3. คดงอผิดรูป (Bent Stud Shaft)', d: 'แกนโบลต์ไม่ตรง ทำให้หน้าสัมผัสหัวนัทกดไม่เต็มหน้าแปลน' },
            { t: '4. เกลียวล้มหรือบิ่น (Damaged Threads)', d: 'ขันติดขัดเสี่ยงเกิด Galling ล็อกตายขณะประกอบหรือถอดซ่อม' },
          ].map((item) => (
            <div key={item.t} style={{ background: COLORS.redSoft, border: `1.5px solid ${COLORS.red}`, borderRadius: 14, padding: '12px 16px' }}>
              <div style={{ fontSize: 17, fontWeight: 800, color: '#991B1B', lineHeight: 1.45, paddingTop: 2, paddingBottom: 2 }}>✕ {item.t}</div>
              <div style={{ fontSize: 14, color: COLORS.navy, marginTop: 4, lineHeight: 1.48 }}>{item.d}</div>
            </div>
          ))}
        </div>
      </div>

      {frame >= jobOwnerFrame && (
        <div style={{ background: COLORS.amberSoft, border: `2.5px solid ${COLORS.amber}`, borderRadius: 16, padding: '15px 22px', fontSize: 18, fontWeight: 800, color: '#92400E', lineHeight: 1.48 }}>
          ⚠ หากตรวจพบโบลต์หรือนัทชำรุด → <strong>แจ้ง Job Owner ทันที</strong> เพื่อเบิกอะไหล่ใหม่ (Spare Part) ที่ตรงสเปกมาเปลี่ยน
        </div>
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  S08: Danger of Mixing Grades & Materials Board                            */
/* -------------------------------------------------------------------------- */
export const NoMixingBoard: React.FC<{
  risk1Frame: number;
  risk2Frame: number;
}> = ({ risk1Frame, risk2Frame }) => {
  const frame = useCurrentFrame();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18, fontFamily: FONT_SANS }}>
      <div style={{ background: '#991B1B', color: COLORS.white, borderRadius: 18, padding: '18px 24px' }}>
        <div style={{ fontFamily: FONT_MONO, fontSize: 13, fontWeight: 800, color: '#FCA5A5' }}>
          CRITICAL FASTENER RULE • NO MIXING OF GRADES OR MATERIALS
        </div>
        <div style={{ fontSize: 23, fontWeight: 800, marginTop: 4, lineHeight: 1.45, paddingTop: 3, paddingBottom: 3 }}>
          ⛔ ห้ามผสมเกรดหรือชนิดวัสดุของ โบลต์ • นัท • หน้าแปลน เข้าด้วยกันเด็ดขาด
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
        <div
          style={{
            background: COLORS.white,
            borderRadius: 18,
            border: `2.5px solid ${frame >= risk1Frame ? COLORS.orange : COLORS.border}`,
            padding: '22px 24px',
          }}
        >
          <div style={{ fontFamily: FONT_MONO, fontSize: 14, fontWeight: 800, color: COLORS.orange }}>RISK 01 • THERMAL EXPANSION</div>
          <div style={{ fontSize: 21, fontWeight: 800, color: COLORS.navy, marginTop: 8, lineHeight: 1.45, paddingTop: 3, paddingBottom: 3 }}>
            การขยายตัวจากความร้อนไม่เท่ากัน
          </div>
          <p style={{ fontSize: 16, color: COLORS.slate, marginTop: 10, lineHeight: 1.55 }}>
            เมื่อเดินเครื่องในอุณหภูมิสูง โลหะต่างชนิดมีสัมประสิทธิ์การยืดตัวต่างกัน ทำให้แรงกดบนปะเก็นคลายตัวหรือสูงเกินจนเกิด <strong>การรั่วไหล (Flange Leakage)</strong>
          </p>
        </div>

        <div
          style={{
            background: COLORS.white,
            borderRadius: 18,
            border: `2.5px solid ${frame >= risk2Frame ? COLORS.red : COLORS.border}`,
            padding: '22px 24px',
          }}
        >
          <div style={{ fontFamily: FONT_MONO, fontSize: 14, fontWeight: 800, color: '#DC2626' }}>RISK 02 • GALVANIC CORROSION</div>
          <div style={{ fontSize: 21, fontWeight: 800, color: COLORS.navy, marginTop: 8, lineHeight: 1.45, paddingTop: 3, paddingBottom: 3 }}>
            การกัดกร่อนแบบกัลวานิก (ต่างศักย์ไฟฟ้า)
          </div>
          <p style={{ fontSize: 16, color: COLORS.slate, marginTop: 10, lineHeight: 1.55 }}>
            เมื่อโลหะต่างตระกูล (เช่น Carbon Steel ผสม Stainless Steel) สัมผัสกันร่วมกับความชื้น จะเร่งปฏิกิริยาไฟฟ้าเคมีจนโบลต์ผุกร่อนเสียหายอย่างรวดเร็ว
          </p>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  S09: 3 Required Bolting & Tightening Documents Board                      */
/* -------------------------------------------------------------------------- */
export const BoltingDocumentsBoard: React.FC<{
  doc1Frame: number;
  doc2Frame: number;
  doc3Frame: number;
}> = ({ doc1Frame, doc2Frame, doc3Frame }) => {
  const frame = useCurrentFrame();
  const docs = [
    {
      no: '01',
      code: 'DOC-SPEC',
      title: 'Plant Piping Specification',
      desc: 'ใช้ยืนยันเกรดวัสดุ Stud Bolt & Heavy Hex Nut รวมถึงชนิดสารหล่อลื่น Anti-Seize ที่อนุมัติตามประเภท Service',
      active: frame >= doc1Frame,
      color: COLORS.blue,
    },
    {
      no: '02',
      code: 'DOC-ISO',
      title: 'Piping Isometric Drawing (ISO Drawing)',
      desc: 'ใช้ตรวจเทียบขนาดเส้นผ่านศูนย์กลาง ความยาวโบลต์ และจำนวนชุดโบลต์ต่อหน้าแปลนให้ตรงกับหน้างานจริง',
      active: frame >= doc2Frame,
      color: COLORS.orange,
    },
    {
      no: '03',
      code: 'ASME PCC-1',
      title: 'Flange Assembly Check Sheet & Inspection Criteria',
      desc: 'แบบฟอร์มมาตรฐานสำหรับ Joint Checker บันทึกผลการตรวจสอบ Item 3 & Item 4 และค่า Torque ก่อนส่งมอบเดินระบบ',
      active: frame >= doc3Frame,
      color: COLORS.green,
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, fontFamily: FONT_SANS }}>
      {docs.map((d) => (
        <div
          key={d.no}
          style={{
            background: COLORS.white,
            borderRadius: 18,
            border: `2.5px solid ${d.active ? d.color : COLORS.border}`,
            padding: '18px 24px',
            display: 'flex',
            alignItems: 'center',
            gap: 20,
            boxShadow: d.active ? '0 12px 28px rgba(15,23,42,0.09)' : 'none',
          }}
        >
          <div
            style={{
              width: 58,
              height: 58,
              borderRadius: 14,
              background: d.active ? d.color : '#E2E8F0',
              color: d.active ? COLORS.white : COLORS.slate,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: FONT_MONO,
              fontSize: 22,
              fontWeight: 800,
              flexShrink: 0,
            }}
          >
            {d.no}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 20, fontWeight: 800, color: COLORS.navy, lineHeight: 1.45, paddingTop: 2, paddingBottom: 2 }}>{d.title}</span>
              <span style={{ fontFamily: FONT_MONO, fontSize: 12, fontWeight: 800, color: d.color, background: '#F1F5F9', padding: '4px 10px', borderRadius: 8 }}>
                {d.code}
              </span>
            </div>
            <div style={{ fontSize: 15.5, color: COLORS.slate, marginTop: 4, lineHeight: 1.5 }}>{d.desc}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  S10: Joint Checker 6-Point Inspection Sheet (Items 3 & 4)                 */
/* -------------------------------------------------------------------------- */
export const Part3JointCheckerBoard: React.FC<{
  stepFrames: [number, number, number, number, number, number];
  passedFrame: number;
}> = ({ stepFrames, passedFrame }) => {
  const frame = useCurrentFrame();
  const passed = frame >= passedFrame;

  const items = [
    { no: '3.1', title: 'Bolting & Nut vs. Piping Spec & ISO Drawing', sub: 'รหัสเกรด ASTM A193 / A194 ตรงตามแบบและหน้างานจริง' },
    { no: '3.2', title: 'No Mixing Grade/Material & Heavy Hex Nut Only', sub: 'ไม่ผสมเกรดวัสดุ และใช้ Heavy Hex Nut หันด้านเรียบเข้าด้านใน' },
    { no: '3.3', title: 'Correct Bolt Diameter, Length & Quantity', sub: 'ขนาดเส้นผ่านศูนย์กลาง ความยาวสตัด และจำนวนครบทุกช่องรูโบลต์' },
    { no: '4.1', title: 'Bolt Engagement ≥ 1 Full Thread Protruding', sub: 'เกลียวโบลต์โผล่พ้นขอบนอกนัทอย่างน้อย 1 เกลียวเต็มทั้งสองฝั่ง' },
    { no: '4.2', title: 'Clean Condition — Free of Rust, Bent or Galling', sub: 'ผิวเกลียวสะอาด ไร้สนิม ไม่คดงอ และทาสารหล่อลื่นตามสเปก' },
    { no: '4.3', title: 'Final Torque Verification / Brass Hammer Check', sub: 'ตรวจสอบค่า Torque (≤ 75% Yield) และเคาะตรวจความแน่นสม่ำเสมอ' },
  ];

  return (
    <div
      style={{
        background: COLORS.white,
        borderRadius: 20,
        border: `2.5px solid ${passed ? COLORS.green : COLORS.navy}`,
        overflow: 'hidden',
        boxShadow: '0 18px 40px rgba(15,23,42,0.1)',
        fontFamily: FONT_SANS,
      }}
    >
      <div
        style={{
          background: COLORS.navyDark,
          color: COLORS.white,
          padding: '15px 24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div>
          <div style={{ fontFamily: FONT_MONO, fontSize: 12, color: COLORS.blueBright, fontWeight: 800 }}>
            FLANGE ASSEMBLY FINAL INSPECTION SHEET • ITEM 3 & ITEM 4
          </div>
          <div style={{ fontSize: 20, fontWeight: 800, paddingTop: 2, paddingBottom: 2 }}>
            6 จุดตรวจสอบบังคับสำหรับ Joint Checker (ASME PCC-1)
          </div>
        </div>

        <div
          style={{
            background: passed ? COLORS.green : 'rgba(249,115,22,0.2)',
            border: `2px solid ${passed ? '#A7F3D0' : COLORS.orange}`,
            color: passed ? COLORS.white : '#FDBA74',
            padding: '7px 16px',
            borderRadius: 10,
            fontFamily: FONT_MONO,
            fontSize: 15,
            fontWeight: 800,
          }}
        >
          {passed ? '✓ PASSED • PRE-COMMISSIONING READY' : '● JOINT CHECKER VERIFYING...'}
        </div>
      </div>

      <div style={{ padding: '14px 22px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {items.map((it, idx) => {
          const done = frame >= stepFrames[idx];
          return (
            <div
              key={it.no}
              style={{
                background: done ? COLORS.greenSoft : '#F8FAFC',
                border: `2px solid ${done ? COLORS.green : COLORS.border}`,
                borderRadius: 14,
                padding: '12px 16px',
                display: 'flex',
                alignItems: 'flex-start',
                gap: 12,
              }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  background: done ? COLORS.green : '#CBD5E1',
                  color: COLORS.white,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: FONT_MONO,
                  fontSize: 14,
                  fontWeight: 800,
                  flexShrink: 0,
                }}
              >
                {done ? '✓' : it.no}
              </div>
              <div>
                <div style={{ fontSize: 15.5, fontWeight: 800, color: COLORS.navy, lineHeight: 1.4, paddingTop: 1, paddingBottom: 1 }}>{it.title}</div>
                <div style={{ fontSize: 13.5, color: COLORS.slate, marginTop: 3, lineHeight: 1.45 }}>{it.sub}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
