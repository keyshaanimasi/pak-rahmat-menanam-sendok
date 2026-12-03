import React from "react";
import { Composition } from "remotion";
import { Demo, DEMO_MOODS } from "./demo/Demo";
import { DemoCast } from "./demo/DemoCast";
import { DemoMove, MOVE_FRAMES } from "./demo/DemoMove";
import { SUB } from "./inkbeat/core/frame";
import { PakRahmatCast, PakRahmatShort } from "./pakrahmat/PakRahmatShort";
import { DURATION, FPS } from "./plan.gen";

export const Root: React.FC = () => (
  <>
    {/* Main story Short: Pak Rahmat Menanam Sendok (9:16 vertical, 63.86s, synced Indonesian VO) */}
    <Composition
      id="PakRahmatShort"
      component={PakRahmatShort}
      durationInFrames={DURATION}
      fps={FPS}
      width={1080}
      height={1920}
      defaultProps={{ sub: false, mute: false }}
    />
    {/* Motion-blur sub-frame render (average with ffmpeg tmix, see README_RENDER.md) */}
    <Composition
      id="PakRahmatShortSub"
      component={PakRahmatShort}
      durationInFrames={DURATION * SUB}
      fps={FPS * SUB}
      width={1080}
      height={1920}
      defaultProps={{ sub: true, mute: true }}
    />
    {/* Landscape 16:9 cast sheet for QA */}
    <Composition
      id="PakRahmatCast"
      component={PakRahmatCast}
      durationInFrames={30}
      fps={30}
      width={1920}
      height={1080}
      defaultProps={{ mood: "day" }}
    />

    {/* Original inkbeat-shorts starter compositions kept for lookdev reference */}
    <Composition id="Demo" component={Demo} durationInFrames={30} fps={30} width={1080} height={1920} defaultProps={{ mood: "day", wide: false }} />
    <Composition id="DemoHero" component={Demo} durationInFrames={30} fps={30} width={1080} height={1920} defaultProps={{ mood: "dusk", wide: false, hero: true }} />
    <Composition id="DemoWide" component={Demo} durationInFrames={30} fps={30} width={1080} height={1920} defaultProps={{ mood: "day", wide: true }} />
    {DEMO_MOODS.map((m) => (
      <Composition key={m} id={`Demo-${m}`} component={Demo} durationInFrames={30} fps={30} width={1080} height={1920} defaultProps={{ mood: m, wide: false }} />
    ))}
    <Composition id="DemoCast" component={DemoCast} durationInFrames={30} fps={30} width={1920} height={1080} defaultProps={{ mood: "day" }} />
    <Composition id="DemoMove" component={DemoMove} durationInFrames={MOVE_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ sub: false }} />
    <Composition id="DemoMoveSub" component={DemoMove} durationInFrames={MOVE_FRAMES * SUB} fps={30 * SUB} width={1080} height={1920} defaultProps={{ sub: true }} />
  </>
);
