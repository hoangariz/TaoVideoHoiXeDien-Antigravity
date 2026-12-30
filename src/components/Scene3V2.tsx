import React from "react";
import {
  AbsoluteFill,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Cpu, Gauge, AlertCircle } from "lucide-react";
import { KenBurnsBg } from "./KenBurnsBg";

export const Scene3V2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const pills = [
    {
      icon: <Gauge size={34} color="#fbbf24" />,
      text: "1. Đi ít / Cất xe lâu → Ít chu kỳ xả - sạc sâu",
      color: "#fbbf24",
    },
    {
      icon: <Cpu size={34} color="#38bdf8" />,
      text: "2. Hệ thống BMS chưa kịp cân bằng các Cell pin",
      color: "#38bdf8",
    },
    {
      icon: <AlertCircle size={34} color="#f87171" />,
      text: "3. Đồng hồ ước lượng (GOM) báo tụt km “ảo”",
      color: "#f87171",
    },
  ];

  return (
    <AbsoluteFill>
      {/* Keep center open so the glowing X-ray battery pack shines! */}
      <KenBurnsBg src="assets/ev-battery.jpg" duration={270} startScale={1.0} endScale={1.1} overlayOpacity={0.28} />

      <AbsoluteFill
        style={{
          padding: "110px 60px",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            transform: `translateY(${(1 - titleSpring) * -30}px)`,
            opacity: titleSpring,
          }}
        >
          <div
            style={{
              color: "#38bdf8",
              fontSize: 28,
              fontWeight: 800,
              letterSpacing: 2,
              marginBottom: 12,
              textShadow: "0 4px 16px rgba(0,0,0,0.85)",
            }}
          >
            GIẢI MÃ KỸ THUẬT
          </div>
          <div
            style={{
              color: "#ffffff",
              fontSize: 56,
              fontWeight: 900,
              lineHeight: 1.2,
              textShadow: "0 8px 32px rgba(0,0,0,0.9)",
            }}
          >
            Tại sao đi ít mà số km lại tụt nhanh?
          </div>
        </div>

        {/* Bottom stacked sleek pills leaving middle battery visible */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {pills.map((p, idx) => {
            const pSpring = spring({
              frame: frame - idx * 40,
              fps,
              config: { damping: 14, stiffness: 125 },
            });

            return (
              <div
                key={p.text}
                style={{
                  backdropFilter: "blur(16px)",
                  backgroundColor: "rgba(15, 23, 42, 0.72)",
                  borderLeft: `6px solid ${p.color}`,
                  borderRadius: 20,
                  padding: "24px 28px",
                  display: "flex",
                  alignItems: "center",
                  gap: 20,
                  transform: `translateX(${(1 - pSpring) * 60}px)`,
                  opacity: pSpring,
                }}
              >
                <div style={{ flexShrink: 0 }}>{p.icon}</div>
                <div
                  style={{
                    color: "#f8fafc",
                    fontSize: 31,
                    fontWeight: 700,
                    lineHeight: 1.35,
                  }}
                >
                  {p.text}
                </div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
