import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONT_MONO, FONT_SANS } from '../theme';

/* -------------------------------------------------------------------------- */
/*  S02: Historical Case Studies (E-1606 & GC4TA2019)                         */
/* -------------------------------------------------------------------------- */
export const CaseStudyBoard: React.FC<{ case1Frame?: number; case2Frame?: number }> = ({
  case1Frame = 360,
  case2Frame = 660,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const c1 = spring({ frame: frame - case1Frame, fps, config: { damping: 16 } });
  const c2 = spring({ frame: frame - case2Frame, fps, config: { damping: 16 } });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22, fontFamily: FONT_SANS }}>
      {/* Case 1 */}
      <div
        style={{
          background: COLORS.white,
          borderRadius: 20,
          border: `2px solid ${COLORS.red}`,
          boxShadow: '0 18px 40px rgba(239, 68, 68, 0.12)',
          overflow: 'hidden',
          opacity: c1,
          transform: `translateY(${(1 - c1) * 24}px)`,
        }}
      >
        <div style={{ background: '#991B1B', color: COLORS.white, padding: '14px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 20, fontWeight: 800 }}>CASE 01 • Heat Exchanger E-1606</span>
          <span style={{ fontFamily: FONT_MONO, fontSize: 14, background: 'rgba(255,255,255,0.16)', padding: '4px 12px', borderRadius: 8 }}>11 OCT 2018</span>
        </div>
        <div style={{ padding: '20px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 20 }}>
          <div style={{ fontSize: 18, color: COLORS.navy, lineHeight: 1.55, paddingTop: 4, paddingBottom: 4 }}>
            สารทำความเย็น <strong>Ethylene รั่วไหล</strong> บริเวณ Rear Channel Cover (ทิศเหนือ) ที่ความดันใช้งาน{' '}
            <strong style={{ fontFamily: FONT_MONO, color: COLORS.blue }}>25 kg/cm²</strong>
          </div>
          <div style={{ background: COLORS.redSoft, border: `2px solid ${COLORS.red}`, borderRadius: 14, padding: '12px 20px', textAlign: 'right', flexShrink: 0 }}>
            <div style={{ fontSize: 12, fontWeight: 800, color: '#991B1B', fontFamily: FONT_MONO }}>OPPORTUNITY LOSS</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: '#DC2626', fontFamily: FONT_MONO }}>5.71 ล้านบาท</div>
          </div>
        </div>
      </div>

      {/* Case 2 */}
      <div
        style={{
          background: COLORS.white,
          borderRadius: 20,
          border: `2px solid ${COLORS.orange}`,
          boxShadow: '0 18px 40px rgba(249, 115, 22, 0.12)',
          overflow: 'hidden',
          opacity: c2,
          transform: `translateY(${(1 - c2) * 24}px)`,
        }}
      >
        <div style={{ background: '#9A3412', color: COLORS.white, padding: '14px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 20, fontWeight: 800 }}>CASE 02 • GC4TA2019 (4&quot; Tie-In Line)</span>
          <span style={{ fontFamily: FONT_MONO, fontSize: 14, background: 'rgba(255,255,255,0.16)', padding: '4px 12px', borderRadius: 8 }}>19 SEP 2019</span>
        </div>
        <div style={{ padding: '20px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 20 }}>
          <div style={{ fontSize: 18, color: COLORS.navy, lineHeight: 1.55, paddingTop: 4, paddingBottom: 4 }}>
            ไฮโดรคาร์บอนรั่วอัตรา <strong style={{ fontFamily: FONT_MONO }}>1.35 t/h</strong> (10 นาที ={' '}
            <strong style={{ color: '#DC2626' }}>226 kg • LOPC Tier 2</strong>) สาเหตุจากติดตั้งปะเก็นชั่วคราวผิดและขันโบลต์ไม่แน่นครบ
          </div>
          <div style={{ background: COLORS.orangeSoft, border: `2px solid ${COLORS.orange}`, borderRadius: 14, padding: '12px 20px', textAlign: 'right', flexShrink: 0 }}>
            <div style={{ fontSize: 12, fontWeight: 800, color: '#9A3412', fontFamily: FONT_MONO }}>OPPORTUNITY LOSS</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: '#EA580C', fontFamily: FONT_MONO }}>3.50 ล้านบาท</div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  S03: Zero Leak Roadmap (4 Steps) + 3 Key Roles + 5 Core Topics            */
/* -------------------------------------------------------------------------- */
export const RoadmapRolesBoard: React.FC<{
  stepFrames?: [number, number, number, number];
  rolesFrame?: number;
  topicsFrame?: number;
}> = ({
  stepFrames = [150, 210, 300, 370],
  rolesFrame = 500,
  topicsFrame = 700,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rolesIn = spring({ frame: frame - rolesFrame, fps, config: { damping: 16 } });
  const topicsIn = spring({ frame: frame - topicsFrame, fps, config: { damping: 16 } });

  const steps = [
    { no: '01', title: 'UP Skill', desc: 'ยกระดับทักษะช่างและผู้ตรวจ', color: COLORS.blue },
    { no: '02', title: 'Reduce Fail', desc: 'ลดข้อผิดพลาดในการประกอบ', color: '#0EA5E9' },
    { no: '03', title: 'Flange Assurance', desc: 'เสริมความเชื่อมั่นระบบตรวจสอบ', color: COLORS.orange },
    { no: '04', title: 'ZERO LEAK', desc: 'เป้าหมายสูงสุด ปลอดภัยไร้การรั่ว', color: COLORS.green },
  ];

  const roles = ['Contractor Flange Assembly', 'Contractor QA / QC', 'Joint Checker'];
  const topics = ['1. Alignment', '2. Gasket', '3. Fasteners', '4. Tightening', '5. Check Sheet'];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 26, fontFamily: FONT_SANS }}>
      {/* 4-Step Roadmap */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
        {steps.map((st, idx) => {
          const s = spring({ frame: frame - stepFrames[idx], fps, config: { damping: 15 } });
          return (
            <div
              key={st.no}
              style={{
                background: idx === 3 ? COLORS.greenSoft : COLORS.white,
                borderRadius: 18,
                border: `2.5px solid ${st.color}`,
                padding: '22px 20px',
                boxShadow: '0 14px 30px rgba(15, 23, 42, 0.08)',
                opacity: s,
                transform: `translateY(${(1 - s) * 24}px)`,
              }}
            >
              <div style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 800, color: st.color }}>STEP {st.no}</div>
              <div style={{ fontSize: 25, fontWeight: 800, color: COLORS.navy, marginTop: 6 }}>{st.title}</div>
              <div style={{ fontSize: 16, color: COLORS.slate, marginTop: 6, lineHeight: 1.5, paddingTop: 4, paddingBottom: 4 }}>{st.desc}</div>
            </div>
          );
        })}
      </div>

      {/* Bottom: 3 Key Persons + 5 Core Topics */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.25fr', gap: 24 }}>
        <div style={{ background: COLORS.white, borderRadius: 18, border: `2px solid ${COLORS.border}`, padding: '22px 26px', opacity: rolesIn, transform: `translateY(${(1 - rolesIn) * 20}px)` }}>
          <div style={{ fontFamily: FONT_MONO, fontSize: 14, fontWeight: 800, color: COLORS.blue, marginBottom: 14 }}>
            KEY PERSONS (3 ROLES)
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {roles.map((r, i) => (
              <div key={r} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '12px 16px', borderRadius: 12, background: '#F8FAFC', border: `1px solid ${COLORS.border}` }}>
                <span style={{ width: 32, height: 32, borderRadius: 8, background: COLORS.navyDark, color: COLORS.blueBright, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_MONO, fontWeight: 800 }}>
                  {i + 1}
                </span>
                <span style={{ fontSize: 19, fontWeight: 700, color: COLORS.navy }}>{r}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ background: COLORS.navyDark, borderRadius: 18, padding: '22px 26px', color: COLORS.white, opacity: topicsIn, transform: `translateY(${(1 - topicsIn) * 20}px)` }}>
          <div style={{ fontFamily: FONT_MONO, fontSize: 14, fontWeight: 800, color: COLORS.orange, marginBottom: 14 }}>
            5 CORE MODULES • JOINT INTEGRITY SYSTEM
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            {topics.map((t) => (
              <div
                key={t}
                style={{
                  background: 'rgba(56, 189, 248, 0.14)',
                  border: '1.5px solid rgba(56, 189, 248, 0.45)',
                  color: '#E0F2FE',
                  padding: '12px 20px',
                  borderRadius: 12,
                  fontSize: 19,
                  fontWeight: 700,
                }}
              >
                {t}
              </div>
            ))}
          </div>
          <div style={{ marginTop: 22, fontSize: 17, color: '#94A3B8', lineHeight: 1.55, paddingTop: 4, paddingBottom: 4 }}>
            ทุกตำแหน่งทำงานเชื่อมโยงกันตามเกณฑ์มาตรฐาน <strong style={{ color: COLORS.white }}>ASME PCC-1</strong> เพื่อป้องกันการรั่วไหลตั้งแต่ก่อนประกอบจนถึงขั้นตอนขันทอร์ก
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  S04: ASME B16.5 vs ASME B16.47 (Series A / Series B)                      */
/* -------------------------------------------------------------------------- */
export const StandardsCompareBoard: React.FC<{
  b165Frame?: number;
  b1647Frame?: number;
  seriesFrame?: number;
}> = ({ b165Frame = 200, b1647Frame = 470, seriesFrame = 670 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s1 = spring({ frame: frame - b165Frame, fps, config: { damping: 16 } });
  const s2 = spring({ frame: frame - b1647Frame, fps, config: { damping: 16 } });
  const sAB = spring({ frame: frame - seriesFrame, fps, config: { damping: 16 } });

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28, fontFamily: FONT_SANS }}>
      {/* ASME B16.5 */}
      <div style={{ background: COLORS.white, borderRadius: 20, border: `2.5px solid ${COLORS.blue}`, overflow: 'hidden', opacity: s1, transform: `translateY(${(1 - s1) * 24}px)` }}>
        <div style={{ background: COLORS.navyDark, color: COLORS.white, padding: '22px 28px' }}>
          <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: COLORS.blueBright, fontWeight: 700 }}>STANDARD 01 • SMALL &amp; MEDIUM BORE</div>
          <div style={{ fontSize: 34, fontWeight: 800, marginTop: 4, fontFamily: FONT_MONO }}>ASME B16.5</div>
        </div>
        <div style={{ padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ fontSize: 20, fontWeight: 700, color: COLORS.navy }}>Pipe Flanges and Flanged Fittings</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <div style={{ background: COLORS.blueSoft, padding: '16px', borderRadius: 12 }}>
              <div style={{ fontSize: 13, fontWeight: 800, color: COLORS.blue, fontFamily: FONT_MONO }}>PIPE SIZE (NPS)</div>
              <div style={{ fontSize: 28, fontWeight: 800, color: COLORS.navy, fontFamily: FONT_MONO, marginTop: 4 }}>½&quot; – 24&quot;</div>
            </div>
            <div style={{ background: '#F8FAFC', padding: '16px', borderRadius: 12, border: `1px solid ${COLORS.border}` }}>
              <div style={{ fontSize: 13, fontWeight: 800, color: COLORS.slate, fontFamily: FONT_MONO }}>CLASS RATINGS</div>
              <div style={{ fontSize: 18, fontWeight: 800, color: COLORS.navy, fontFamily: FONT_MONO, marginTop: 6 }}>150, 300, 400, 600, 900, 1500, 2500</div>
            </div>
          </div>
          <div style={{ fontSize: 17, color: COLORS.slate, lineHeight: 1.55, paddingTop: 4, paddingBottom: 4 }}>
            ครอบคลุมท่อกระบวนการผลิตส่วนใหญ่ในโรงกลั่นและปิโตรเคมี ทั้งระบบนิ้วและเมตริก
          </div>
        </div>
      </div>

      {/* ASME B16.47 */}
      <div style={{ background: COLORS.white, borderRadius: 20, border: `2.5px solid ${COLORS.orange}`, overflow: 'hidden', opacity: s2, transform: `translateY(${(1 - s2) * 24}px)` }}>
        <div style={{ background: COLORS.navyDark, color: COLORS.white, padding: '22px 28px' }}>
          <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: '#FDBA74', fontWeight: 700 }}>STANDARD 02 • LARGE DIAMETER</div>
          <div style={{ fontSize: 34, fontWeight: 800, marginTop: 4, fontFamily: FONT_MONO }}>ASME B16.47</div>
        </div>
        <div style={{ padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ fontSize: 20, fontWeight: 700, color: COLORS.navy }}>Large Diameter Steel Flanges</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <div style={{ background: COLORS.orangeSoft, padding: '16px', borderRadius: 12 }}>
              <div style={{ fontSize: 13, fontWeight: 800, color: COLORS.orange, fontFamily: FONT_MONO }}>PIPE SIZE (NPS)</div>
              <div style={{ fontSize: 28, fontWeight: 800, color: COLORS.navy, fontFamily: FONT_MONO, marginTop: 4 }}>26&quot; – 60&quot;</div>
            </div>
            <div style={{ background: '#F8FAFC', padding: '16px', borderRadius: 12, border: `1px solid ${COLORS.border}` }}>
              <div style={{ fontSize: 13, fontWeight: 800, color: COLORS.slate, fontFamily: FONT_MONO }}>CLASS RATINGS</div>
              <div style={{ fontSize: 18, fontWeight: 800, color: COLORS.navy, fontFamily: FONT_MONO, marginTop: 6 }}>75, 150, 300, 400, 600, 900</div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, opacity: sAB, transform: `translateY(${(1 - sAB) * 14}px)` }}>
            <div style={{ background: '#F8FAFC', border: `1.5px solid ${COLORS.navy}`, borderRadius: 12, padding: '12px 14px' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 800, color: COLORS.navy, fontSize: 16 }}>SERIES A (MSS SP-44)</div>
              <div style={{ fontSize: 15, color: COLORS.slate, marginTop: 4, lineHeight: 1.48 }}>หนา แข็งแรง วงโบลต์ใหญ่ รูโบลต์น้อยกว่าแต่ขนาดโบลต์ใหญ่</div>
            </div>
            <div style={{ background: COLORS.orangeSoft, border: `1.5px solid ${COLORS.orange}`, borderRadius: 12, padding: '12px 14px' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 800, color: '#C2410C', fontSize: 16 }}>SERIES B (API 605)</div>
              <div style={{ fontSize: 15, color: '#9A3412', marginTop: 4, lineHeight: 1.48 }}>รูโบลต์จำนวนมากกว่า แต่ขนาดโบลต์เล็กกว่า น้ำหนักเบากว่า</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  S07: Stamped Flange Code Breakdown (7 Segments)                           */
/* -------------------------------------------------------------------------- */
export const FlangeCodeBoard: React.FC<{ tokenFrames?: number[] }> = ({
  tokenFrames = [550, 600, 640, 760, 820, 900, 970],
}) => {
  const frame = useCurrentFrame();
  let activeIdx = -1;
  for (let i = 0; i < tokenFrames.length; i++) {
    if (frame >= tokenFrames[i]) activeIdx = i;
  }

  const parts = [
    { token: 'MFG', label: '1. Manufacturer', desc: 'ตราหรือรหัสผู้ผลิตหน้าแปลน', color: '#64748B' },
    { token: '10"', label: '2. Size (NPS)', desc: 'ขนาดท่อระบุ 10 นิ้ว', color: COLORS.blue },
    { token: 'WN RTJ', label: '3. Type & Face', desc: 'Weld Neck + Ring Type Joint', color: COLORS.orange },
    { token: '900', label: '4. Class Rating', desc: 'ระดับความดัน Class 900#', color: '#EF4444' },
    { token: 'XS', label: '5. Schedule / Bore', desc: 'ความหนาท่อ Extra Strong', color: '#8B5CF6' },
    { token: 'B16.5', label: '6. Standard Code', desc: 'ผลิตตามมาตรฐาน ASME B16.5', color: COLORS.green },
    { token: 'B584 Gr.NO6625 ANNEALED', label: '7. Material & Heat', desc: 'เกรดวัสดุและกรรมวิธีอบชุบ', color: '#0284C7' },
  ];

  return (
    <div style={{ background: COLORS.white, borderRadius: 20, border: `2px solid ${COLORS.border}`, overflow: 'hidden', fontFamily: FONT_SANS }}>
      <div style={{ background: COLORS.navyDark, color: COLORS.white, padding: '20px 26px' }}>
        <div style={{ fontFamily: FONT_MONO, fontSize: 13, color: COLORS.blueBright, fontWeight: 700 }}>FLANGE RIM STAMPED MARKING</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 12 }}>
          {parts.map((p, i) => (
            <span
              key={p.token}
              style={{
                fontFamily: FONT_MONO,
                fontSize: 20,
                fontWeight: 800,
                padding: '6px 12px',
                borderRadius: 8,
                background: i === activeIdx ? p.color : 'rgba(255,255,255,0.10)',
                color: COLORS.white,
                border: `1.5px solid ${p.color}`,
              }}
            >
              {p.token}
            </span>
          ))}
        </div>
      </div>

      <div style={{ padding: '18px 24px 22px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {parts.map((p, i) => {
          const lit = i <= activeIdx;
          const cur = i === activeIdx;
          return (
            <div
              key={p.label}
              style={{
                padding: '12px 16px',
                borderRadius: 12,
                background: cur ? COLORS.orangeSoft : '#F8FAFC',
                border: cur ? `2px solid ${COLORS.orange}` : `1px solid ${COLORS.border}`,
                opacity: lit ? 1 : 0.45,
                gridColumn: i === 6 ? 'span 2' : undefined,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 800, fontSize: 16, color: COLORS.navy }}>{p.label}</span>
                <span style={{ fontFamily: FONT_MONO, fontWeight: 800, fontSize: 14, color: p.color }}>{p.token}</span>
              </div>
              <div style={{ fontSize: 15, color: COLORS.slate, marginTop: 3, paddingTop: 2, paddingBottom: 2 }}>{p.desc}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  S12: ASME PCC-1 Table 1 — Gasket Seating Roughness Requirement            */
/* -------------------------------------------------------------------------- */
export const RoughnessTableBoard: React.FC<{
  softFrame?: number;
  metalFrame?: number;
  defectFrame?: number;
}> = ({ softFrame = 210, metalFrame = 640, defectFrame = 900 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const defectIn = spring({ frame: frame - defectFrame, fps, config: { damping: 15 } });
  const rows = [
    { type: 'Spiral Wound Gasket', uin: '125 – 250 µin', um: '3.2 – 6.4 µm', hl: true, showAt: softFrame },
    { type: 'Flexible Graphite / PTFE / Soft Face', uin: '125 – 250 µin', um: '3.2 – 6.4 µm', hl: false, showAt: softFrame + 40 },
    { type: 'Soft Cut Sheet Gasket', uin: '125 – 250 µin', um: '3.2 – 6.4 µm', hl: false, showAt: softFrame + 80 },
    { type: 'Metal Jacketed Gasket', uin: '63 µin', um: '1.6 µm', hl: false, showAt: metalFrame },
    { type: 'Solid Metal Gasket (RTJ / Ring)', uin: '63 µin', um: '1.6 µm', hl: false, showAt: metalFrame + 45 },
  ];

  return (
    <div style={{ background: COLORS.white, borderRadius: 20, border: `2px solid ${COLORS.border}`, overflow: 'hidden', fontFamily: FONT_SANS, boxShadow: '0 20px 45px rgba(15,23,42,0.08)' }}>
      <div style={{ background: COLORS.navyDark, color: COLORS.white, padding: '18px 28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontFamily: FONT_MONO, fontSize: 13, color: COLORS.blueBright, fontWeight: 700 }}>ASME PCC-1 • TABLE 1</div>
          <div style={{ fontSize: 25, fontWeight: 800, marginTop: 2 }}>Gasket Seating Surface Roughness (Ra / AARH)</div>
        </div>
        <span style={{ background: 'rgba(249,115,22,0.2)', border: `1.5px solid ${COLORS.orange}`, color: '#FDBA74', padding: '6px 14px', borderRadius: 8, fontFamily: FONT_MONO, fontSize: 14, fontWeight: 700 }}>
          SURFACE FINISH
        </span>
      </div>

      <div style={{ padding: '20px 28px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.7fr 1fr 1fr', background: '#E2E8F0', padding: '12px 16px', borderRadius: '10px 10px 0 0', fontWeight: 800, fontSize: 16, color: COLORS.navy, fontFamily: FONT_MONO }}>
          <div>Gasket Type</div>
          <div>Roughness (µ inch)</div>
          <div>Roughness (µm)</div>
        </div>

        {rows.map((r, idx) => {
          const s = spring({ frame: frame - r.showAt, fps, config: { damping: 16 } });
          return (
            <div
              key={r.type}
              style={{
                display: 'grid',
                gridTemplateColumns: '1.7fr 1fr 1fr',
                padding: '15px 16px',
                borderBottom: '1px solid #E2E8F0',
                background: r.hl ? COLORS.orangeSoft : idx % 2 === 0 ? COLORS.white : '#F8FAFC',
                borderLeft: r.hl ? `5px solid ${COLORS.orange}` : '5px solid transparent',
                fontSize: 18,
                opacity: s,
                transform: `translateX(${(1 - s) * 16}px)`,
                alignItems: 'center',
              }}
            >
              <div style={{ fontWeight: r.hl ? 800 : 700, color: r.hl ? '#9A3412' : COLORS.navy }}>{r.type}</div>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 800, color: r.hl ? '#C2410C' : COLORS.blue }}>{r.uin}</div>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, color: COLORS.slate }}>{r.um}</div>
            </div>
          );
        })}

        <div style={{ marginTop: 18, background: COLORS.redSoft, border: `1.5px solid ${COLORS.red}`, borderRadius: 12, padding: '14px 18px', fontSize: 17, color: '#991B1B', fontWeight: 700, lineHeight: 1.5, paddingTop: 12, paddingBottom: 12, opacity: defectIn, transform: `translateY(${(1 - defectIn) * 16}px)` }}>
          ⚠ หากพบรอยหลุม (Pit/Dent) หรือรอยขีดข่วน (Scratch/Gouge) ลึกหรือกว้างเกินเกณฑ์ ASME PCC-1 → ห้ามใช้งาน ต้องส่งแก้ไขตามคำแนะนำของ Inspector
        </div>
      </div>
    </div>
  );
};
