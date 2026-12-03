// PakRahmatShort: vertical 9:16 toon-shaded 3D Short built with the inkbeat-shorts pipeline.
// Pure function of frame (zero React state), word-anchored shots & captions from src/plan.gen.ts,
// beat-driven continuous camera rig (~51 beats/min, zero hard cuts), and synced Indonesian voice-over.
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { Character3D, headOf } from "../inkbeat/char/Character3D";
import type { FaceState, Pose } from "../inkbeat/char/Character3D";
import type { HandPropKind } from "../inkbeat/char/handProps";
import { Captions, makeChunks } from "../inkbeat/core/captions";
import type { Word } from "../inkbeat/core/captions";
import { CastLight } from "../inkbeat/core/castLight";
import { subFrame, useFonts } from "../inkbeat/core/frame";
import { moodOf } from "../inkbeat/core/moods";
import { aim, poseAt, withShake } from "../inkbeat/core/rig";
import type { Beat, BeatPrm, Cam } from "../inkbeat/core/rig";
import { View } from "../inkbeat/core/View";
import type { V3 } from "../inkbeat/types";
import { ACCENT_WORDS, DURATION, FPS, SHOTS, WORDS } from "../plan.gen";
import { KAMPUNG_CAST } from "./cast";
import { KampungSet } from "./KampungSet";

const CHUNKS = makeChunks(WORDS as unknown as Word[], DURATION / FPS);
const ACCENT_SET = new Set<string>(ACCENT_WORDS as unknown as string[]);

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t: number, a: number, b: number) => {
  const u = clamp((t - a) / Math.max(0.001, b - a));
  return u * u * (3 - 2 * u);
};

// Key character world anchor spots
const PAK_RAHMAT_YARD: V3 = [-0.25, 0.06, -0.45];
const BU_SARI_FENCE: V3 = [2.65, 0.03, 0.05];
const PAK_BUDI_FENCE: V3 = [3.45, 0.03, -0.35];
const ANAK_GATE: V3 = [0.65, 0.03, 1.85];

const HEAD_PR = headOf(PAK_RAHMAT_YARD, KAMPUNG_CAST.pakRahmat.height, KAMPUNG_CAST.pakRahmat.build);
const HEAD_NEIGHBORS: V3 = [3.05, 1.48, -0.15];
const HEAD_ANAK = headOf(ANAK_GATE, KAMPUNG_CAST.anak.height, KAMPUNG_CAST.anak.build);

// Setup cameras (vertical 9:16 lens: face around 36-38% of frame height so captions at 70% stay clear)
const CAM_S01: Cam = aim([1.65, 1.42, 2.35], [-0.15, 1.15, -0.45], 50, 0.36);
const CAM_S02: Cam = aim([1.15, 1.52, 2.65], HEAD_NEIGHBORS, 46, 0.37);
const CAM_S03: Cam = aim([0.75, 1.48, 1.05], HEAD_PR, 42, 0.38);
const CAM_S04: Cam = aim([-1.45, 1.38, 3.15], [0.22, 1.18, 0.65], 48, 0.37);
const CAM_S05: Cam = aim([2.15, 2.35, 5.85], [2.1, 0.72, -0.35], 58, 0.44);
const CAM_S06: Cam = aim([0.4, 1.68, 3.65], [0.25, 1.32, -0.35], 50, 0.37);
const CAM_S07: Cam = aim([2.45, 1.55, 3.75], [3.45, 1.32, 0.15], 48, 0.37);
const CAM_S08: Cam = aim([1.85, 2.15, 4.45], [-0.1, 1.25, -0.55], 52, 0.38);

// Beat-driven camera choreography (~52 beats across 63.86s ≈ 49 beats/min, symmetric ease-in-out, zero hard cuts)
const CAMERA_MOVES: { t: number; move: string; dur: number; prm: BeatPrm }[] = [
  // S01: Pak Rahmat planting spoons (0.00 - 4.76)
  { t: 1.0, move: "PUSH", dur: 0.65, prm: { frac: 0.14 } },
  { t: 2.3, move: "ORBIT_L", dur: 0.65, prm: { deg: 14 } },
  { t: 3.5, move: "TILT_DOWN", dur: 0.55, prm: { deg: 8 } },
  // S02: Neighbors suspicious (4.76 - 12.20)
  { t: 4.56, move: "DOLLY_R", dur: 0.72, prm: { to: CAM_S02 } },
  { t: 6.1, move: "PUSH", dur: 0.6, prm: { frac: 0.13 } },
  { t: 7.4, move: "ORBIT_R", dur: 0.65, prm: { deg: 12 } },
  { t: 8.6, move: "PUNCH", dur: 0.24, prm: { frac: 0.1 } },
  { t: 10.1, move: "ORBIT_L", dur: 0.65, prm: { deg: 10 } },
  { t: 11.2, move: "PUSH", dur: 0.55, prm: { frac: 0.08 } },
  // S03: Mysterious smile close-up (12.20 - 15.78)
  { t: 12.0, move: "DOLLY_L", dur: 0.7, prm: { to: CAM_S03 } },
  { t: 13.4, move: "PUSH", dur: 0.65, prm: { frac: 0.12 } },
  { t: 14.6, move: "ORBIT_R", dur: 0.6, prm: { deg: 10 } },
  // S04: Kid asks & Pak Rahmat replies (15.78 - 25.96)
  { t: 15.58, move: "PULL", dur: 0.72, prm: { to: CAM_S04 } },
  { t: 17.1, move: "ORBIT_R", dur: 0.65, prm: { deg: 14 } },
  { t: 18.7, move: "PUSH", dur: 0.6, prm: { to: aim([-0.35, 1.15, 3.15], HEAD_ANAK, 44, 0.38) } },
  { t: 20.3, move: "ORBIT_L", dur: 0.6, prm: { deg: 12 } },
  { t: 21.9, move: "DOLLY_R", dur: 0.68, prm: { to: aim([1.1, 1.5, 1.65], HEAD_PR, 44, 0.37) } },
  { t: 23.4, move: "PUSH", dur: 0.6, prm: { frac: 0.11 } },
  { t: 24.6, move: "TILT_UP", dur: 0.6, prm: { deg: 8 } },
  // S05: Heavy rainstorm & flood vs drained yard (25.96 - 37.42)
  { t: 25.76, move: "CRANE_UP", dur: 0.78, prm: { to: CAM_S05 } },
  { t: 27.3, move: "ORBIT_L", dur: 0.65, prm: { deg: 14 } },
  { t: 28.9, move: "DOLLY_R", dur: 0.68, prm: { to: aim([3.9, 1.65, 3.15], [4.35, 0.35, -0.15], 50, 0.44) } },
  { t: 30.2, move: "PUSH", dur: 0.55, prm: { frac: 0.12 } },
  { t: 31.2, move: "DOLLY_L", dur: 0.72, prm: { to: aim([0.6, 1.55, 2.75], [-0.15, 0.4, -0.25], 50, 0.44) } },
  { t: 32.8, move: "ORBIT_R", dur: 0.65, prm: { deg: 14 } },
  { t: 34.6, move: "PUSH", dur: 0.62, prm: { frac: 0.14 } },
  { t: 36.1, move: "CRANE_DOWN", dur: 0.6, prm: { up: 0.25 } },
  // S06: Neighbors gather & Pak Rahmat reveals the secret (37.42 - 49.88)
  { t: 37.22, move: "PULL", dur: 0.72, prm: { to: CAM_S06 } },
  { t: 38.7, move: "ORBIT_L", dur: 0.65, prm: { deg: 12 } },
  { t: 39.9, move: "PUSH", dur: 0.65, prm: { to: aim([0.95, 1.52, 1.6], HEAD_PR, 44, 0.37) } },
  { t: 41.3, move: "ORBIT_R", dur: 0.6, prm: { deg: 10 } },
  { t: 42.4, move: "TILT_DOWN", dur: 0.65, prm: { to: aim([1.15, 1.38, 1.95], [-0.1, 0.65, -0.35], 48, 0.42) } },
  { t: 44.1, move: "ORBIT_L", dur: 0.65, prm: { deg: 14 } },
  { t: 45.6, move: "PUSH", dur: 0.6, prm: { frac: 0.12 } },
  { t: 46.7, move: "MACRO", dur: 0.62, prm: { to: aim([0.72, 1.12, 1.28], [-0.15, 0.42, -0.45], 44, 0.42) } },
  { t: 48.2, move: "ORBIT_R", dur: 0.6, prm: { deg: 12 } },
  // S07: Everyone laughs + Pak Budi brings shovel & plants forks (49.88 - 58.97)
  { t: 49.68, move: "PULL", dur: 0.72, prm: { to: CAM_S06 } },
  { t: 51.1, move: "ORBIT_R", dur: 0.6, prm: { deg: 12 } },
  { t: 52.46, move: "DOLLY_R", dur: 0.72, prm: { to: CAM_S07 } },
  { t: 54.0, move: "PUNCH", dur: 0.24, prm: { frac: 0.1 } },
  { t: 55.6, move: "DOLLY_R", dur: 0.68, prm: { to: aim([3.65, 1.55, 3.1], [4.25, 0.85, -0.1], 48, 0.4) } },
  { t: 57.2, move: "PUSH", dur: 0.6, prm: { frac: 0.14 } },
  // S08: Golden hour moral crane-out (58.97 - 63.86)
  { t: 58.77, move: "PULL", dur: 0.85, prm: { to: CAM_S08 } },
  { t: 60.4, move: "CRANE_UP", dur: 0.85, prm: { up: 0.45 } },
  { t: 62.0, move: "ORBIT_L", dur: 0.85, prm: { deg: 14 } },
];

const BEATS: Beat[] = CAMERA_MOVES.map((m) => ({ t: m.t, move: m.move, dur: m.dur }));
const PRMS: BeatPrm[] = CAMERA_MOVES.map((m) => m.prm);

/** Active shot index from plan.gen.ts */
const shotAt = (t: number) => {
  for (let i = SHOTS.length - 1; i >= 0; i--) {
    if (t >= SHOTS[i].t) return SHOTS[i];
  }
  return SHOTS[0];
};

export const PakRahmatShort: React.FC<{ sub?: boolean; mute?: boolean }> = ({
  sub = false,
  mute = false,
}) => {
  const ready = useFonts();
  const g = useCurrentFrame();
  if (!ready) return <AbsoluteFill style={{ background: "#1a1220" }} />;

  const { n, fp } = sub ? subFrame(g) : { n: g, fp: g };
  const t = fp / FPS;
  const activeShot = shotAt(t);
  const mood = moodOf(activeShot.mood);

  // Beat-rig camera (continuous, never still)
  const p = poseAt(CAM_S01, BEATS, 0, t, PRMS);
  const cam = withShake(p, p.shake);

  // Environment states driven by story timeline
  const rain = smooth(t, 25.8, 26.8) * (1 - smooth(t, 36.8, 37.8));
  const flood = smooth(t, 28.4, 30.8) * (1 - smooth(t, 50.0, 52.5));
  const lamp = activeShot.mood === "dusk" || activeShot.mood === "cold" || activeShot.mood === "golden" ? 0.85 : 0;
  const showResapanSign = t >= 42.4;
  const showForkGarden = t >= 55.6;

  // --- Character Acting (pure functions of t) ---
  // 1. Pak Rahmat
  const isPlanting = t < 12.2;
  const isSmilingMysteriously = t >= 12.2 && t < 15.8;
  const isExplaining = t >= 39.8 && t < 49.9;
  const isLaughing = t >= 49.9 && t < 55.8;

  const prFace: FaceState = isSmilingMysteriously
    ? { eyes: "half", mouth: "smirk", brows: "raised", look: 0.25 }
    : isLaughing
      ? { eyes: "squint", mouth: "grin", brows: "raised" }
      : isExplaining
        ? { eyes: "open", mouth: Math.sin(t * 9) > 0 ? "open" : "smile", brows: "raised" }
        : { eyes: "open", mouth: "smile", brows: "neutral" };

  const prPose: Pose = isPlanting
    ? {
        armL: [18, 20],
        armR: [35 + Math.sin(t * 3.5) * 22, 65 + Math.sin(t * 3.5) * 14],
        armRFwd: 55,
        headNod: 12 + Math.sin(t * 3.5) * 6,
      }
    : isExplaining
      ? {
          armL: [24 + Math.sin(t * 4) * 12, 48],
          armR: [54 + Math.cos(t * 4.5) * 16, 72],
          armRFwd: 45,
          headTilt: Math.sin(t * 2.4) * 5,
        }
      : isLaughing
        ? {
            armL: [30, 55],
            armR: [58, 70],
            armRFwd: 35,
            headNod: -6 + Math.sin(t * 10) * 5,
          }
        : {
            armL: [12, 16],
            armR: [42, 68],
            armRFwd: 38,
            headTilt: -4,
          };

  const prHold: HandPropKind | null = t < 25.8 || (t >= 39.8 && t < 50.0) ? "spoon" : null;

  // 2. Anak (arrives in S04, stays through S06-S07)
  const anakVisible = t >= 15.5 && t < 58.9;
  const anakInYard = t >= 37.2;
  const anakPos: V3 = anakInYard ? [-1.15, 0.06, 0.72] : ANAK_GATE;
  const anakYaw = anakInYard ? 0.65 : -2.65;
  const anakFace: FaceState =
    t >= 18.8 && t < 22.1
      ? { eyes: "wide", mouth: Math.sin(t * 10) > 0 ? "open" : "o", brows: "raised" }
      : isLaughing
        ? { eyes: "squint", mouth: "grin", brows: "raised" }
        : { eyes: "open", mouth: "smile", brows: "raised" };
  const anakPose: Pose =
    t >= 18.5 && t < 22.2
      ? { armL: [14, 15], armR: [76, 18], armRFwd: 62, headTilt: 6 }
      : { armL: [16, 12], armR: [28 + Math.sin(t * 3) * 10, 22], armRFwd: 20 };

  // 3. Bu Sari (peeking in S02, shocked in S05, amazed in S06, laughing in S07)
  const sariGathered = t >= 37.2 && t < 55.6;
  const sariPos: V3 = sariGathered ? [1.25, 0.06, 0.55] : BU_SARI_FENCE;
  const sariYaw = sariGathered ? -0.95 : -1.45;
  const sariFace: FaceState =
    t < 15.5
      ? { eyes: "squint", mouth: "frown", brows: "angry", look: -0.35 }
      : t >= 25.9 && t < 37.2
        ? { eyes: "wide", mouth: "o", brows: "worried", sweat: true }
        : isLaughing
          ? { eyes: "squint", mouth: "grin", brows: "raised" }
          : { eyes: "wide", mouth: "smile", brows: "raised" };
  const sariPose: Pose =
    t < 15.5
      ? { armL: [24, 65], armR: [26, 70], armRFwd: 32, headTilt: -8 }
      : isLaughing
        ? { armL: [40, 62], armR: [44, 66], armRFwd: 34, headNod: Math.sin(t * 11) * 5 }
        : { armL: [16, 28], armR: [32, 52], armRFwd: 26 };

  // 4. Pak Budi (suspicious in S02 -> amazed in S06 -> marches home with shovel & fork in S07!)
  const budiPunchline = t >= 52.5;
  const budiGathered = t >= 37.2 && t < 52.5;
  const budiWalkProgress = clamp((t - 52.5) / 2.8);
  const budiPos: V3 = budiPunchline
    ? [1.55 + budiWalkProgress * 2.25, 0.05, 0.35 - budiWalkProgress * 0.45]
    : budiGathered
      ? [1.45, 0.06, -0.42]
      : PAK_BUDI_FENCE;
  const budiYaw = budiPunchline ? 1.15 : budiGathered ? -1.3 : -1.55;
  const budiHold: HandPropKind | null = t >= 55.6 ? "fork" : t >= 52.5 ? "shovel" : null;
  const budiFace: FaceState =
    t < 15.5
      ? { eyes: "squint", mouth: "flat", brows: "angry", look: -0.3 }
      : budiPunchline
        ? { eyes: "wide", mouth: "grin", brows: "raised" }
        : isLaughing
          ? { eyes: "squint", mouth: "grin", brows: "raised" }
          : { eyes: "wide", mouth: "o", brows: "raised" };
  const budiPose: Pose = budiPunchline
    ? {
        walk: budiWalkProgress < 0.98 ? t * 7.5 : 0,
        armL: [18, 28],
        armR: [58, 42],
        armRFwd: 50,
        headNod: -5,
      }
    : { armL: [14, 24], armR: [24, 48], armRFwd: 22 };

  const focusPoint: V3 =
    activeShot.id === "S02"
      ? HEAD_NEIGHBORS
      : activeShot.id === "S07" && budiPunchline
        ? headOf(budiPos, KAMPUNG_CAST.pakBudi.height, KAMPUNG_CAST.pakBudi.build)
        : HEAD_PR;

  return (
    <AbsoluteFill style={{ background: "#1a1220" }}>
      {!mute ? <Audio src={staticFile("audio/narration.wav")} /> : null}
      <View mood={mood} cam={cam} t={t} focus={focusPoint} blur={activeShot.id === "S05" ? 0.7 : 1.5}>
        <KampungSet
          t={t}
          rain={rain}
          flood={flood}
          lamp={lamp}
          showResapanSign={showResapanSign}
          showForkGarden={showForkGarden}
        />

        {/* Pak Rahmat */}
        <Character3D
          {...KAMPUNG_CAST.pakRahmat}
          position={PAK_RAHMAT_YARD}
          yaw={isSmilingMysteriously ? 0.35 : 0.48}
          t={t}
          face={prFace}
          pose={prPose}
          hold={prHold}
          faceCamera={cam.pos}
        />

        {/* Anak */}
        {anakVisible ? (
          <Character3D
            {...KAMPUNG_CAST.anak}
            position={anakPos}
            yaw={anakYaw}
            t={t + 0.5}
            face={anakFace}
            pose={anakPose}
            faceCamera={cam.pos}
          />
        ) : null}

        {/* Bu Sari */}
        <Character3D
          {...KAMPUNG_CAST.buSari}
          position={sariPos}
          yaw={sariYaw}
          t={t + 1.1}
          face={sariFace}
          pose={sariPose}
          faceCamera={cam.pos}
        />

        {/* Pak Budi */}
        <Character3D
          {...KAMPUNG_CAST.pakBudi}
          position={budiPos}
          yaw={budiYaw}
          t={t + 1.7}
          face={budiFace}
          pose={budiPose}
          hold={budiHold}
          faceCamera={cam.pos}
        />

        <CastLight at={focusPoint} cam={cam.pos} mood={mood} />
      </View>

      {/* Word-anchored all-white Shorts captions (keyed to output frame n so text stays razor sharp) */}
      <Captions chunks={CHUNKS} t={n / FPS} accent={ACCENT_SET} />
    </AbsoluteFill>
  );
};

/** Landscape family sheet showing all 4 kampung characters under one light for QA */
export const PakRahmatCast: React.FC<{ mood?: string }> = ({ mood = "day" }) => {
  const ready = useFonts();
  const f = useCurrentFrame();
  if (!ready) return <AbsoluteFill style={{ background: "#1a1220" }} />;
  const t = 1.0 + f / 30;
  const m = moodOf(mood);
  const cam = aim([0.1, 1.3, 6.4], [0, 1.0, 0], 34, 0.5);
  const items: { key: keyof typeof KAMPUNG_CAST; p: V3; yaw: number; hold?: HandPropKind | null }[] = [
    { key: "pakRahmat", p: [-1.8, 0, 0], yaw: 0.3, hold: "spoon" },
    { key: "anak", p: [-0.6, 0, 0.1], yaw: 0.15, hold: null },
    { key: "buSari", p: [0.6, 0, 0.05], yaw: -0.15, hold: null },
    { key: "pakBudi", p: [1.85, 0, 0], yaw: -0.3, hold: "shovel" },
  ];
  return (
    <AbsoluteFill style={{ background: "#1a1220" }}>
      <View mood={m} cam={cam} t={t} focus={[0, 1.2, 0]} blur={0.4} width={1920} height={1080}>
        <KampungSet t={t} />
        {items.map((it) => (
          <Character3D
            key={it.key}
            {...KAMPUNG_CAST[it.key]}
            position={it.p}
            yaw={it.yaw}
            t={t + it.p[0]}
            face={{ eyes: "open", mouth: "smile", blink: false }}
            pose={it.hold ? { armL: [12, 12], armR: [36, 68], armRFwd: 50 } : { armL: [14, 14], armR: [22, 24], armRFwd: 18 }}
            hold={it.hold ?? null}
            faceCamera={cam.pos}
          />
        ))}
        <CastLight at={[0, 1.4, 0]} cam={cam.pos} mood={m} />
      </View>
    </AbsoluteFill>
  );
};
