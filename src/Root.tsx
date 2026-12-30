import React from "react";
import { Composition } from "remotion";
import { Main } from "./Main";
import { MainV2 } from "./MainV2";
import { MainV3 } from "./MainV3";
import { MainV4 } from "./MainV4";
import { MainV5 } from "./MainV5";
import { DynamicVideo } from "./DynamicVideo";
import { VideoScript } from "./types/script";
import defaultScript from "../cases/case_01_vf6_pin/script.json";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Main"
        component={Main}
        durationInFrames={960}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MainV2"
        component={MainV2}
        durationInFrames={960}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MainV3"
        component={MainV3}
        durationInFrames={720}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MainV4"
        component={MainV4}
        durationInFrames={720}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MainV5"
        component={MainV5}
        durationInFrames={1080}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="DynamicVideo"
        component={DynamicVideo as unknown as React.FC<Record<string, unknown>>}
        defaultProps={defaultScript as unknown as Record<string, unknown>}
        durationInFrames={960}
        fps={30}
        width={1080}
        height={1920}
        calculateMetadata={({ props }) => {
          const script = props as unknown as VideoScript;
          const fps = script.fps || 30;
          const totalFrames = (script.scenes || []).reduce(
            (acc, s) => acc + Math.max(30, Math.round(s.durationSec * fps)),
            0
          );
          return {
            fps,
            durationInFrames: Math.max(30, totalFrames),
          };
        }}
      />
    </>
  );
};
