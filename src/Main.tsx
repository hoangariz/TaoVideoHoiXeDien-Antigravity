import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { Scene1Hook } from "./components/Scene1Hook";
import { Scene2DataChart } from "./components/Scene2DataChart";
import { Scene3BmsDiagram } from "./components/Scene3BmsDiagram";
import { Scene4Checklist } from "./components/Scene4Checklist";

export const Main: React.FC = () => {
  const frame = useCurrentFrame();
  const progressPct = (frame / 960) * 100;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#020617",
        fontFamily: "Segoe UI, Roboto, Helvetica, Arial, sans-serif",
        backgroundImage:
          "radial-gradient(circle at 20% 20%, rgba(14, 165, 233, 0.16), transparent 45%), radial-gradient(circle at 80% 80%, rgba(34, 197, 94, 0.12), transparent 45%)",
      }}
    >
      {/* Subtle Top Progress Bar */}
      <div
        style={{
          position: "absolute",
          top: 36,
          left: 64,
          right: 64,
          height: 8,
          backgroundColor: "rgba(255,255,255,0.12)",
          borderRadius: 999,
          overflow: "hidden",
          zIndex: 10,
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
        <Scene1Hook />
      </Sequence>

      <Sequence from={180} durationInFrames={270}>
        <Scene2DataChart />
      </Sequence>

      <Sequence from={450} durationInFrames={270}>
        <Scene3BmsDiagram />
      </Sequence>

      <Sequence from={720} durationInFrames={240}>
        <Scene4Checklist />
      </Sequence>
    </AbsoluteFill>
  );
};
