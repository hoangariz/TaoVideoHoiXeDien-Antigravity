import React from "react";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Stickman } from "./components/Stickman";
import {
  AnimatedBatteryPack,
  AnimatedEvCar,
  AnimatedGauge,
  SubtitleTrack,
  TechGridBg,
} from "./components/EvVectors";

// Vùng sân khấu chính: chừa 260px trên, 145px phải, và 630px dưới (460px UI TikTok + 170px dải Subtitle!)
const STAGE_STYLE: React.CSSProperties = {
  paddingTop: 260,
  paddingBottom: 630,
  paddingLeft: 56,
  paddingRight: 145,
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
};

const Beat1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 11, stiffness: 170 } });
  const km = interpolate(frame, [10, 65], [478, 452], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill>
      <TechGridBg accent="#ef4444" />
      <AbsoluteFill style={STAGE_STYLE}>
        <div style={{ transform: `scale(${pop})`, transformOrigin: "left center" }}>
          <div style={{ color: "#f87171", fontSize: 28, fontWeight: 900, letterSpacing: 1.5, marginBottom: 10 }}>
            CÂU HỎI TỪ CHỦ XE VF6
          </div>
          <div style={{ color: "#fff", fontSize: 58, fontWeight: 900, lineHeight: 1.15 }}>
            Mới đi <span style={{ color: "#38bdf8" }}>2.700 km</span>
            <br />
            pin đã tụt?!
          </div>
        </div>

        {/* Animated Vector Stage: Stickman + Gauge + EV Car */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <Stickman pose="panicked" scale={0.95} />
            <AnimatedGauge value={km} max={500} color="#f87171" label="BÁO 100% PIN" />
          </div>
          <AnimatedEvCar scale={0.92} driving={true} />
        </div>
      </AbsoluteFill>

      <SubtitleTrack text="Xe mới đi 2.700 km mà báo tụt km, có phải chai pin?" highlight="chai pin" />
    </AbsoluteFill>
  );
};

const Beat2Twist: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const flyX = interpolate(frame, [18, 48], [0, 950], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const flyRot = interpolate(frame, [18, 48], [0, 35], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const punch = spring({ frame: frame - 26, fps, config: { damping: 10, stiffness: 170 } });

  return (
    <AbsoluteFill>
      <TechGridBg accent="#4ade80" />
      <AbsoluteFill style={STAGE_STYLE}>
        <div
          style={{
            backgroundColor: "#7f1d1d",
            border: "4px solid #ef4444",
            borderRadius: 20,
            padding: "20px 28px",
            color: "#fecaca",
            fontSize: 48,
            fontWeight: 900,
            textAlign: "center",
            transform: `translateX(${flyX}px) rotate(${flyRot}deg)`,
          }}
        >
          ❌ PIN CHAI SỚM?
        </div>

        <div style={{ transform: `scale(${punch})` }}>
          <div style={{ color: "#4ade80", fontSize: 64, fontWeight: 900 }}>TỈNH LẠI ĐI!</div>
          <div style={{ color: "#f8fafc", fontSize: 42, fontWeight: 800, marginTop: 10 }}>
            Mới 2.700 km <span style={{ color: "#facc15" }}>KHÔNG THỂ</span> chai pin!
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "center" }}>
          <Stickman pose="slap" scale={1.15} color="#4ade80" />
        </div>
      </AbsoluteFill>

      <SubtitleTrack text="Khoan đã! Mới đi hơn 2 nghìn cây thì chưa thể chai pin đâu!" highlight="chưa thể chai pin" />
    </AbsoluteFill>
  );
};

const Beat3Proof: React.FC = () => {
  const frame = useCurrentFrame();
  const rows = [
    { odo: "Mới", km: 485, color: "#38bdf8" },
    { odo: "1,6 vạn", km: 475, color: "#4ade80" },
    { odo: "3,5 vạn", km: 456, color: "#a3e635" },
    { odo: "8,0 vạn", km: 444, color: "#facc15" },
  ];

  return (
    <AbsoluteFill>
      <TechGridBg accent="#38bdf8" />
      <AbsoluteFill style={STAGE_STYLE}>
        <div>
          <div style={{ color: "#38bdf8", fontSize: 28, fontWeight: 800, marginBottom: 8 }}>
            SỐ LIỆU THẬT TỪ CỘNG ĐỒNG VF6
          </div>
          <div style={{ color: "#fff", fontSize: 50, fontWeight: 900, lineHeight: 1.15 }}>
            8 vạn km mới mất ~8%!
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {rows.map((r, i) => {
            const p = interpolate(frame, [i * 18, i * 18 + 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            const widthPct = ((r.km - 360) / (500 - 360)) * 100 * p;
            return (
              <div key={r.odo} style={{ backgroundColor: "rgba(15,23,42,0.85)", borderRadius: 16, padding: "16px 22px", border: "1px solid rgba(255,255,255,0.12)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <span style={{ color: "#e2e8f0", fontSize: 30, fontWeight: 700 }}>{r.odo}</span>
                  <span style={{ color: r.color, fontSize: 32, fontWeight: 900 }}>{Math.round(r.km * p)} km</span>
                </div>
                <div style={{ height: 14, backgroundColor: "#1e293b", borderRadius: 999, overflow: "hidden" }}>
                  <div style={{ width: `${Math.max(6, widthPct)}%`, height: "100%", backgroundColor: r.color }} />
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <Stickman pose="pointing" scale={0.78} />
          <div style={{ color: "#86efac", fontSize: 32, fontWeight: 800 }}>
            Thủ phạm nằm ở đây này 👉
          </div>
        </div>
      </AbsoluteFill>

      <SubtitleTrack text="Anh em chạy 8 vạn km mà pin vẫn còn tới 444 cây số." highlight="444 cây số" />
    </AbsoluteFill>
  );
};

const Beat4Reason: React.FC = () => {
  return (
    <AbsoluteFill>
      <TechGridBg accent="#fbbf24" />
      <AbsoluteFill style={STAGE_STYLE}>
        <div>
          <div style={{ color: "#fbbf24", fontSize: 28, fontWeight: 800, marginBottom: 8 }}>
            NGUYÊN NHÂN KỸ THUẬT
          </div>
          <div style={{ color: "#fff", fontSize: 52, fontWeight: 900, lineHeight: 1.18 }}>
            Đi ít quá → <span style={{ color: "#f87171" }}>Cell lệch tạm thời!</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
          <AnimatedBatteryPack mode="unbalanced" scale={1.15} />
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <Stickman pose="lazy" scale={0.85} color="#fbbf24" />
            <div style={{ color: "#cbd5e1", fontSize: 30, fontWeight: 700, lineHeight: 1.35 }}>
              Cất xe lâu → BMS chưa cân bằng cell → Đồng hồ báo tụt “ảo”.
            </div>
          </div>
        </div>
      </AbsoluteFill>

      <SubtitleTrack text="Do xe đi ít, mạch BMS chưa cân bằng lại cell nên báo tụt ảo." highlight="BMS chưa cân bằng" />
    </AbsoluteFill>
  );
};

const Beat5Fix: React.FC = () => {
  const frame = useCurrentFrame();
  const items = [
    { num: "1", text: "Sạc đầy 100% định kỳ cân bằng Cell", color: "#4ade80" },
    { num: "2", text: "Reset hành trình A/B về 0 để đo lại", color: "#38bdf8" },
    { num: "3", text: "Chạy đều hơn — số km tự tăng lại!", color: "#fbbf24" },
  ];

  return (
    <AbsoluteFill>
      <TechGridBg accent="#4ade80" />
      <AbsoluteFill style={STAGE_STYLE}>
        <div style={{ color: "#4ade80", fontSize: 52, fontWeight: 900, lineHeight: 1.15 }}>
          3 BƯỚC LÀM NGAY:
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {items.map((it, idx) => {
            const s = interpolate(frame, [idx * 30, idx * 30 + 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            return (
              <div
                key={it.num}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                  backgroundColor: "rgba(15, 23, 42, 0.88)",
                  borderLeft: `8px solid ${it.color}`,
                  borderRadius: 18,
                  padding: "18px 22px",
                  opacity: s,
                }}
              >
                <span style={{ color: it.color, fontSize: 42, fontWeight: 900 }}>{it.num}.</span>
                <span style={{ color: "#f8fafc", fontSize: 31, fontWeight: 800 }}>{it.text}</span>
              </div>
            );
          })}
        </div>

        <div style={{ display: "flex", justifyContent: "center" }}>
          <AnimatedBatteryPack mode="balanced" scale={0.85} />
        </div>
      </AbsoluteFill>

      <SubtitleTrack text="Chỉ cần sạc đầy 100%, reset hành trình và chạy đều hơn." highlight="sạc đầy 100%" />
    </AbsoluteFill>
  );
};

const Beat6Cta: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 10, stiffness: 160 } });

  return (
    <AbsoluteFill>
      <TechGridBg accent="#4ade80" />
      <AbsoluteFill style={STAGE_STYLE}>
        <div style={{ transform: `scale(${pop})`, textAlign: "center" }}>
          <div style={{ color: "#4ade80", fontSize: 54, fontWeight: 900, lineHeight: 1.2 }}>
            XE BẠN 100% PIN
            <br />
            BÁO BAO NHIÊU KM?
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
          <Stickman pose="happy" scale={1.15} color="#4ade80" />
          <div
            style={{
              background: "linear-gradient(90deg, #0284c7, #16a34a)",
              borderRadius: 20,
              padding: "20px 30px",
              color: "#fff",
              fontSize: 32,
              fontWeight: 900,
            }}
          >
            COMMENT BÊN DƯỚI NHÉ! 👇
          </div>
        </div>
      </AbsoluteFill>

      <SubtitleTrack text="Xe bạn sạc đầy đang báo bao nhiêu km? Bình luận bên dưới nhé!" highlight="bao nhiêu km" />
    </AbsoluteFill>
  );
};

export const MainV4: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#060b19",
        fontFamily: "Segoe UI, Roboto, Helvetica, Arial, sans-serif",
      }}
    >
      <Sequence from={0} durationInFrames={105}>
        <Beat1Hook />
      </Sequence>
      <Sequence from={105} durationInFrames={105}>
        <Beat2Twist />
      </Sequence>
      <Sequence from={210} durationInFrames={150}>
        <Beat3Proof />
      </Sequence>
      <Sequence from={360} durationInFrames={135}>
        <Beat4Reason />
      </Sequence>
      <Sequence from={495} durationInFrames={135}>
        <Beat5Fix />
      </Sequence>
      <Sequence from={630} durationInFrames={90}>
        <Beat6Cta />
      </Sequence>
    </AbsoluteFill>
  );
};
