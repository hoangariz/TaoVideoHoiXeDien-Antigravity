export interface HookMetric {
  label: string;
  value: string;
  accent?: string;
}

export interface ChartBar {
  label: string;
  value: number;
  unit?: string;
  note?: string;
  color?: string;
}

export interface ChecklistItem {
  title: string;
  desc: string;
  color?: string;
}

export interface SceneConfig {
  id: string;
  type: "hook" | "specs" | "chart" | "lfp_science" | "checklist" | "cta";
  durationSec: number;
  accent?: string;
  tag: string;
  headline: string;
  voiceover: string;
  subtitle?: string;
  highlight?: string;
  audioFile?: string;
  // Hook
  gaugeStart?: number;
  gaugeEnd?: number;
  gaugeLabel?: string;
  // Specs
  mythText?: string;
  specLines?: { text: string; color?: string }[];
  // Chart
  bars?: ChartBar[];
  footerNote?: string;
  // LFP Science
  curveLabel?: string;
  batteryMode?: "unbalanced" | "balanced";
  // Checklist
  items?: ChecklistItem[];
  // CTA
  cta?: string;
}

export interface VideoScript {
  title: string;
  fps?: number;
  hasVoice?: boolean;
  voiceFile?: string;
  scenes: SceneConfig[];
}
