import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BarChart3, CheckCircle2 } from "lucide-react";

const DATA = [
  { label: "Xe mới xuất xưởng", km: 485, note: "0 km", color: "#38bdf8" },
  { label: "Chạy 1,6 vạn km", km: 475, note: "-2,1%", color: "#22c55e" },
  { label: "Chạy 3,5 vạn km", km: 456, note: "-6,0%", color: "#a3e635" },
  { label: "Chạy 8,0 vạn km", km: 444, note: "-8,5%", color: "#facc15" },
];

export const Scene2DataChart: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const verdictSpring = spring({
    frame: frame - 150,
    fps,
    config: { damping: 12, stiffness: 130 },
  });

  return (
    <AbsoluteFill
      style={{
        padding: "110px 64px",
        justifyContent: "space-between",
      }}
    >
      {/* Header */}
      <div
        style={{
          transform: `translateY(${(1 - titleSpring) * -40}px)`,
          opacity: titleSpring,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            backgroundColor: "rgba(34, 197, 94, 0.15)",
            border: "2px solid rgba(34, 197, 94, 0.5)",
            padding: "12px 24px",
            borderRadius: 999,
            marginBottom: 24,
          }}
        >
          <BarChart3 size={28} color="#4ade80" />
          <span style={{ color: "#86efac", fontSize: 26, fontWeight: 800 }}>
            SỐ LIỆU THỰC TẾ TỪ CỘNG ĐỒNG VF6
          </span>
        </div>

        <div
          style={{
            color: "#f8fafc",
            fontSize: 52,
            fontWeight: 900,
            lineHeight: 1.25,
          }}
        >
          Quãng đường báo 100% pin theo số ODO
        </div>
      </div>

      {/* Animated Bars */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 34,
          backgroundColor: "rgba(15, 23, 42, 0.85)",
          border: "2px solid rgba(148, 163, 184, 0.2)",
          borderRadius: 36,
          padding: 46,
        }}
      >
        {DATA.map((item, idx) => {
          const delay = 20 + idx * 22;
          const progress = interpolate(frame, [delay, delay + 30], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const widthPct = ((item.km - 350) / (500 - 350)) * 100 * progress;

          return (
            <div key={item.label}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  marginBottom: 12,
                }}
              >
                <span
                  style={{ color: "#e2e8f0", fontSize: 32, fontWeight: 700 }}
                >
                  {item.label}
                </span>
                <span
                  style={{ color: item.color, fontSize: 34, fontWeight: 900 }}
                >
                  {Math.round(item.km * progress)} km{" "}
                  <span style={{ fontSize: 24, color: "#94a3b8" }}>
                    ({item.note})
                  </span>
                </span>
              </div>
              <div
                style={{
                  width: "100%",
                  height: 32,
                  backgroundColor: "#1e293b",
                  borderRadius: 999,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${Math.max(8, widthPct)}%`,
                    height: "100%",
                    backgroundColor: item.color,
                    borderRadius: 999,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Verdict Box */}
      <div
        style={{
          backgroundColor: "rgba(34, 197, 94, 0.16)",
          border: "2px solid #22c55e",
          borderRadius: 30,
          padding: "34px 40px",
          display: "flex",
          alignItems: "center",
          gap: 24,
          transform: `scale(${verdictSpring})`,
          opacity: verdictSpring,
        }}
      >
        <CheckCircle2 size={64} color="#4ade80" style={{ flexShrink: 0 }} />
        <div style={{ color: "#f8fafc", fontSize: 34, lineHeight: 1.4, fontWeight: 700 }}>
          Chạy 80.000 km mới giảm ~8%.
          <br />
          <span style={{ color: "#4ade80" }}>
            Xe mới 2.700 km gần như KHÔNG thể chai pin!
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
