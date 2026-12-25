import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONT_MONO, FONT_SANS } from '../theme';

/* -------------------------------------------------------------------------- */
/*  1. Isolation Control Sheet (Vector-rebuilt high-res technical card)       */
/* -------------------------------------------------------------------------- */
export const IsolationSheetCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardIn = spring({ frame, fps, config: { damping: 16, stiffness: 120 } });
  // Highlight sweep over Location/No, Size, Class Rating columns
  const hlCols = interpolate(frame, [45, 75], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const pulse = 0.72 + Math.sin(frame / 10) * 0.25;

  const rows = [
    { no: 'E-1101-01', line: '6"-P-1042-A1', size: '6"', cls: '300#', type: 'STD. SP', gasket: 'SWG 316' },
    { no: 'E-1101-02', line: '6"-P-1043-A1', size: '6"', cls: '300#', type: 'STD. SP', gasket: 'SWG 316' },
    { no: 'E-1101-03', line: '2"-V-1091-B2', size: '2"', cls: '600#', type: 'STD. SP', gasket: 'SWG 316' },
    { no: 'E-1101-04', line: '2"-D-1092-B2', size: '2"', cls: '600#', type: 'STD. SP', gasket: 'SWG 316' },
  ];

  return (
    <div
      style={{
        width: '100%',
        background: COLORS.white,
        borderRadius: 20,
        border: `2px solid ${COLORS.border}`,
        boxShadow: '0 22px 50px rgba(15, 23, 42, 0.10)',
        overflow: 'hidden',
        transform: `translateY(${(1 - cardIn) * 32}px) scale(${0.96 + cardIn * 0.04})`,
        opacity: cardIn,
        fontFamily: FONT_SANS,
      }}
    >
      {/* Top document header bar */}
      <div
        style={{
          background: COLORS.navyDark,
          color: COLORS.white,
          padding: '20px 28px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div>
          <div style={{ fontSize: 13, letterSpacing: 2, color: COLORS.blueBright, fontWeight: 700, fontFamily: FONT_MONO }}>
            DOCUMENT 01 • TURNAROUND CONTROL
          </div>
          <div style={{ fontSize: 26, fontWeight: 800, marginTop: 2 }}>
            Isolation Control Sheet (Blind List)
          </div>
        </div>
        <div
          style={{
            background: 'rgba(249, 115, 22, 0.18)',
            border: `1.5px solid ${COLORS.orange}`,
            color: '#FDBA74',
            padding: '8px 16px',
            borderRadius: 10,
            fontFamily: FONT_MONO,
            fontSize: 15,
            fontWeight: 700,
          }}
        >
          EQ: Q-1-E-1101
        </div>
      </div>

      {/* Metadata strip */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 12,
          padding: '16px 28px',
          background: '#F8FAFC',
          borderBottom: `1px solid ${COLORS.border}`,
          fontSize: 15,
        }}
      >
        <div><span style={{ color: COLORS.slate }}>Area:</span> <strong>UPB</strong></div>
        <div><span style={{ color: COLORS.slate }}>Equipment:</span> <strong>Heat Exchanger</strong></div>
        <div><span style={{ color: COLORS.slate }}>Job Scope:</span> <strong>Clean &amp; Inspection</strong></div>
        <div><span style={{ color: COLORS.slate }}>Type:</span> <strong>Turnaround (T/A)</strong></div>
      </div>

      {/* Table */}
      <div style={{ padding: '22px 28px 26px' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.3fr 1.6fr 0.85fr 0.95fr 1fr 1.1fr',
            background: '#E2E8F0',
            padding: '12px 14px',
            borderRadius: '10px 10px 0 0',
            fontWeight: 700,
            fontSize: 15,
            color: COLORS.navy,
            fontFamily: FONT_MONO,
          }}
        >
          <div>Isolation No.</div>
          <div>Line No.</div>
          <div>Size</div>
          <div>Class</div>
          <div>Blind Type</div>
          <div>Gasket</div>
        </div>

        {rows.map((r, idx) => {
          const rowIn = spring({ frame: frame - 18 - idx * 8, fps, config: { damping: 18 } });
          return (
            <div
              key={r.no}
              style={{
                display: 'grid',
                gridTemplateColumns: '1.3fr 1.6fr 0.85fr 0.95fr 1fr 1.1fr',
                padding: '15px 14px',
                borderBottom: `1px solid #E2E8F0`,
                background: idx % 2 === 0 ? COLORS.white : '#F8FAFC',
                fontSize: 16,
                fontFamily: FONT_MONO,
                color: COLORS.navy,
                opacity: rowIn,
                transform: `translateX(${(1 - rowIn) * 18}px)`,
                alignItems: 'center',
              }}
            >
              <div style={{ fontWeight: 700, color: COLORS.blue }}>{r.no}</div>
              <div style={{ color: COLORS.slate }}>{r.line}</div>
              <div
                style={{
                  fontWeight: 800,
                  background: `rgba(249, 115, 22, ${0.18 * hlCols * pulse})`,
                  color: hlCols > 0.3 ? '#C2410C' : COLORS.navy,
                  padding: '4px 8px',
                  borderRadius: 6,
                  display: 'inline-block',
                  width: 'fit-content',
                }}
              >
                {r.size}
              </div>
              <div
                style={{
                  fontWeight: 800,
                  background: `rgba(249, 115, 22, ${0.18 * hlCols * pulse})`,
                  color: hlCols > 0.3 ? '#C2410C' : COLORS.navy,
                  padding: '4px 8px',
                  borderRadius: 6,
                  display: 'inline-block',
                  width: 'fit-content',
                }}
              >
                {r.cls}
              </div>
              <div>{r.type}</div>
              <div style={{ color: COLORS.slate }}>{r.gasket}</div>
            </div>
          );
        })}

        {/* Bottom key verification pills */}
        <div
          style={{
            marginTop: 22,
            display: 'flex',
            gap: 14,
            opacity: hlCols,
            transform: `translateY(${(1 - hlCols) * 12}px)`,
          }}
        >
          {['ตำแหน่ง & จำนวนหน้าแปลน', 'Size (ขนาดหน้าแปลน)', 'Class Rating (ระดับความดัน)'].map((tag) => (
            <div
              key={tag}
              style={{
                background: COLORS.orangeSoft,
                border: `1.5px solid ${COLORS.orange}`,
                color: '#9A3412',
                padding: '9px 16px',
                borderRadius: 999,
                fontSize: 16,
                fontWeight: 700,
              }}
            >
              ✓ {tag}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  2. Piping Isometric Drawing (Animated SVG CAD + BOM + Job Owner Alert)    */
/* -------------------------------------------------------------------------- */
export const IsoDrawingCard: React.FC<{ alertFrame?: number }> = ({ alertFrame = 210 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardIn = spring({ frame, fps, config: { damping: 16, stiffness: 120 } });
  const pipeDraw = interpolate(frame, [15, 75], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const calloutIn = spring({ frame: frame - 70, fps, config: { damping: 14 } });
  const alertIn = spring({ frame: frame - alertFrame, fps, config: { damping: 15 } });

  return (
    <div
      style={{
        width: '100%',
        background: COLORS.white,
        borderRadius: 20,
        border: `2px solid ${COLORS.border}`,
        boxShadow: '0 22px 50px rgba(15, 23, 42, 0.10)',
        overflow: 'hidden',
        transform: `translateY(${(1 - cardIn) * 32}px)`,
        opacity: cardIn,
        fontFamily: FONT_SANS,
      }}
    >
      {/* Header */}
      <div
        style={{
          background: COLORS.navyDark,
          color: COLORS.white,
          padding: '18px 28px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div>
          <div style={{ fontSize: 13, letterSpacing: 2, color: COLORS.blueBright, fontWeight: 700, fontFamily: FONT_MONO }}>
            DOCUMENT 02 • PIPING ISOMETRIC DWG
          </div>
          <div style={{ fontSize: 25, fontWeight: 800, marginTop: 2 }}>
            Isometric Drawing (ISO Drawing)
          </div>
        </div>
        <div
          style={{
            background: 'rgba(56, 189, 248, 0.15)',
            border: `1.5px solid ${COLORS.blueBright}`,
            color: '#BAE6FD',
            padding: '7px 14px',
            borderRadius: 8,
            fontFamily: FONT_MONO,
            fontSize: 14,
            fontWeight: 700,
          }}
        >
          CROSS-CHECK SPEC
        </div>
      </div>

      {/* Main CAD Canvas + Left BOM */}
      <div style={{ display: 'grid', gridTemplateColumns: '290px 1fr', minHeight: 410 }}>
        {/* Left BOM Panel */}
        <div
          style={{
            background: '#F8FAFC',
            borderRight: `1.5px solid ${COLORS.border}`,
            padding: '18px 18px',
            fontFamily: FONT_MONO,
            fontSize: 13,
          }}
        >
          <div style={{ fontWeight: 800, color: COLORS.navy, marginBottom: 12, fontSize: 14 }}>
            BILL OF MATERIALS
          </div>
          {[
            { sec: 'PIPES', item: '36" SCH 20S • 304L', hl: false },
            { sec: 'FLANGES', item: '36"×150# WN RF Ser-B', hl: true },
            { sec: 'GASKETS', item: '36"×150# SWG 304L/GR', hl: true },
            { sec: 'BOLTS', item: '1-1/2"×12" B8M/8M (32)', hl: true },
          ].map((b, i) => (
            <div
              key={b.sec}
              style={{
                padding: '10px 12px',
                borderRadius: 10,
                marginBottom: 10,
                background: b.hl ? '#FEF2F2' : COLORS.white,
                border: b.hl ? '1.8px solid #F87171' : `1px solid ${COLORS.border}`,
                opacity: interpolate(frame, [20 + i * 10, 35 + i * 10], [0, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                }),
              }}
            >
              <div style={{ fontWeight: 800, color: b.hl ? '#DC2626' : COLORS.slate, fontSize: 12 }}>
                {b.sec}
              </div>
              <div style={{ color: COLORS.navy, fontWeight: 600, marginTop: 3 }}>{b.item}</div>
            </div>
          ))}
        </div>

        {/* Right Isometric Pipe SVG */}
        <div style={{ position: 'relative', background: '#FFFFFF', padding: 12 }}>
          <svg width="100%" height="390" viewBox="0 0 640 390" fill="none">
            {/* Subtle CAD blueprint grid */}
            <defs>
              <pattern id="isoGrid" width="32" height="32" patternUnits="userSpaceOnUse">
                <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#F1F5F9" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="640" height="390" fill="url(#isoGrid)" />

            {/* North arrow */}
            <g transform="translate(560, 48)">
              <line x1="0" y1="36" x2="26" y2="8" stroke="#64748B" strokeWidth="2.5" />
              <polygon points="26,8 16,11 23,18" fill="#64748B" />
              <text x="28" y="10" fill="#475569" fontSize="14" fontWeight="800" fontFamily={FONT_MONO}>N</text>
            </g>

            {/* Isometric Pipe Run (draws in smoothly) */}
            <path
              d="M 80 280 L 210 215 L 210 120 L 385 205 L 545 125"
              stroke="#0F172A"
              strokeWidth="12"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="760"
              strokeDashoffset={760 * (1 - pipeDraw)}
            />
            <path
              d="M 80 280 L 210 215 L 210 120 L 385 205 L 545 125"
              stroke="#38BDF8"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="760"
              strokeDashoffset={760 * (1 - pipeDraw)}
            />

            {/* Flange Pair + Spade/Blind Joint on sloped line */}
            <g opacity={pipeDraw > 0.65 ? 1 : 0}>
              {/* Flange pair ticks */}
              <line x1="305" y1="142" x2="285" y2="180" stroke="#0F172A" strokeWidth="6" strokeLinecap="round" />
              <line x1="316" y1="148" x2="296" y2="186" stroke="#0F172A" strokeWidth="6" strokeLinecap="round" />
              {/* Spade / Blind paddle in safety orange */}
              <line x1="310" y1="145" x2="290" y2="183" stroke="#F97316" strokeWidth="5" strokeLinecap="round" />
              <circle cx="318" cy="130" r="9" fill="#F97316" stroke="#FFFFFF" strokeWidth="2.5" />
            </g>

            {/* Animated Callout 1: 36"x150# series-B (304L) */}
            <g
              style={{
                opacity: calloutIn,
                transform: `translateY(${(1 - calloutIn) * 10}px)`,
              }}
            >
              <line x1="318" y1="120" x2="360" y2="72" stroke="#EF4444" strokeWidth="2.5" strokeDasharray="4 3" />
              <rect x="355" y="42" width="248" height="44" rx="10" fill="#FEF2F2" stroke="#EF4444" strokeWidth="2.2" />
              <text x="371" y="70" fill="#B91C1C" fontSize="16" fontWeight="800" fontFamily={FONT_MONO}>
                36&quot;×150# Series-B (304L)
              </text>
            </g>

            {/* Animated Callout 2: Spade No. E-1204-B1 */}
            <g
              style={{
                opacity: calloutIn,
                transform: `translateY(${(1 - calloutIn) * -10}px)`,
              }}
            >
              <line x1="296" y1="192" x2="262" y2="274" stroke="#F97316" strokeWidth="2.5" strokeDasharray="4 3" />
              <rect x="148" y="274" width="234" height="44" rx="10" fill="#FFF7ED" stroke="#F97316" strokeWidth="2.2" />
              <text x="164" y="302" fill="#C2410C" fontSize="16" fontWeight="800" fontFamily={FONT_MONO}>
                Spade No. E-1204-B1
              </text>
            </g>
          </svg>
        </div>
      </div>

      {/* Mismatch Warning Banner */}
      <div
        style={{
          background: COLORS.amberSoft,
          borderTop: `2px solid ${COLORS.amber}`,
          padding: '15px 28px',
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          opacity: alertIn,
          transform: `translateY(${(1 - alertIn) * 20}px)`,
        }}
      >
        <div
          style={{
            background: COLORS.amber,
            color: COLORS.white,
            width: 34,
            height: 34,
            borderRadius: 10,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 900,
            fontSize: 20,
            flexShrink: 0,
          }}
        >
          !
        </div>
        <div style={{ fontSize: 18, fontWeight: 700, color: '#92400E' }}>
          หากข้อมูลไม่ตรงกับ Isolation Blind List หรือหน้างานจริง → แจ้ง <span style={{ textDecoration: 'underline', color: '#B45309' }}>Job Owner</span> เพื่อ Confirm และแก้ไขทันที
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  3. Flange Assembly Final Inspection Sheet (6-Item Overview)               */
/* -------------------------------------------------------------------------- */
export const CheckSheetCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardIn = spring({ frame, fps, config: { damping: 16, stiffness: 120 } });
  const focusItem1 = interpolate(frame, [70, 95], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const items = [
    { no: '1', name: 'Position & Flange Alignment', sub: 'Centerline ≤ 1.5 mm  |  Parallelism ≤ 0.8 mm', focus: true },
    { no: '2', name: 'Correct Gasket Type, Size, Material & Rating', sub: 'Verify against ISO & Blind List', focus: false },
    { no: '3', name: 'Correct Bolting & Nut Type and Material', sub: 'Stud / Hex Bolt spec verification', focus: false },
    { no: '4', name: 'Bolt Engagement & Equal Clearance', sub: 'Thread projection equal on both sides', focus: false },
    { no: '5', name: 'Grounding Installation Completed (If any)', sub: 'Continuity / bonding strap check', focus: false },
    { no: '6', name: 'Bolt Tightening Sequence & Torque', sub: '1st 30%  →  2nd 60%  →  3rd 100% Actual Torque', focus: false },
  ];

  return (
    <div
      style={{
        width: '100%',
        background: COLORS.white,
        borderRadius: 20,
        border: `2px solid ${COLORS.border}`,
        boxShadow: '0 22px 50px rgba(15, 23, 42, 0.10)',
        overflow: 'hidden',
        transform: `translateY(${(1 - cardIn) * 32}px)`,
        opacity: cardIn,
        fontFamily: FONT_SANS,
      }}
    >
      <div
        style={{
          background: COLORS.navyDark,
          color: COLORS.white,
          padding: '18px 28px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div>
          <div style={{ fontSize: 13, letterSpacing: 2, color: COLORS.blueBright, fontWeight: 700, fontFamily: FONT_MONO }}>
            DOCUMENT 03 • ASME PCC-1 RECORD
          </div>
          <div style={{ fontSize: 25, fontWeight: 800, marginTop: 2 }}>
            Flange Assembly Final Inspection Sheet
          </div>
        </div>
        <div
          style={{
            background: 'rgba(16, 185, 129, 0.18)',
            border: `1.5px solid ${COLORS.green}`,
            color: '#6EE7B7',
            padding: '7px 14px',
            borderRadius: 8,
            fontFamily: FONT_MONO,
            fontSize: 14,
            fontWeight: 700,
          }}
        >
          JOINT CHECKER
        </div>
      </div>

      <div style={{ padding: '18px 26px 24px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {items.map((it, idx) => {
          const itemIn = spring({ frame: frame - 12 - idx * 6, fps, config: { damping: 18 } });
          const isHighlighted = it.focus && focusItem1 > 0.1;
          return (
            <div
              key={it.no}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                padding: '12px 18px',
                borderRadius: 12,
                background: isHighlighted ? COLORS.orangeSoft : '#F8FAFC',
                border: isHighlighted
                  ? `2.5px solid ${COLORS.orange}`
                  : `1px solid #E2E8F0`,
                transform: `translateX(${(1 - itemIn) * 20}px) scale(${isHighlighted ? 1.015 : 1})`,
                opacity: itemIn * (focusItem1 > 0.5 && !it.focus ? 0.58 : 1),
              }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  background: isHighlighted ? COLORS.orange : COLORS.navy,
                  color: COLORS.white,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 800,
                  fontFamily: FONT_MONO,
                  fontSize: 17,
                  flexShrink: 0,
                }}
              >
                {it.no}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 18, fontWeight: 700, color: COLORS.navy }}>{it.name}</div>
                <div style={{ fontSize: 14, color: isHighlighted ? '#C2410C' : COLORS.slate, fontFamily: FONT_MONO, marginTop: 2 }}>
                  {it.sub}
                </div>
              </div>
              {isHighlighted && (
                <div
                  style={{
                    background: COLORS.orange,
                    color: COLORS.white,
                    padding: '6px 12px',
                    borderRadius: 8,
                    fontSize: 13,
                    fontWeight: 800,
                    fontFamily: FONT_MONO,
                  }}
                >
                  TRICK POINT →
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
