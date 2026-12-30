import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { Scene1V2 } from "./components/Scene1V2";
import { Scene2V2 } from "./components/Scene2V2";
import { Scene3V2 } from "./components/Scene3V2";
import { Scene4V2 } from "./components/Scene4V2";

export const MainV2: React.FC = () => {
  const frame = useCurrentFrame();
  const progressPct = (frame / 960) * 100;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#020617",
        fontFamily: "Segoe UI, Roboto, Helvetica, Arial, sans-serif",
      }}
    >
      {/* Subtle Top Progress Bar */}
      <div
        style={{
          position: "absolute",
          top: 36,
          left: 60,
          right: 60,
          height: 7,
          backgroundColor: "rgba(255,255,255,0.16)",
          borderRadius: 999,
          overflow: "hidden",
          zIndex: 20,
        }}
      >
        <div
          style={{
            width: `${progressPct}%`,
            height: "100%",
            background: "linear-gradient(90deg, #38bdf8, #4ade80)",
          }}
        />
      </div>

      <Sequence from={0} durationInFrames={180}>
        <Scene1V2 />
      </Sequence>

      <Sequence from={180} durationInFrames={270}>
        <Scene2V2 />
      </Sequence>

      <Sequence from={450} durationInFrames={270}>
        <Scene3V2 />
      </Sequence>

      <Sequence from={720} durationInFrames={240}>
        <Scene4V2 />
      </Sequence>
    </AbsoluteFill>
  );
};
