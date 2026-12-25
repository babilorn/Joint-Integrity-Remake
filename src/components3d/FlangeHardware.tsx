import React from 'react';

/* -------------------------------------------------------------------------- */
/*  Industrial Studio Lighting & Grid Environment                             */
/* -------------------------------------------------------------------------- */
export const IndustrialStudio3D: React.FC = () => {
  return (
    <>
      <color attach="background" args={['#08101E']} />
      <fog attach="fog" args={['#08101E', 14, 34]} />

      {/* Studio 3-point + hemisphere industrial lighting */}
      <hemisphereLight args={['#BAE6FD', '#0F172A', 0.9]} />
      <directionalLight position={[8, 10, 8]} intensity={2.6} color="#FFF7ED" />
      <directionalLight position={[-9, 5, -6]} intensity={1.8} color="#38BDF8" />
      <directionalLight position={[0, -6, 6]} intensity={0.9} color="#F97316" />
      <pointLight position={[0, 4, 4]} intensity={1.4} color="#E0F2FE" />

      {/* Subtle CAD floor grid */}
      <gridHelper args={[32, 32, '#1E3A5F', '#11223A']} position={[0, -3.2, 0]} />
    </>
  );
};

/* -------------------------------------------------------------------------- */
/*  Weld-Neck Flange + Pipe Half (oriented along X axis)                      */
/* -------------------------------------------------------------------------- */
export const WeldNeckFlange3D: React.FC<{
  side: 'left' | 'right';
  position?: [number, number, number];
  rotation?: [number, number, number];
  steelColor?: string;
  highlight?: boolean;
  highlightColor?: string;
  pipeLength?: number;
}> = ({
  side,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  steelColor = '#8FA3B8',
  highlight = false,
  highlightColor = '#F97316',
  pipeLength = 3.2,
}) => {
  // Left flange faces +X; right flange faces -X
  const dir = side === 'left' ? -1 : 1;
  const emissive = highlight ? highlightColor : '#000000';
  const emissiveIntensity = highlight ? 0.45 : 0;

  const boltAngles = [0, 45, 90, 135, 180, 225, 270, 315];

  return (
    <group position={position} rotation={rotation}>
      {/* Flange Main Disc (OD = 3.4, radius = 1.7) */}
      <mesh position={[dir * 0.22, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[1.7, 1.7, 0.44, 48]} />
        <meshStandardMaterial
          color={steelColor}
          metalness={0.85}
          roughness={0.28}
          emissive={emissive}
          emissiveIntensity={emissiveIntensity}
        />
      </mesh>

      {/* Raised Face (RF) Step + Concentric Serrated Grooves (ASME B16.5 125-250 uin) */}
      <mesh position={[-dir * 0.03, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[1.22, 1.22, 0.08, 48]} />
        <meshStandardMaterial
          color="#CBD5E1"
          metalness={0.9}
          roughness={0.2}
          emissive={emissive}
          emissiveIntensity={emissiveIntensity * 0.7}
        />
      </mesh>
      {[0.82, 0.91, 1.0, 1.09, 1.17].map((rGroove) => (
        <mesh key={rGroove} position={[-dir * 0.072, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[rGroove, 0.011, 8, 40]} />
          <meshStandardMaterial color="#64748B" metalness={0.92} roughness={0.32} />
        </mesh>
      ))}

      {/* Tapered Weld-Neck Hub + Metallic Weld Bead Fillet */}
      <mesh position={[dir * 0.78, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry
          args={side === 'left' ? [0.92, 1.22, 0.72, 40] : [1.22, 0.92, 0.72, 40]}
        />
        <meshStandardMaterial
          color={steelColor}
          metalness={0.84}
          roughness={0.32}
          emissive={emissive}
          emissiveIntensity={emissiveIntensity}
        />
      </mesh>
      <mesh position={[dir * 1.14, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.935, 0.048, 12, 36]} />
        <meshStandardMaterial color="#CBD5E1" metalness={0.92} roughness={0.22} />
      </mesh>

      {/* Pipe Barrel */}
      <mesh position={[dir * (1.14 + pipeLength / 2), 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.92, 0.92, pipeLength, 40]} />
        <meshStandardMaterial
          color={side === 'right' ? '#60A5FA' : '#7B90A6'}
          metalness={0.8}
          roughness={0.34}
        />
      </mesh>

      {/* Dark inner pipe bore (extends slightly past faces to avoid z-fighting) */}
      <mesh position={[dir * (pipeLength / 2 + 0.56), 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.72, 0.72, pipeLength + 1.32, 32]} />
        <meshStandardMaterial color="#050811" metalness={0.15} roughness={0.95} />
      </mesh>

      {/* 8 Bolt Hole Recesses */}
      {boltAngles.map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const y = Math.cos(rad) * 1.44;
        const z = Math.sin(rad) * 1.44;
        return (
          <mesh key={deg} position={[dir * 0.22, y, z]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.125, 0.125, 0.46, 16]} />
            <meshStandardMaterial color="#0F172A" metalness={0.3} roughness={0.8} />
          </mesh>
        );
      })}
    </group>
  );
};

/* -------------------------------------------------------------------------- */
/*  Spiral Wound Gasket (304L + Graphite + Carbon Steel Centering Ring)       */
/* -------------------------------------------------------------------------- */
export const SpiralWoundGasket3D: React.FC<{
  position?: [number, number, number];
  highlight?: boolean;
}> = ({ position = [0, 0, 0], highlight = false }) => {
  return (
    <group position={position}>
      {/* Outer Centering Ring (Yellow/Gold Zinc Chromate) */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[1.3, 1.3, 0.08, 48]} />
        <meshStandardMaterial
          color="#F59E0B"
          metalness={0.78}
          roughness={0.3}
          emissive={highlight ? '#F59E0B' : '#000000'}
          emissiveIntensity={highlight ? 0.65 : 0}
        />
      </mesh>
      {/* Inner Spiral Winding Ring */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[1.08, 1.08, 0.11, 48]} />
        <meshStandardMaterial color="#334155" metalness={0.7} roughness={0.45} />
      </mesh>
      {/* Hollow center bore */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.74, 0.74, 0.13, 32]} />
        <meshStandardMaterial color="#0A0F1A" roughness={0.95} />
      </mesh>
    </group>
  );
};

/* -------------------------------------------------------------------------- */
/*  8 Stud Bolts & 16 Heavy Hex Nuts                                          */
/* -------------------------------------------------------------------------- */
export const StudBoltRing3D: React.FC<{
  explode?: number; // 0 = assembled, 1 = exploded outward
  highlightBolts?: boolean;
  highlightEnds?: boolean;
  torqueGlow?: boolean;
}> = ({ explode = 0, highlightBolts = false, highlightEnds = false, torqueGlow = false }) => {
  const boltAngles = [0, 45, 90, 135, 180, 225, 270, 315];

  return (
    <group>
      {boltAngles.map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const r = 1.44 + explode * 0.55;
        const y = Math.cos(rad) * r;
        const z = Math.sin(rad) * r;
        const nutOffset = 0.66 + explode * 0.75;

        return (
          <group key={deg} position={[0, y, z]}>
            {/* Threaded Stud Rod + Machined Thread Ridges */}
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.095, 0.095, 2.0, 16]} />
              <meshStandardMaterial
                color="#B8C4D0"
                metalness={0.88}
                roughness={0.28}
                emissive={highlightBolts ? '#38BDF8' : '#000000'}
                emissiveIntensity={highlightBolts ? 0.55 : 0}
              />
            </mesh>
            {[-0.92, -0.84, -0.42, 0.42, 0.84, 0.92].map((tx) => (
              <mesh key={tx} position={[tx, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
                <torusGeometry args={[0.098, 0.012, 6, 16]} />
                <meshStandardMaterial color="#64748B" metalness={0.9} roughness={0.35} />
              </mesh>
            ))}

            {/* Left Heavy Hex Nut */}
            <mesh position={[-nutOffset, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.2, 0.2, 0.22, 6]} />
              <meshStandardMaterial
                color="#94A3B8"
                metalness={0.85}
                roughness={0.26}
                emissive={torqueGlow ? '#10B981' : highlightBolts ? '#38BDF8' : '#000000'}
                emissiveIntensity={torqueGlow || highlightBolts ? 0.6 : 0}
              />
            </mesh>

            {/* Right Heavy Hex Nut */}
            <mesh position={[nutOffset, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.2, 0.2, 0.22, 6]} />
              <meshStandardMaterial
                color="#94A3B8"
                metalness={0.85}
                roughness={0.26}
                emissive={torqueGlow ? '#10B981' : highlightBolts ? '#38BDF8' : '#000000'}
                emissiveIntensity={torqueGlow || highlightBolts ? 0.6 : 0}
              />
            </mesh>

            {/* Bolt Engagement Projection Tips */}
            {highlightEnds && (
              <>
                <mesh position={[-0.95, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
                  <cylinderGeometry args={[0.115, 0.115, 0.18, 16]} />
                  <meshStandardMaterial color="#F97316" emissive="#F97316" emissiveIntensity={0.9} />
                </mesh>
                <mesh position={[0.95, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
                  <cylinderGeometry args={[0.115, 0.115, 0.18, 16]} />
                  <meshStandardMaterial color="#F97316" emissive="#F97316" emissiveIntensity={0.9} />
                </mesh>
              </>
            )}
          </group>
        );
      })}
    </group>
  );
};

/* -------------------------------------------------------------------------- */
/*  Safety-Orange Isolation Blind / Spade Paddle                              */
/* -------------------------------------------------------------------------- */
export const IsolationSpade3D: React.FC<{
  position?: [number, number, number];
  rotation?: [number, number, number];
}> = ({ position = [0, 0, 0], rotation = [0, 0, 0] }) => {
  return (
    <group position={position} rotation={rotation}>
      {/* Circular Blind Disc */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[1.24, 1.24, 0.1, 48]} />
        <meshStandardMaterial color="#CBD5E1" metalness={0.88} roughness={0.24} />
      </mesh>
      {/* Safety-Orange Handle Paddle */}
      <mesh position={[0, 1.62, 0]}>
        <boxGeometry args={[0.11, 1.25, 0.42]} />
        <meshStandardMaterial
          color="#F97316"
          metalness={0.35}
          roughness={0.35}
          emissive="#EA580C"
          emissiveIntensity={0.22}
        />
      </mesh>
      {/* Handle Hole */}
      <mesh position={[0, 2.02, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.09, 0.09, 0.14, 20]} />
        <meshStandardMaterial color="#0F172A" />
      </mesh>
    </group>
  );
};

/* -------------------------------------------------------------------------- */
/*  Copper Grounding Strap                                                    */
/* -------------------------------------------------------------------------- */
export const GroundingStrap3D: React.FC<{ highlight?: boolean }> = ({ highlight = false }) => {
  return (
    <group position={[0, -1.78, 0.25]}>
      <mesh>
        <boxGeometry args={[1.05, 0.08, 0.26]} />
        <meshStandardMaterial
          color="#D97706"
          metalness={0.85}
          roughness={0.3}
          emissive={highlight ? '#F59E0B' : '#000000'}
          emissiveIntensity={highlight ? 0.9 : 0}
        />
      </mesh>
      {/* Grounding lugs */}
      <mesh position={[-0.45, 0.06, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 0.14, 12]} />
        <meshStandardMaterial color="#F59E0B" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[0.45, 0.06, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 0.14, 12]} />
        <meshStandardMaterial color="#F59E0B" metalness={0.9} roughness={0.2} />
      </mesh>
    </group>
  );
};

/* -------------------------------------------------------------------------- */
/*  3D Stainless Steel Ruler / Straightedge                                   */
/* -------------------------------------------------------------------------- */
export const SteelRuler3D: React.FC<{
  position?: [number, number, number];
  rotation?: [number, number, number];
}> = ({ position = [0, 0, 0], rotation = [0, 0, 0] }) => {
  const ticks = [-1.1, -0.85, -0.6, -0.35, -0.1, 0.15, 0.4, 0.65, 0.9, 1.15];
  return (
    <group position={position} rotation={rotation}>
      <mesh>
        <boxGeometry args={[2.7, 0.08, 0.46]} />
        <meshStandardMaterial color="#E2E8F0" metalness={0.92} roughness={0.18} />
      </mesh>
      {/* Etched mm markings */}
      {ticks.map((x, idx) => (
        <mesh key={idx} position={[x, 0.045, 0.12]}>
          <boxGeometry args={[0.025, 0.01, idx % 2 === 0 ? 0.2 : 0.12]} />
          <meshStandardMaterial color="#0F172A" />
        </mesh>
      ))}
    </group>
  );
};

/* -------------------------------------------------------------------------- */
/*  3D Taper / Gap Gauge                                                      */
/* -------------------------------------------------------------------------- */
export const TaperGauge3D: React.FC<{
  position?: [number, number, number];
  rotation?: [number, number, number];
}> = ({ position = [0, 0, 0], rotation = [0, 0, 0] }) => {
  return (
    <group position={position} rotation={rotation}>
      <mesh>
        <boxGeometry args={[0.14, 1.35, 0.34]} />
        <meshStandardMaterial color="#F8FAFC" metalness={0.9} roughness={0.2} />
      </mesh>
      {/* Safety grip collar */}
      <mesh position={[0, 0.72, 0]}>
        <boxGeometry args={[0.2, 0.36, 0.4]} />
        <meshStandardMaterial color="#F97316" metalness={0.3} roughness={0.4} />
      </mesh>
    </group>
  );
};
