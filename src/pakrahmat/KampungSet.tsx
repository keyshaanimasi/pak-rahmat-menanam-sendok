// KampungSet: dressed Indonesian village yard & lane for 'Pak Rahmat Menanam Sendok'.
// Follows inkbeat-shorts set rules: painted textures on every surface, >= 1.5 cm offsets (zero coplanar flicker),
// deterministic rain & flood puddles (pure function of t), and sparing painted world tags.
import React from "react";
import { House } from "../demo/Street";
import { boxG, coneG, coreMat, cylG, Label, M, sphG } from "../inkbeat/core/kit";
import { LiquidPool } from "../inkbeat/core/liquid";
import type { V3 } from "../inkbeat/types";

/** A single metal spoon planted upright/angled in a small mound of loosened soil */
const PlantedSpoon: React.FC<{ p: V3; yaw?: number; tilt?: number; scale?: number }> = ({
  p,
  yaw = 0,
  tilt = 0.14,
  scale = 1,
}) => (
  <group position={p} rotation={[0, yaw, 0]} scale={[scale, scale, scale]}>
    {/* loosened dark soil mound + small aeration hole ring */}
    <M g={cylG(0.06, 0.11, 0.045, 14)} c="#5a3b28" tex="rock" p={[0, 0.022, 0]} />
    <M g={cylG(0.028, 0.028, 0.015, 12)} c="#2b1b12" p={[0, 0.046, 0]} />
    {/* metallic spoon sticking out of the soil */}
    <group position={[0, 0.04, 0]} rotation={[tilt, 0, tilt * 0.5]}>
      <M g={cylG(0.009, 0.012, 0.24, 12)} c="#d9e1eb" tex="metal" p={[0, 0.12, 0]} />
      <M g={sphG(0.036, 14)} c="#e5ecf4" tex="metal" p={[0, 0.255, 0.008]} s={[0.85, 1.35, 0.35]} />
    </group>
  </group>
);

/** A comedic planted giant fork for the neighbor's 'kebun makan' punchline */
const PlantedFork: React.FC<{ p: V3; yaw?: number }> = ({ p, yaw = 0 }) => (
  <group position={p} rotation={[0, yaw, 0]}>
    <M g={cylG(0.07, 0.12, 0.05, 14)} c="#6b4b36" tex="rock" p={[0, 0.025, 0]} />
    <group position={[0, 0.04, 0]} rotation={[0.1, 0, -0.08]}>
      <M g={cylG(0.01, 0.013, 0.25, 12)} c="#d9e1eb" tex="metal" p={[0, 0.125, 0]} />
      <M g={boxG(0.068, 0.026, 0.012)} c="#e5ecf4" tex="metal" p={[0, 0.26, 0]} />
      <M g={boxG(0.01, 0.08, 0.01)} c="#e5ecf4" tex="metal" p={[-0.024, 0.31, 0]} />
      <M g={boxG(0.01, 0.085, 0.01)} c="#e5ecf4" tex="metal" p={[0, 0.312, 0]} />
      <M g={boxG(0.01, 0.08, 0.01)} c="#e5ecf4" tex="metal" p={[0.024, 0.31, 0]} />
    </group>
  </group>
);

/** Stylized tropical kampung tree */
const TropicalTree: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <M g={cylG(0.14, 0.22, 2.2, 12)} c="#6e4b34" tex="wood" p={[0, 1.1, 0]} />
    <M g={sphG(1.15, 16)} c="#4a8544" tex="grass" p={[0, 2.75, 0]} s={[1.15, 0.88, 1.1]} />
    <M g={sphG(0.85, 14)} c="#5b9a4c" tex="grass" p={[-0.75, 2.35, 0.35]} />
    <M g={sphG(0.8, 14)} c="#3f763d" tex="grass" p={[0.72, 2.45, -0.25]} />
  </group>
);

/** Wooden picket fence segment between yards or along the lane */
const FenceRun: React.FC<{ p: V3; len: number; yaw?: number }> = ({ p, len, yaw = 0 }) => {
  const posts = Math.max(2, Math.round(len / 0.42));
  return (
    <group position={p} rotation={[0, yaw, 0]}>
      <M g={boxG(len, 0.07, 0.05)} c="#9a6b44" tex="planks" p={[0, 0.78, 0]} />
      <M g={boxG(len, 0.07, 0.05)} c="#9a6b44" tex="planks" p={[0, 0.34, 0]} />
      {Array.from({ length: posts }, (_, i) => {
        const x = -len / 2 + (i + 0.5) * (len / posts);
        return <M key={i} g={boxG(0.11, 1.02, 0.04)} c="#b58355" tex="wood" p={[x, 0.51, 0.032]} />;
      })}
    </group>
  );
};

/** Deterministic falling rain streaks (pure function of t — zero flicker) */
const RainStreaks: React.FC<{ t: number; intensity: number }> = ({ t, intensity }) => {
  if (intensity <= 0.02) return null;
  const count = 48;
  return (
    <group>
      {Array.from({ length: count }, (_, i) => {
        const rx = ((i * 1.73) % 10.4) - 3.2;
        const rz = ((i * 2.37) % 8.6) - 4.4;
        const speed = 7.5 + (i % 5) * 0.7;
        const phase = (t * speed + i * 0.83) % 5.8;
        const ry = 5.6 - phase;
        return (
          <mesh
            key={i}
            geometry={boxG(0.016, 0.42 * intensity, 0.016)}
            material={coreMat("#cfe6ff", 0.9, 0.55 * intensity)}
            position={[rx, ry, rz]}
            rotation={[0, 0, -0.14]}
          />
        );
      })}
    </group>
  );
};

const SPOON_SPOTS: [number, number, number, number][] = [
  [-1.35, -0.85, 0.4, 0.14],
  [-0.75, -1.05, -0.6, 0.18],
  [-0.15, -0.78, 1.1, 0.12],
  [0.45, -0.95, -0.3, 0.16],
  [1.05, -0.72, 0.8, 0.15],
  [-1.1, -0.15, -0.9, 0.14],
  [-0.45, -0.25, 0.5, 0.12],
  [0.2, -0.1, -0.4, 0.17],
  [0.85, -0.22, 1.2, 0.13],
  [-0.85, 0.45, 0.2, 0.15],
  [-0.1, 0.52, -0.8, 0.11],
  [0.62, 0.42, 0.7, 0.14],
];

export type KampungProps = {
  t: number;
  /** 0..1 rain intensity */
  rain?: number;
  /** 0..1 neighbor yard flood puddle level */
  flood?: number;
  /** 0..1 warm porch lamps (on at dusk/golden/rain) */
  lamp?: number;
  /** show 'RESAPAN' garden stake during explanation */
  showResapanSign?: boolean;
  /** show neighbor's planted forks + 'KEBUN MAKAN' sign on punchline */
  showForkGarden?: boolean;
};

export const KampungSet: React.FC<KampungProps> = ({
  t,
  rain = 0,
  flood = 0,
  lamp = 0,
  showResapanSign = false,
  showForkGarden = false,
}) => (
  <group>
    {/* Village ground & cobblestone lane */}
    <M g={boxG(34, 0.2, 26)} c="#6f8c56" tex="grass" p={[1.5, -0.1, -2.5]} cast={false} />
    <M g={boxG(34, 0.08, 4.6)} c="#8e8274" tex="stone" p={[1.5, 0.02, 3.8]} cast={false} />
    <M g={boxG(34, 0.1, 0.24)} c="#b7aa97" tex="stone" p={[1.5, 0.06, 1.55]} cast={false} />

    {/* Pak Rahmat's aerated dark-brown garden soil bed (left/center yard) */}
    <M g={boxG(3.6, 0.06, 2.7)} c={rain > 0.2 ? "#4a3121" : "#6c4830"} tex="rock" p={[-0.1, 0.03, -0.25]} cast={false} />
    {/* Wooden garden border */}
    <M g={boxG(3.76, 0.12, 0.1)} c="#8c5c36" tex="wood" p={[-0.1, 0.07, 1.12]} />
    <M g={boxG(3.76, 0.12, 0.1)} c="#8c5c36" tex="wood" p={[-0.1, 0.07, -1.62]} />
    <M g={boxG(0.1, 0.12, 2.74)} c="#8c5c36" tex="wood" p={[-1.95, 0.07, -0.25]} />
    <M g={boxG(0.1, 0.12, 2.74)} c="#8c5c36" tex="wood" p={[1.75, 0.07, -0.25]} />

    {/* 12 planted spoons in Pak Rahmat's loosened yard */}
    {SPOON_SPOTS.map(([x, z, yaw, tilt], idx) => (
      <PlantedSpoon key={idx} p={[x, 0.06, z]} yaw={yaw} tilt={tilt} />
    ))}

    {/* Neighbor's compacted yard (right side, x = 2.4..6.2) */}
    <M g={boxG(3.8, 0.05, 2.8)} c={flood > 0.1 ? "#635c54" : "#9c8f7d"} tex="sand" p={[4.4, 0.025, -0.2]} cast={false} />

    {/* Flooding water puddle in neighbor's yard during/after rain */}
    {flood > 0.05 ? (
      <LiquidPool
        p={[4.35, 0.055, -0.15]}
        r={1.65 * Math.min(1, flood)}
        d={0.09 * flood}
        t={t}
        seed={7}
        sx={1.15}
        sz={0.85}
        color="#4e7da1"
        glint="#c9e6ff"
        edge="#2c4e6b"
      />
    ) : null}

    {/* Pak Rahmat's house (warm cream plaster, terracotta roof) */}
    <House
      p={[-0.2, 0, -4.5]}
      w={5.4}
      h={3.4}
      d={3.6}
      wall="#efe2c6"
      tex="plaster"
      roof="#b65239"
      windows={2}
      lit={lamp > 0.2 ? [0, 1] : []}
    />
    {/* Porch overhang + warm practical lamp */}
    <M g={boxG(2.4, 0.1, 1.1)} c="#9a4630" tex="roofTiles" p={[-0.2, 2.42, -2.2]} r={[0.22, 0, 0]} />
    <M g={cylG(0.07, 0.08, 2.35, 10)} c="#7d5235" tex="wood" p={[-1.25, 1.18, -1.8]} />
    <M g={cylG(0.07, 0.08, 2.35, 10)} c="#7d5235" tex="wood" p={[0.85, 1.18, -1.8]} />
    {lamp > 0.05 ? (
      <group position={[-0.2, 2.15, -2.0]}>
        <mesh geometry={sphG(0.11, 12)} material={coreMat("#ffe19c", 1.15)} />
        <pointLight color="#ffbe6b" intensity={3.2 * lamp} distance={9} decay={2} />
      </group>
    ) : null}

    {/* Neighbor's house (soft ochre plaster, brownish-red roof) */}
    <House
      p={[4.8, 0, -4.6]}
      w={4.8}
      h={3.2}
      d={3.4}
      wall="#d9c6a3"
      tex="plaster"
      roof="#8e4334"
      windows={2}
      lit={lamp > 0.2 ? [0] : []}
    />

    {/* Fences separating yards & fronting the street */}
    <FenceRun p={[2.1, 0, -0.3]} len={3.4} yaw={Math.PI / 2} />
    <FenceRun p={[-1.2, 0, 1.45]} len={2.6} />
    <FenceRun p={[4.5, 0, 1.45]} len={3.6} />

    {/* Painted world tags (sparing, story-anchored) */}
    <Label text="RT 04" p={[-2.1, 0.88, 1.54]} w={0.78} h={0.34} fg="#1f1a18" bg="#f4e6c8" stamp />
    {rain > 0.2 ? (
      <Label text="MUSIM HUJAN" p={[2.1, 1.15, 1.52]} w={1.35} h={0.36} fg="#182230" bg="#dce9f5" stamp />
    ) : null}
    {showResapanSign ? (
      <group position={[-1.55, 0, 0.65]} rotation={[0, 0.3, 0]}>
        <M g={cylG(0.025, 0.03, 0.65, 8)} c="#7a5133" tex="wood" p={[0, 0.32, 0]} />
        <Label text="RESAPAN" p={[0, 0.62, 0.035]} w={0.92} h={0.32} fg="#1f2c1a" bg="#e8f0d5" stamp />
      </group>
    ) : null}

    {/* Punchline: neighbor's 'KEBUN MAKAN' with planted forks */}
    {showForkGarden ? (
      <group position={[4.2, 0, -0.2]}>
        <PlantedFork p={[-0.7, 0.05, 0.2]} yaw={0.2} />
        <PlantedFork p={[-0.1, 0.05, -0.2]} yaw={-0.4} />
        <PlantedFork p={[0.5, 0.05, 0.15]} yaw={0.5} />
        <PlantedFork p={[0.15, 0.05, 0.55]} yaw={-0.1} />
        <group position={[0.9, 0, 0.85]} rotation={[0, -0.35, 0]}>
          <M g={cylG(0.03, 0.035, 0.85, 8)} c="#7a5133" tex="wood" p={[0, 0.42, 0]} />
          <Label text="KEBUN MAKAN" p={[0, 0.82, 0.04]} w={1.38} h={0.38} fg="#381d14" bg="#fae3b6" stamp />
        </group>
      </group>
    ) : null}

    {/* Tropical kampung foliage & warm wooden bench */}
    <TropicalTree p={[-4.2, 0, -2.8]} s={1.15} />
    <TropicalTree p={[7.8, 0, -2.4]} s={1.05} />
    <TropicalTree p={[2.1, 0, -6.8]} s={1.25} />
    {/* Potted plant by Pak Rahmat's porch */}
    <group position={[-1.7, 0, -1.6]}>
      <M g={cylG(0.22, 0.16, 0.36, 12)} c="#b35c3e" tex="brick" p={[0, 0.18, 0]} />
      <M g={coneG(0.32, 0.55, 10)} c="#4a8a44" tex="grass" p={[0, 0.58, 0]} />
    </group>

    {/* Rain streaks during Act 3 storm */}
    <RainStreaks t={t} intensity={rain} />
  </group>
);
