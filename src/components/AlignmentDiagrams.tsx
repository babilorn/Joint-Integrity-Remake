import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONT_MONO, FONT_SANS } from '../theme';

/* -------------------------------------------------------------------------- */
/*  Zoomed Item 1 Inspection Sheet Row (Centerline & Parallelism)             */
/* -------------------------------------------------------------------------- */
export const InspectionRowCard: React.FC<{
  activeField: 'centerline' | 'parallelism';
  showCenterlineVal: boolean;
  showParallelismVal: boolean;
  showPassed: boolean;
}> = ({ activeField, showCenterlineVal, showParallelismVal, showPassed }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pulse = 0.65 + Math.sin(frame / 8) * 0.35;
  const passStamp = spring({
    frame: showPassed ? frame - 90 : 0,
    fps,
    config: { damping: 12, stiffness: 180 },
  });

  return (
    <div
      style={{
        background: COLORS.white,
        borderRadius: 18,
        border: `2px solid ${COLORS.border}`,
        boxShadow: '0 16px 40px rgba(15, 23, 42, 0.08)',
        overflow: 'hidden',
        fontFamily: FONT_SANS,
      }}
    >
      {/* Mini Header */}
      <div
        style={{
          background: COLORS.navyDark,
          color: COLORS.white,
          padding: '12px 22px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: 15,
          fontWeight: 700,
        }}
      >
        <span style={{ fontFamily: FONT_MONO, color: COLORS.blueBright }}>
          ITEM 1 • POSITION &amp; FLANGE ALIGNMENT (ACTUAL RECORD)
        </span>
        <span style={{ fontFamily: FONT_MONO, fontSize: 13, color: COLORS.slateLight }}>
          ASME PCC-1
        </span>
      </div>

      {/* Table Row */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 220px',
          padding: '20px 22px',
          gap: 18,
          alignItems: 'center',
        }}
      >
        {/* Centerline Cell */}
        <div
          style={{
            padding: '16px 18px',
            borderRadius: 14,
            background: activeField === 'centerline' ? COLORS.orangeSoft : '#F8FAFC',
            border:
              activeField === 'centerline'
                ? `3px dashed rgba(239, 68, 68, ${pulse})`
                : `1.5px solid ${COLORS.border}`,
            transition: 'all 0.2s',
          }}
        >
          <div style={{ fontSize: 14, fontWeight: 700, color: COLORS.slate, fontFamily: FONT_MONO }}>
            CENTERLINE (High/Low)
          </div>
          <div style={{ fontSize: 13, color: COLORS.slate, marginTop: 2 }}>
            Criteria: <strong>1.5 mm (1/16&quot;) max.</strong>
          </div>
          <div
            style={{
              marginTop: 10,
              fontSize: 30,
              fontWeight: 800,
              fontFamily: FONT_MONO,
              color: showCenterlineVal ? '#C2410C' : COLORS.slateLight,
            }}
          >
            {showCenterlineVal ? '0.5 mm.' : '— mm.'}
          </div>
        </div>

        {/* Parallelism Cell */}
        <div
          style={{
            padding: '16px 18px',
            borderRadius: 14,
            background: activeField === 'parallelism' ? COLORS.orangeSoft : '#F8FAFC',
            border:
              activeField === 'parallelism'
                ? `3px dashed rgba(239, 68, 68, ${pulse})`
                : `1.5px solid ${COLORS.border}`,
          }}
        >
          <div style={{ fontSize: 14, fontWeight: 700, color: COLORS.slate, fontFamily: FONT_MONO }}>
            PARALLELISM (Gap Diff)
          </div>
          <div style={{ fontSize: 13, color: COLORS.slate, marginTop: 2 }}>
            Criteria: <strong>0.8 mm (1/32&quot;) max.</strong>
          </div>
          <div
            style={{
              marginTop: 10,
              fontSize: 30,
              fontWeight: 800,
              fontFamily: FONT_MONO,
              color: showParallelismVal ? '#047857' : COLORS.slateLight,
            }}
          >
            {showParallelismVal ? '0 mm.' : '— mm.'}
          </div>
        </div>

        {/* Result Cell */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100%',
            borderLeft: `1.5px dashed ${COLORS.border}`,
            paddingLeft: 16,
          }}
        >
          <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.slate, fontFamily: FONT_MONO, marginBottom: 8 }}>
            RESULT
          </div>
          {showPassed ? (
            <div
              style={{
                background: COLORS.greenSoft,
                border: `2.5px solid ${COLORS.green}`,
                color: '#047857',
                padding: '10px 20px',
                borderRadius: 12,
                fontSize: 22,
                fontWeight: 800,
                fontFamily: FONT_MONO,
                transform: `scale(${0.7 + passStamp * 0.3})`,
                opacity: passStamp,
              }}
            >
              ✓ PASSED
            </div>
          ) : (
            <div
              style={{
                background: '#F1F5F9',
                color: COLORS.slate,
                padding: '10px 18px',
                borderRadius: 12,
                fontSize: 16,
                fontWeight: 700,
                fontFamily: FONT_MONO,
              }}
            >
              CHECKING…
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  Animated SVG Diagram 1: Centerline High/Low (Side Offset + 4-Angle 90°)   */
/* -------------------------------------------------------------------------- */
export const CenterlineDiagram: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Ruler slides cleanly onto the top OD edge
  const rulerSlide = spring({ frame: frame - 35, fps, config: { damping: 16 } });
  // Highlight each of the 4 quadrants sequentially (0°, 90°, 180°, 270°)
  const activeQ = Math.floor(interpolate(frame, [90, 260], [0, 4], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));

  const probes = [
    { angle: '0°', x: 140, y: 24, val: '0.2 mm', max: false },
    { angle: '90°', x: 256, y: 140, val: '0.5 mm', max: true },
    { angle: '180°', x: 140, y: 256, val: '0.1 mm', max: false },
    { angle: '270°', x: 24, y: 140, val: '0.3 mm', max: false },
  ];

  return (
    <div
      style={{
        background: COLORS.white,
        borderRadius: 18,
        border: `2px solid ${COLORS.border}`,
        boxShadow: '0 16px 40px rgba(15, 23, 42, 0.08)',
        padding: '18px 24px',
        display: 'grid',
        gridTemplateColumns: '1.25fr 1fr',
        gap: 18,
        alignItems: 'center',
      }}
    >
      {/* Left: Side Cross-Section Offset + Steel Ruler */}
      <div>
        <div style={{ fontSize: 14, fontWeight: 800, color: COLORS.navy, fontFamily: FONT_MONO, marginBottom: 8 }}>
          SIDE VIEW — OD STEP MEASUREMENT
        </div>
        <svg width="100%" height="265" viewBox="0 0 460 265" fill="none">
          <rect width="460" height="265" rx="12" fill="#F8FAFC" />

          {/* Left Pipe + Flange (slightly lower) */}
          <rect x="30" y="106" width="145" height="92" fill="#94A3B8" stroke="#334155" strokeWidth="2.5" />
          <rect x="175" y="64" width="38" height="176" rx="4" fill="#64748B" stroke="#0F172A" strokeWidth="2.5" />

          {/* Gasket */}
          <rect x="213" y="84" width="10" height="136" fill="#F59E0B" />

          {/* Right Pipe + Flange (slightly higher — High/Low offset!) */}
          <rect x="223" y="46" width="38" height="176" rx="4" fill="#0284C7" stroke="#0F172A" strokeWidth="2.5" />
          <rect x="261" y="88" width="155" height="92" fill="#38BDF8" stroke="#0F172A" strokeWidth="2.5" />

          {/* Centerlines */}
          <line x1="20" y1="152" x2="213" y2="152" stroke="#475569" strokeWidth="2" strokeDasharray="8 5" />
          <line x1="223" y1="134" x2="430" y2="134" stroke="#0369A1" strokeWidth="2" strokeDasharray="8 5" />

          {/* Animated Steel Ruler resting across OD */}
          <g
            style={{
              transform: `translateY(${(1 - rulerSlide) * -40}px)`,
              opacity: rulerSlide,
            }}
          >
            <rect x="145" y="34" width="160" height="12" rx="2" fill="#E2E8F0" stroke="#0F172A" strokeWidth="2" />
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((t) => (
              <line key={t} x1={155 + t * 14} y1="34" x2={155 + t * 14} y2="41" stroke="#334155" strokeWidth="1.5" />
            ))}
          </g>

          {/* Offset dimension bracket (0.5 mm) */}
          <g opacity={rulerSlide}>
            <line x1="158" y1="46" x2="158" y2="64" stroke="#EF4444" strokeWidth="3" />
            <line x1="148" y1="46" x2="175" y2="46" stroke="#EF4444" strokeWidth="1.8" strokeDasharray="3 2" />
            <line x1="148" y1="64" x2="175" y2="64" stroke="#EF4444" strokeWidth="1.8" strokeDasharray="3 2" />
            <rect x="34" y="34" width="106" height="34" rx="8" fill="#FEF2F2" stroke="#EF4444" strokeWidth="2" />
            <text x="50" y="57" fill="#B91C1C" fontSize="16" fontWeight="800" fontFamily={FONT_MONO}>
              0.5 mm
            </text>
          </g>

          {/* Label */}
          <text x="230" y="252" textAnchor="middle" fill="#475569" fontSize="13" fontWeight="700" fontFamily={FONT_SANS}>
            วางไม้บรรทัดเหล็กพาดขอบ OD วัดระยะเยื้อง (High/Low)
          </text>
        </svg>
      </div>

      {/* Right: Front 4-Quadrant 90° Measurement View */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ fontSize: 14, fontWeight: 800, color: COLORS.navy, fontFamily: FONT_MONO, marginBottom: 4 }}>
          4 POSITIONS • 90° APART (USE MAX)
        </div>
        <svg width="280" height="265" viewBox="0 0 280 280" fill="none">
          {/* Outer Flange Ring */}
          <circle cx="140" cy="140" r="92" fill="#E0F2FE" stroke="#0284C7" strokeWidth="4" />
          <circle cx="140" cy="140" r="52" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3" />

          {/* 90-deg crosshair */}
          <line x1="140" y1="36" x2="140" y2="244" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="5 5" />
          <line x1="36" y1="140" x2="244" y2="140" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="5 5" />

          {/* Bolt holes */}
          {[45, 135, 225, 315].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            return (
              <circle
                key={deg}
                cx={140 + Math.cos(rad) * 72}
                cy={140 + Math.sin(rad) * 72}
                r="7"
                fill="#FFFFFF"
                stroke="#64748B"
                strokeWidth="2"
              />
            );
          })}

          {/* 4 Measurement Probes */}
          {probes.map((p, idx) => {
            const lit = activeQ >= idx;
            const isMax = p.max && activeQ >= 1;
            return (
              <g key={p.angle} opacity={lit ? 1 : 0.28}>
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={isMax ? 22 : 17}
                  fill={isMax ? '#F97316' : '#0F172A'}
                  stroke="#FFFFFF"
                  strokeWidth="3"
                />
                <text
                  x={p.x}
                  y={p.y + 5}
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize={isMax ? '12' : '11'}
                  fontWeight="800"
                  fontFamily={FONT_MONO}
                >
                  {p.angle}
                </text>
              </g>
            );
          })}

          {/* Center MAX callout */}
          <circle cx="140" cy="140" r="44" fill="#FFFFFF" />
          <text x="140" y="135" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="700" fontFamily={FONT_MONO}>
            MAX VALUE
          </text>
          <text x="140" y="157" textAnchor="middle" fill="#EA580C" fontSize="18" fontWeight="800" fontFamily={FONT_MONO}>
            0.5 mm
          </text>
        </svg>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  Animated SVG Diagram 2: Parallelism (G_max vs G_min -> Aligned 0.0 mm)    */
/* -------------------------------------------------------------------------- */
export const ParallelismDiagram: React.FC = () => {
  const frame = useCurrentFrame();

  // First show slight angular gap (G_max vs G_min), then smoothly align to parallel (0 mm)
  const alignProgress = interpolate(frame, [150, 210], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const tiltDeg = interpolate(alignProgress, [0, 1], [-5.5, 0]);
  const diffVal = (0.6 * (1 - alignProgress)).toFixed(1);

  return (
    <div
      style={{
        background: COLORS.white,
        borderRadius: 18,
        border: `2px solid ${COLORS.border}`,
        boxShadow: '0 16px 40px rgba(15, 23, 42, 0.08)',
        padding: '18px 24px',
        display: 'grid',
        gridTemplateColumns: '1.35fr 1fr',
        gap: 20,
        alignItems: 'center',
      }}
    >
      {/* Left: Animated Facing Flanges Gap */}
      <div>
        <div style={{ fontSize: 14, fontWeight: 800, color: COLORS.navy, fontFamily: FONT_MONO, marginBottom: 8 }}>
          PARALLELISM — OPPOSITE FLANGE GAP COMPARISON
        </div>
        <svg width="100%" height="265" viewBox="0 0 490 265" fill="none">
          <rect width="490" height="265" rx="12" fill="#F8FAFC" />

          {/* Left Pipe + Flange (fixed vertical) */}
          <rect x="35" y="92" width="145" height="86" fill="#94A3B8" stroke="#334155" strokeWidth="2.5" />
          <rect x="180" y="48" width="38" height="174" rx="4" fill="#64748B" stroke="#0F172A" strokeWidth="2.5" />

          {/* Right Pipe + Flange (tilts from -5.5 deg to 0 deg) */}
          <g
            style={{
              transform: `rotate(${tiltDeg}deg)`,
              transformOrigin: '262px 218px',
            }}
          >
            <rect x="256" y="48" width="38" height="174" rx="4" fill="#0284C7" stroke="#0F172A" strokeWidth="2.5" />
            <rect x="294" y="92" width="155" height="86" fill="#38BDF8" stroke="#0F172A" strokeWidth="2.5" />
          </g>

          {/* Top Gap (Widest G_max) */}
          <line x1="218" y1="36" x2={256 - tiltDeg * 2.8} y2="36" stroke="#EF4444" strokeWidth="3" />
          <text x="238" y="26" textAnchor="middle" fill="#DC2626" fontSize="14" fontWeight="800" fontFamily={FONT_MONO}>
            G_max (กว้างสุด)
          </text>

          {/* Bottom Gap (Narrowest G_min) */}
          <line x1="218" y1="234" x2="256" y2="234" stroke="#0284C7" strokeWidth="3" />
          <text x="238" y="253" textAnchor="middle" fill="#0369A1" fontSize="14" fontWeight="800" fontFamily={FONT_MONO}>
            G_min (แคบสุด)
          </text>
        </svg>
      </div>

      {/* Right: Live Formula & Pass Readout */}
      <div
        style={{
          background: alignProgress > 0.9 ? COLORS.greenSoft : '#F8FAFC',
          border: `2px solid ${alignProgress > 0.9 ? COLORS.green : COLORS.border}`,
          borderRadius: 16,
          padding: '22px 20px',
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}
      >
        <div style={{ fontSize: 13, fontWeight: 800, color: COLORS.slate, fontFamily: FONT_MONO }}>
          PARALLELISM FORMULA
        </div>
        <div
          style={{
            background: COLORS.navyDark,
            color: COLORS.white,
            padding: '12px 14px',
            borderRadius: 10,
            fontFamily: FONT_MONO,
            fontSize: 17,
            fontWeight: 700,
            textAlign: 'center',
          }}
        >
          | G_max − G_min | ≤ 0.8 mm
        </div>

        <div style={{ marginTop: 4 }}>
          <div style={{ fontSize: 14, color: COLORS.slate, fontWeight: 600 }}>
            ค่าผลต่างที่วัดได้ (Actual):
          </div>
          <div
            style={{
              fontSize: 36,
              fontWeight: 800,
              fontFamily: FONT_MONO,
              color: alignProgress > 0.9 ? '#047857' : '#EA580C',
              marginTop: 2,
            }}
          >
            {alignProgress > 0.9 ? '0.0 mm ✓' : `${diffVal} mm`}
          </div>
        </div>

        <div style={{ fontSize: 15, color: COLORS.navy, fontWeight: 600, lineHeight: 1.45 }}>
          {alignProgress > 0.9
            ? 'หน้าแปลนขนานกันสมบูรณ์ บันทึก 0 mm ลงช่อง Parallelism → ผ่านเกณฑ์!'
            : 'วัดระยะช่องว่างที่ขอบ OD ของหน้าแปลน 2 ฝั่งตรงข้ามกัน'}
        </div>
      </div>
    </div>
  );
};
