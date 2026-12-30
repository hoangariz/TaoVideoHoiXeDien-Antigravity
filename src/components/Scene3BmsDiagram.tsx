import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Cpu, Gauge, HelpCircle, ArrowDown } from "lucide-react";

export const Scene3BmsDiagram: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const steps = [
    {
      icon: <Gauge size={44} color="#fbbf24" />,
      title: "1. Xe đi quá ít / Để lâu một chỗ",
      desc: "7 tháng đi 2.700 km, ít chu kỳ xả - sạc sâu.",
      color: "#fbbf24",
    },
    {
      icon: <Cpu size={44} color="#38bdf8" />,
      title: "2. BMS chưa cân bằng đủ Cell pin",
      desc: "Hệ thống quản lý pin (BMS) đọc lệch điện áp tạm thời.",
      color: "#38bdf8",
    },
    {
      icon: <HelpCircle size={44} color="#f87171" />,
      title: "3. Đồng hồ báo tụt km “ảo”",
      desc: "Con số trên màn hình chỉ là ƯỚC LƯỢNG theo thói quen lái.",
      color: "#f87171",
    },
  ];

  return (
    <AbsoluteFill
      style={{
        padding: "110px 64px",
        justifyContent: "space-between",
      }}
    >
      <div>
        <div
          style={{
            color: "#38bdf8",
            fontSize: 28,
            fontWeight: 800,
            letterSpacing: 1.5,
            marginBottom: 16,
          }}
        >
          GIẢI MÃ KỸ THUẬT
        </div>
        <div
          style={{
            color: "#f8fafc",
            fontSize: 54,
            fontWeight: 900,
            lineHeight: 1.25,
          }}
        >
          Tại sao đi ít mà số km lại tụt nhanh?
        </div>
      </div>

      {/* Animated Flow Diagram */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 18,
        }}
      >
        {steps.map((s, idx) => {
          const sSpring = spring({
            frame: frame - idx * 45,
            fps,
            config: { damping: 14, stiffness: 120 },
          });

          const arrowOpacity = interpolate(
            frame,
            [idx * 45 + 25, idx * 45 + 45],
            [0, 1],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
          );

          return (
            <React.Fragment key={s.title}>
              <div
                style={{
                  width: "100%",
                  backgroundColor: "rgba(15, 23, 42, 0.9)",
                  border: `2px solid ${s.color}`,
                  borderRadius: 28,
                  padding: "32px 36px",
                  display: "flex",
                  alignItems: "center",
                  gap: 28,
                  transform: `translateX(${(1 - sSpring) * 60}px)`,
                  opacity: sSpring,
                }}
              >
                <div
                  style={{
                    width: 86,
                    height: 86,
                    borderRadius: 22,
                    backgroundColor: "rgba(30, 41, 59, 0.9)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  {s.icon}
                </div>
                <div>
                  <div
                    style={{
                      color: s.color,
                      fontSize: 34,
                      fontWeight: 800,
                      marginBottom: 8,
                    }}
                  >
                    {s.title}
                  </div>
                  <div
                    style={{
                      color: "#cbd5e1",
                      fontSize: 28,
                      lineHeight: 1.4,
                    }}
                  >
                    {s.desc}
                  </div>
                </div>
              </div>

              {idx < steps.length - 1 && (
                <div style={{ opacity: arrowOpacity }}>
                  <ArrowDown size={42} color="#64748b" />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Key Takeaway */}
      <div
        style={{
          textAlign: "center",
          backgroundColor: "rgba(56, 189, 248, 0.14)",
          borderRadius: 24,
          padding: "26px 32px",
          color: "#bae6fd",
          fontSize: 32,
          fontWeight: 700,
        }}
      >
        💡 Xe chạy đều + quen chân ga, số km tự tăng lại!
      </div>
    </AbsoluteFill>
  );
};
