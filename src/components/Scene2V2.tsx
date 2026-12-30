import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CheckCircle2 } from "lucide-react";
import { KenBurnsBg } from "./KenBurnsBg";

const DATA = [
  { label: "Xe mới xuất xưởng", km: 485, note: "0 km", color: "#38bdf8" },
  { label: "Chạy 1,6 vạn km", km: 475, note: "-2,1%", color: "#4ade80" },
  { label: "Chạy 3,5 vạn km", km: 456, note: "-6,0%", color: "#a3e635" },
  { label: "Chạy 8,0 vạn km", km: 444, note: "-8,5%", color: "#facc15" },
];

export const Scene2V2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const verdictSpring = spring({
    frame: frame - 140,
    fps,
    config: { damping: 12, stiffness: 130 },
  });

  return (
    <AbsoluteFill>
      <KenBurnsBg src="assets/ev-cockpit.jpg" duration={270} startScale={1.06} endScale={1.16} overlayOpacity={0.6} />

      <AbsoluteFill
        style={{
          padding: "110px 60px",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            transform: `translateY(${(1 - titleSpring) * -35}px)`,
            opacity: titleSpring,
          }}
        >
          <div
            style={{
              color: "#4ade80",
              fontSize: 28,
              fontWeight: 800,
              letterSpacing: 2,
              marginBottom: 14,
              textShadow: "0 4px 16px rgba(0,0,0,0.8)",
            }}
          >
            ĐỐI CHỨNG THỰC TẾ CỘNG ĐỒNG
          </div>
          <div
            style={{
              color: "#ffffff",
              fontSize: 56,
              fontWeight: 900,
              lineHeight: 1.2,
              textShadow: "0 8px 30px rgba(0,0,0,0.9)",
            }}
          >
            100% pin đi được bao xa theo số ODO?
          </div>
        </div>

        {/* Sleek Glassmorphic Chart */}
        <div
          style={{
            backdropFilter: "blur(18px)",
            backgroundColor: "rgba(15, 23, 42, 0.58)",
            border: "1px solid rgba(255, 255, 255, 0.14)",
            borderRadius: 32,
            padding: "42px 40px",
            display: "flex",
            flexDirection: "column",
            gap: 32,
          }}
        >
          {DATA.map((item, idx) => {
            const delay = 18 + idx * 22;
            const progress = interpolate(frame, [delay, delay + 28], [0, 1], {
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
                    marginBottom: 10,
                  }}
                >
                  <span style={{ color: "#f1f5f9", fontSize: 32, fontWeight: 700 }}>
                    {item.label}
                  </span>
                  <span style={{ color: item.color, fontSize: 34, fontWeight: 900 }}>
                    {Math.round(item.km * progress)} km{" "}
                    <span style={{ fontSize: 24, color: "#94a3b8" }}>
                      ({item.note})
                    </span>
                  </span>
                </div>
                <div
                  style={{
                    width: "100%",
                    height: 22,
                    backgroundColor: "rgba(255,255,255,0.1)",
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
                      boxShadow: `0 0 18px ${item.color}`,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Verdict */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 22,
            backdropFilter: "blur(16px)",
            backgroundColor: "rgba(22, 163, 74, 0.25)",
            borderLeft: "6px solid #4ade80",
            borderRadius: 22,
            padding: "28px 34px",
            transform: `scale(${verdictSpring})`,
            opacity: verdictSpring,
          }}
        >
          <CheckCircle2 size={58} color="#4ade80" style={{ flexShrink: 0 }} />
          <div style={{ color: "#ffffff", fontSize: 34, fontWeight: 700, lineHeight: 1.35 }}>
            Chạy 80.000 km mới giảm ~8%.
            <br />
            <span style={{ color: "#4ade80" }}>
              2.700 km gần như KHÔNG thể chai pin!
            </span>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
