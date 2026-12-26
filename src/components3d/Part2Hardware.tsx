import React, { useMemo } from 'react';
import * as THREE from 'three';
import { SpiralWoundGasket3D, WeldNeckFlange3D } from './FlangeHardware';

/** Helper: create a solid machined flat annular ring with subtle chamfered bevels (centered on X axis, facing +X/-X) */
function makeAnnularRingGeometry(innerR: number, outerR: number, thickness: number, bevel = 0.01): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.absarc(0, 0, outerR, 0, Math.PI * 2, false);
  const hole = new THREE.Path();
  hole.absarc(0, 0, innerR, 0, Math.PI * 2, true);
  shape.holes.push(hole);

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.01, thickness - bevel * 2),
    bevelEnabled: bevel > 0,
    bevelSegments: 2,
    steps: 1,
    bevelSize: bevel,
    bevelThickness: bevel,
    curveSegments: 64,
  });
  geom.center();
  // Rotate from XY-plane (extruded along Z) so ring axis aligns with X-axis (flange pipeline axis)
  geom.rotateY(Math.PI / 2);
  return geom;
}

/** Helper: draw curved stamped text along a circular arc on a 2D canvas */
function drawArcText(
  ctx: CanvasRenderingContext2D,
  text: string,
  cx: number,
  cy: number,
  radius: number,
  centerAngleRad: number,
  charStepRad: number,
  bottomArc = false
) {
  ctx.save();
  ctx.translate(cx, cy);
  const totalSpan = (text.length - 1) * charStepRad;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const theta = bottomArc
      ? centerAngleRad + totalSpan / 2 - i * charStepRad
      : centerAngleRad - totalSpan / 2 + i * charStepRad;
    ctx.save();
    ctx.rotate(theta);
    if (bottomArc) {
      ctx.translate(0, radius);
    } else {
      ctx.translate(0, -radius);
    }
    ctx.fillText(ch, 0, 0);
    ctx.restore();
  }
  ctx.restore();
}

/* -------------------------------------------------------------------------- */
/*  1. Hero Static Seal Flange + Gasket Compression 3D (S01)                  */
/* -------------------------------------------------------------------------- */
export const GasketStaticSealHero3D: React.FC<{ sealActive: boolean; gapOffset: number }> = ({
  sealActive,
  gapOffset,
}) => {
  return (
    <group>
      <WeldNeckFlange3D side="left" position={[-0.12 - gapOffset, 0, 0]} />
      <WeldNeckFlange3D side="right" position={[0.12 + gapOffset, 0, 0]} />
      <SpiralWoundGasket3D highlight={sealActive} />

      {/* Internal Process Fluid Core */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.66, 0.66, 5.2, 32]} />
        <meshStandardMaterial color="#0284C7" emissive="#38BDF8" emissiveIntensity={0.75} transparent opacity={0.5} />
      </mesh>

      {/* Static Seal Glowing Barrier Ring */}
      {sealActive && (
        <mesh rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[1.26, 0.065, 16, 48]} />
          <meshStandardMaterial color="#10B981" emissive="#10B981" emissiveIntensity={1.35} />
        </mesh>
      )}
    </group>
  );
};

/* -------------------------------------------------------------------------- */
/*  2. 3 ASME Gasket Categories 3D Showcase (S02)                             */
/* -------------------------------------------------------------------------- */
export const ThreeGasketTypes3D: React.FC<{ activeType: 1 | 2 | 3 }> = ({ activeType }) => {
  const fullFaceSheetGeom = useMemo(() => {
    const shape = new THREE.Shape();
    shape.absarc(0, 0, 1.62, 0, Math.PI * 2, false);

    // Center pipe bore hole
    const bore = new THREE.Path();
    bore.absarc(0, 0, 0.78, 0, Math.PI * 2, true);
    shape.holes.push(bore);

    // 8 punched bolt holes
    for (let i = 0; i < 8; i++) {
      const rad = (i * Math.PI) / 4;
      const hole = new THREE.Path();
      hole.absarc(Math.cos(rad) * 1.32, Math.sin(rad) * 1.32, 0.115, 0, Math.PI * 2, true);
      shape.holes.push(hole);
    }

    const geom = new THREE.ExtrudeGeometry(shape, {
      depth: 0.08,
      bevelEnabled: true,
      bevelSegments: 1,
      bevelSize: 0.006,
      bevelThickness: 0.006,
      curveSegments: 56,
    });
    geom.center();
    geom.rotateY(Math.PI / 2);
    return geom;
  }, []);

  const rtjOctagonalGeom = useMemo(() => {
    // Octagonal cross-section profile revolved around Y axis, then rotated to align with X axis
    const rMid = 1.24;
    const hw = 0.13; // half width
    const hh = 0.17; // half radial height
    const ch = 0.055; // chamfer
    const pts = [
      new THREE.Vector2(rMid - hh + ch, -hw),
      new THREE.Vector2(rMid + hh - ch, -hw),
      new THREE.Vector2(rMid + hh, -hw + ch),
      new THREE.Vector2(rMid + hh, hw - ch),
      new THREE.Vector2(rMid + hh - ch, hw),
      new THREE.Vector2(rMid - hh + ch, hw),
      new THREE.Vector2(rMid - hh, hw - ch),
      new THREE.Vector2(rMid - hh, -hw + ch),
      new THREE.Vector2(rMid - hh + ch, -hw),
    ];
    const geom = new THREE.LatheGeometry(pts, 64);
    geom.rotateZ(Math.PI / 2);
    return geom;
  }, []);

  return (
    <group rotation={[0.16, -0.26, 0]}>
      {activeType === 1 && (
        /* 1. Non-Metallic Full-Face Sheet Gasket (ASME B16.21 - Blue Aramid/PTFE Fiber) */
        <mesh geometry={fullFaceSheetGeom}>
          <meshStandardMaterial color="#0284C7" roughness={0.58} metalness={0.12} />
        </mesh>
      )}

      {activeType === 2 && (
        /* 2. Semi-Metallic Spiral Wound Gasket (ASME B16.20) */
        <group scale={[1.22, 1.22, 1.22]}>
          <SpiralWoundGasket3D highlight />
        </group>
      )}

      {activeType === 3 && (
        /* 3. Metallic Ring Type Joint / RTJ Octagonal Solid Ring (ASME B16.20) */
        <mesh geometry={rtjOctagonalGeom}>
          <meshStandardMaterial
            color="#E2E8F0"
            metalness={0.94}
            roughness={0.16}
            emissive="#F97316"
            emissiveIntensity={0.24}
          />
        </mesh>
      )}
    </group>
  );
};

/* -------------------------------------------------------------------------- */
/*  3. Spiral Wound Gasket 3-Ring Exploded Anatomy 3D (S03)                   */
/* -------------------------------------------------------------------------- */
export const SpwExplodedAnatomy3D: React.FC<{
  activePart: 'inner' | 'winding' | 'outer';
  spread: number;
}> = ({ activePart, spread }) => {
  const innerRingGeom = useMemo(() => makeAnnularRingGeometry(0.68, 0.89, 0.11, 0.01), []);
  const windingCoreGeom = useMemo(() => makeAnnularRingGeometry(0.91, 1.25, 0.15, 0.01), []);
  const outerRingGeom = useMemo(() => makeAnnularRingGeometry(1.27, 1.66, 0.11, 0.01), []);

  return (
    <group rotation={[0.16, -0.28, 0]}>
      {/* 1. Inner Ring (SS316L — Left -X) */}
      <group position={[-spread * 1.25, 0, 0]}>
        <mesh geometry={innerRingGeom}>
          <meshStandardMaterial
            color="#E2E8F0"
            metalness={0.92}
            roughness={0.18}
            emissive={activePart === 'inner' ? '#38BDF8' : '#000000'}
            emissiveIntensity={activePart === 'inner' ? 0.85 : 0}
          />
        </mesh>
      </group>

      {/* 2. Winding Element + Filler Hoop (Center 0) */}
      <group position={[0, 0, 0]}>
        <mesh geometry={windingCoreGeom}>
          <meshStandardMaterial
            color="#475569"
            metalness={0.62}
            roughness={0.42}
            emissive={activePart === 'winding' ? '#F97316' : '#000000'}
            emissiveIntensity={activePart === 'winding' ? 0.55 : 0}
          />
        </mesh>
        {/* Alternating V-wound Stainless & Graphite concentric spiral ridges on both faces */}
        {[0.95, 1.01, 1.07, 1.13, 1.19].map((r, idx) => (
          <group key={r}>
            <mesh position={[0.076, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
              <torusGeometry args={[r, 0.016, 12, 56]} />
              <meshStandardMaterial
                color={idx % 2 === 0 ? '#F1F5F9' : '#1E293B'}
                metalness={idx % 2 === 0 ? 0.92 : 0.2}
                roughness={idx % 2 === 0 ? 0.18 : 0.8}
                emissive={activePart === 'winding' ? '#F97316' : '#000000'}
                emissiveIntensity={activePart === 'winding' ? (idx % 2 === 0 ? 0.75 : 0.25) : 0}
              />
            </mesh>
            <mesh position={[-0.076, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
              <torusGeometry args={[r, 0.016, 12, 56]} />
              <meshStandardMaterial
                color={idx % 2 === 0 ? '#F1F5F9' : '#1E293B'}
                metalness={idx % 2 === 0 ? 0.92 : 0.2}
                roughness={idx % 2 === 0 ? 0.18 : 0.8}
              />
            </mesh>
          </group>
        ))}
      </group>

      {/* 3. Outer Centering Ring (Right +X) */}
      <group position={[spread * 1.25, 0, 0]}>
        <mesh geometry={outerRingGeom}>
          <meshStandardMaterial
            color="#CBD5E1"
            metalness={0.86}
            roughness={0.24}
            emissive={activePart === 'outer' ? '#10B981' : '#000000'}
            emissiveIntensity={activePart === 'outer' ? 0.65 : 0}
          />
        </mesh>
        {/* Emerald-green ASME B16.20 OD color band around the outer rim */}
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[1.666, 1.666, 0.105, 64, 1, true]} />
          <meshStandardMaterial
            color="#10B981"
            metalness={0.35}
            roughness={0.35}
            emissive={activePart === 'outer' ? '#10B981' : '#000000'}
            emissiveIntensity={activePart === 'outer' ? 0.75 : 0.15}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>
    </group>
  );
};

/* -------------------------------------------------------------------------- */
/*  4. SPW Stamped Face & Rim Color Coding 3D (S04 & S05)                     */
/* -------------------------------------------------------------------------- */
export const SpwStampedAndColor3D: React.FC<{
  mode: 'stamping' | 'color_code';
  highlightId?: boolean;
  highlightOd?: boolean;
  showRatingSpots?: boolean;
}> = ({ mode, highlightId = false, highlightOd = false, showRatingSpots = false }) => {
  const outerBodyGeom = useMemo(
    () => makeAnnularRingGeometry(1.22, 1.675, mode === 'color_code' ? 0.28 : 0.21, 0.008),
    [mode]
  );
  const windingBodyGeom = useMemo(() => makeAnnularRingGeometry(0.91, 1.21, 0.24, 0.008), []);
  const innerBodyGeom = useMemo(() => makeAnnularRingGeometry(0.68, 0.9, 0.19, 0.008), []);

  // Polar-curved stamped text texture mapped onto a 3.36 x 3.36 plane (1.68 radius = 504 px)
  const faceTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.clearRect(0, 0, 1024, 1024);

      // Brushed metallic Outer Ring annulus (r = 368..500 px => 1.23..1.67 world units)
      ctx.save();
      ctx.beginPath();
      ctx.arc(512, 512, 500, 0, Math.PI * 2);
      ctx.arc(512, 512, 368, 0, Math.PI * 2, true);
      const grad = ctx.createLinearGradient(0, 0, 1024, 1024);
      grad.addColorStop(0, '#E2E8F0');
      grad.addColorStop(0.5, '#CBD5E1');
      grad.addColorStop(1, '#94A3B8');
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.restore();

      // Inner Ring metallic annulus (r = 206..270 px => 0.69..0.90 world units)
      ctx.save();
      ctx.beginPath();
      ctx.arc(512, 512, 270, 0, Math.PI * 2);
      ctx.arc(512, 512, 206, 0, Math.PI * 2, true);
      ctx.fillStyle = '#E2E8F0';
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = '#0F172A';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      // Radially curved Outer Ring Stamping (Top & Bottom arcs at r = 434 px)
      ctx.font = 'bold 31px monospace';
      drawArcText(ctx, '★ GC-MFG • 4" 150# • ASME B16.20', 512, 512, 434, 0, 0.052, false);
      drawArcText(ctx, 'OR: CS • WINDING: 316L / PTFE', 512, 512, 434, 0, 0.052, true);

      // Radially curved Inner Ring Stamping (Top & Bottom arcs at r = 238 px)
      ctx.font = 'bold 23px monospace';
      drawArcText(ctx, 'IR: SS316L', 512, 512, 238, 0, 0.082, false);
      drawArcText(ctx, 'SS316L', 512, 512, 238, 0, 0.085, true);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.anisotropy = 8;
    tex.needsUpdate = true;
    return tex;
  }, []);

  // OD Rim Color-Code Texture: Green continuous (316L) + White stripes (PTFE) + 4 Blue corners (150#)
  const rimColorTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      // 1. Continuous Winding Metal Color = Vivid Emerald Green (SS316L)
      ctx.fillStyle = '#10B981';
      ctx.fillRect(0, 0, 1024, 128);

      // 2. Periodic White Filler Stripes (PTFE) — 4 crisp ASME B16.20 bands at 90 deg intervals
      ctx.fillStyle = '#FFFFFF';
      for (let x = 36; x < 1024; x += 256) {
        ctx.fillRect(x, 0, 34, 128);
      }

      // 3. 4-Corner GCWI Pressure Rating Spray Patches (Royal Blue = 150#) at 90 deg intervals
      if (showRatingSpots) {
        for (let x = 136; x < 1024; x += 256) {
          ctx.fillStyle = '#1D4ED8';
          ctx.fillRect(x, 0, 74, 128);
          ctx.fillStyle = '#3B82F6';
          ctx.fillRect(x + 8, 10, 58, 108);
        }
      }
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.anisotropy = 8;
    tex.needsUpdate = true;
    return tex;
  }, [showRatingSpots]);

  const faceOffset = mode === 'color_code' ? 0.143 : 0.108;

  return (
    <group rotation={mode === 'stamping' ? [0.06, -0.18, 0] : [0.24, 0.72, 0]}>
      {/* Solid Machined Outer Centering Ring Body */}
      <mesh geometry={outerBodyGeom}>
        <meshStandardMaterial color="#CBD5E1" metalness={0.84} roughness={0.25} />
      </mesh>

      {/* Outer Centering Ring Cylindrical OD Rim (Color Code or Brushed Steel — r=1.692 clears 1.683 bevel!) */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[1.692, 1.692, mode === 'color_code' ? 0.278 : 0.208, 72, 1, true]} />
        <meshStandardMaterial
          map={mode === 'color_code' ? rimColorTexture : undefined}
          emissiveMap={mode === 'color_code' ? rimColorTexture : undefined}
          color={mode === 'color_code' ? '#FFFFFF' : '#94A3B8'}
          metalness={mode === 'color_code' ? 0.15 : 0.85}
          roughness={mode === 'color_code' ? 0.32 : 0.28}
          emissive={mode === 'color_code' ? '#FFFFFF' : '#000000'}
          emissiveIntensity={mode === 'color_code' ? 0.52 : 0}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Stamped Outer + Inner Ring Front & Back Faces */}
      <mesh position={[faceOffset, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[3.36, 3.36]} />
        <meshStandardMaterial map={faceTexture} transparent metalness={0.62} roughness={0.32} />
      </mesh>
      <mesh position={[-faceOffset, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[3.36, 3.36]} />
        <meshStandardMaterial map={faceTexture} transparent metalness={0.62} roughness={0.32} />
      </mesh>

      {/* Solid Spiral Winding Hoop + Concentric V-Ridges */}
      <mesh geometry={windingBodyGeom}>
        <meshStandardMaterial color="#334155" metalness={0.55} roughness={0.48} />
      </mesh>
      {[0.96, 1.03, 1.1, 1.17].map((r, idx) => (
        <mesh key={r} position={[0.122, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[r, 0.015, 12, 56]} />
          <meshStandardMaterial
            color={idx % 2 === 0 ? '#E2E8F0' : '#1E293B'}
            metalness={idx % 2 === 0 ? 0.9 : 0.25}
            roughness={idx % 2 === 0 ? 0.2 : 0.78}
          />
        </mesh>
      ))}

      {/* Solid Inner Ring (SS316L) */}
      <mesh geometry={innerBodyGeom}>
        <meshStandardMaterial
          color="#E2E8F0"
          metalness={0.92}
          roughness={0.18}
          emissive={highlightId ? '#F97316' : '#000000'}
          emissiveIntensity={highlightId ? 0.95 : 0}
        />
      </mesh>

      {/* Highlight Halo for Inner Ring Stamping (cleanly on inner bore edge r = 0.68) */}
      {highlightId && (
        <mesh position={[0.115, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.68, 0.028, 12, 56]} />
          <meshStandardMaterial color="#F97316" emissive="#F97316" emissiveIntensity={1.3} />
        </mesh>
      )}

      {/* Highlight Framing Halos for Outer Ring Stamping (at inner & outer boundaries so text stays 100% unobstructed!) */}
      {highlightOd && (
        <>
          <mesh position={[0.116, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[1.68, 0.028, 12, 64]} />
            <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={1.25} />
          </mesh>
          <mesh position={[0.116, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[1.22, 0.024, 12, 64]} />
            <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={1.15} />
          </mesh>
        </>
      )}
    </group>
  );
};

/* -------------------------------------------------------------------------- */
/*  5. Kamprofile Gasket Cutaway (Serrated Core + Graphite Layers) (S06)      */
/* -------------------------------------------------------------------------- */
export const KamprofileCutaway3D: React.FC<{ explodeLayer: number }> = ({ explodeLayer }) => {
  const metalCoreGeom = useMemo(() => makeAnnularRingGeometry(0.84, 1.52, 0.14, 0.01), []);
  const outerGuideGeom = useMemo(() => makeAnnularRingGeometry(1.52, 1.66, 0.09, 0.006), []);
  const backGraphiteGeom = useMemo(() => makeAnnularRingGeometry(0.86, 1.5, 0.045, 0.004), []);

  // 235-degree cutaway front Graphite/PTFE facing layer so concentric V-serrations stay clearly visible
  const frontCutawayGeom = useMemo(() => {
    const startA = 0.35;
    const endA = startA + Math.PI * 1.32;
    const shape = new THREE.Shape();
    shape.absarc(0, 0, 1.5, startA, endA, false);
    shape.lineTo(Math.cos(endA) * 0.86, Math.sin(endA) * 0.86);
    shape.absarc(0, 0, 0.86, endA, startA, true);
    shape.closePath();

    const geom = new THREE.ExtrudeGeometry(shape, {
      depth: 0.042,
      bevelEnabled: true,
      bevelSegments: 1,
      bevelSize: 0.004,
      bevelThickness: 0.004,
      curveSegments: 56,
    });
    geom.translate(0, 0, -0.021);
    geom.rotateY(Math.PI / 2);
    return geom;
  }, []);

  return (
    <group rotation={[0.18, -0.32, 0]}>
      {/* Back Soft Graphite Facing Skin (-X) */}
      <mesh position={[-0.12 - explodeLayer * 0.34, 0, 0]} geometry={backGraphiteGeom}>
        <meshStandardMaterial color="#64748B" metalness={0.38} roughness={0.52} />
      </mesh>

      {/* Solid Machined Serrated Metal Core + Integral Outer Guide Ring */}
      <mesh geometry={metalCoreGeom}>
        <meshStandardMaterial color="#E2E8F0" metalness={0.92} roughness={0.16} />
      </mesh>
      <mesh geometry={outerGuideGeom}>
        <meshStandardMaterial color="#94A3B8" metalness={0.85} roughness={0.24} />
      </mesh>

      {/* 7 Precision Concentric Serrated V-Groove Ridges (ร่องฟันปลา) on Front & Back */}
      {[0.9, 0.99, 1.08, 1.17, 1.26, 1.35, 1.44].map((r) => (
        <group key={r}>
          <mesh position={[0.074, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[r, 0.021, 6, 64]} />
            <meshStandardMaterial
              color="#FDBA74"
              metalness={0.9}
              roughness={0.18}
              emissive="#F97316"
              emissiveIntensity={0.42}
            />
          </mesh>
          <mesh position={[-0.074, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[r, 0.021, 6, 64]} />
            <meshStandardMaterial color="#CBD5E1" metalness={0.9} roughness={0.2} />
          </mesh>
        </group>
      ))}

      {/* Front Cutaway Soft Graphite / PTFE Facing Skin (+X) */}
      <mesh position={[0.14 + explodeLayer * 0.42, 0, 0]} geometry={frontCutawayGeom}>
        <meshStandardMaterial
          color="#94A3B8"
          metalness={0.32}
          roughness={0.48}
          emissive="#38BDF8"
          emissiveIntensity={0.08}
        />
      </mesh>
    </group>
  );
};

/* -------------------------------------------------------------------------- */
/*  6. Good Single Gasket vs Prohibited Double Gasket 3D (S07)                */
/* -------------------------------------------------------------------------- */
export const GasketConditionCompare3D: React.FC<{ showDoubleDanger: boolean }> = ({ showDoubleDanger }) => {
  return (
    <group>
      {/* Top: Clean Single New SPW Gasket */}
      <group position={[0, 0.95, 0]} rotation={[0.18, -0.25, 0]} scale={[0.78, 0.78, 0.78]}>
        <SpiralWoundGasket3D highlight />
      </group>

      {/* Bottom: Prohibited Double Stacked / Crushed Old Gaskets */}
      <group position={[0, -0.95, 0]} rotation={[0.18, -0.25, 0]} scale={[0.78, 0.78, 0.78]}>
        <mesh position={[-0.1, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[1.25, 0.14, 14, 48]} />
          <meshStandardMaterial
            color={showDoubleDanger ? '#EF4444' : '#64748B'}
            emissive={showDoubleDanger ? '#EF4444' : '#000000'}
            emissiveIntensity={showDoubleDanger ? 0.85 : 0}
            roughness={0.65}
          />
        </mesh>
        <mesh position={[0.1, 0.08, 0]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[1.25, 0.14, 14, 48]} />
          <meshStandardMaterial
            color={showDoubleDanger ? '#DC2626' : '#475569'}
            emissive={showDoubleDanger ? '#EF4444' : '#000000'}
            emissiveIntensity={showDoubleDanger ? 0.85 : 0}
            roughness={0.65}
          />
        </mesh>
      </group>
    </group>
  );
};

/* -------------------------------------------------------------------------- */
/*  7. Joint Checker Flashlight & Mirror OD Clearance Check 3D (S08 & S09)    */
/* -------------------------------------------------------------------------- */
export const JointCheckerGasketInspect3D: React.FC<{
  showBeam: boolean;
  passed: boolean;
}> = ({ showBeam, passed }) => {
  const boltAngles = [0, 45, 90, 135, 180, 225, 270, 315];

  const rimColorTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#10B981';
      ctx.fillRect(0, 0, 512, 64);
      ctx.fillStyle = '#FFFFFF';
      for (let x = 20; x < 512; x += 64) {
        ctx.fillRect(x, 0, 12, 64);
      }
      ctx.fillStyle = '#2563EB';
      for (let x = 44; x < 512; x += 128) {
        ctx.fillRect(x, 6, 28, 52);
      }
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.needsUpdate = true;
    return tex;
  }, []);

  return (
    <group>
      {/* Realistic PBR Steel Flanges with visible inspection gap */}
      <WeldNeckFlange3D side="left" position={[-0.15, 0, 0]} steelColor="#8FA3B8" />
      <WeldNeckFlange3D side="right" position={[0.15, 0, 0]} steelColor="#7CC4FA" />

      {/* Single Properly Centered Color-Coded SPW Gasket inside Flange Gap */}
      <SpiralWoundGasket3D highlight={showBeam || passed} />
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[1.29, 1.29, 0.14, 56, 1, true]} />
        <meshStandardMaterial
          map={rimColorTexture}
          metalness={0.25}
          roughness={0.35}
          emissive={passed ? '#10B981' : '#38BDF8'}
          emissiveIntensity={passed ? 0.55 : 0.2}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* 8 Stud Bolts + Hex Nuts cleanly clearing Gasket OD (r = 1.44 > 1.29) */}
      {boltAngles.map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const y = Math.cos(rad) * 1.44;
        const z = Math.sin(rad) * 1.44;
        return (
          <group key={deg} position={[0, y, z]}>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.088, 0.088, 1.42, 16]} />
              <meshStandardMaterial color="#CBD5E1" metalness={0.88} roughness={0.22} />
            </mesh>
            <mesh position={[-0.48, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.15, 0.15, 0.18, 6]} />
              <meshStandardMaterial color="#E2E8F0" metalness={0.9} roughness={0.2} />
            </mesh>
            <mesh position={[0.48, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.15, 0.15, 0.18, 6]} />
              <meshStandardMaterial color="#E2E8F0" metalness={0.9} roughness={0.2} />
            </mesh>
          </group>
        );
      })}

      {/* 3D Handheld Flashlight + Light Cone & Telescoping Inspection Mirror (remains visible on PASSED!) */}
      {showBeam && (
        <>
          {/* Handheld LED Flashlight Body */}
          <group position={[0, 1.55, 1.72]} rotation={[-0.82, 0, 0]}>
            <mesh position={[0, 0.38, 0]}>
              <cylinderGeometry args={[0.12, 0.14, 0.65, 24]} />
              <meshStandardMaterial color="#1E293B" metalness={0.8} roughness={0.28} />
            </mesh>
            <mesh position={[0, 0.02, 0]}>
              <cylinderGeometry args={[0.17, 0.13, 0.16, 24]} />
              <meshStandardMaterial
                color={passed ? '#10B981' : '#F59E0B'}
                emissive={passed ? '#10B981' : '#F59E0B'}
                emissiveIntensity={0.85}
                metalness={0.6}
                roughness={0.3}
              />
            </mesh>
          </group>

          {/* Warm Inspection Light Beam Cone into Flange Gap */}
          <mesh position={[0, 0.88, 1.05]} rotation={[-0.82, 0, 0]}>
            <coneGeometry args={[0.46, 1.45, 28, 1, true]} />
            <meshStandardMaterial
              color={passed ? '#A7F3D0' : '#FEF08A'}
              emissive={passed ? '#34D399' : '#FDE047'}
              emissiveIntensity={1.1}
              transparent
              opacity={0.32}
              side={THREE.DoubleSide}
            />
          </mesh>

          {/* Telescoping Inspection Mirror Stem + Angled Mirror Disc */}
          <group position={[0, -1.42, 1.22]}>
            <mesh position={[0.25, -0.35, 0.35]} rotation={[0.65, 0, -0.45]}>
              <cylinderGeometry args={[0.03, 0.03, 1.05, 12]} />
              <meshStandardMaterial color="#E2E8F0" metalness={0.92} roughness={0.15} />
            </mesh>
            <mesh rotation={[-0.62, 0, 0]}>
              <cylinderGeometry args={[0.38, 0.38, 0.04, 32]} />
              <meshStandardMaterial
                color="#E0F2FE"
                metalness={0.95}
                roughness={0.06}
                emissive={passed ? '#10B981' : '#38BDF8'}
                emissiveIntensity={0.55}
              />
            </mesh>
          </group>
        </>
      )}

      {/* Glowing Emerald Verification Halo when Item 2 Gasket Check Passes */}
      {passed && (
        <mesh rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[1.92, 0.045, 14, 64]} />
          <meshStandardMaterial color="#10B981" emissive="#10B981" emissiveIntensity={1.35} />
        </mesh>
      )}
    </group>
  );
};
