import fs from "fs";
import path from "path";
import { execSync } from "child_process";

const caseDir = process.argv[2];
if (!caseDir) {
  console.error("Cách dùng: node scripts/render_case.mjs cases/case_01_vf6_pin");
  process.exit(1);
}

const absCase = path.resolve(caseDir);
const scriptPath = path.join(absCase, "script.json");
if (!fs.existsSync(scriptPath)) {
  console.error(`Không tìm thấy ${scriptPath}`);
  process.exit(1);
}

const script = JSON.parse(fs.readFileSync(scriptPath, "utf-8"));
const caseName = path.basename(absCase);
const publicCaseDir = path.resolve("public", "current_case");

fs.rmSync(publicCaseDir, { recursive: true, force: true });
fs.mkdirSync(publicCaseDir, { recursive: true });

// Copy từng file audio cảnh vào public/current_case/audio/ để Remotion phát khớp từng Sequence
const srcAudioDir = path.join(absCase, "audio");
if (fs.existsSync(srcAudioDir)) {
  fs.cpSync(srcAudioDir, path.join(publicCaseDir, "audio"), { recursive: true });
  for (const scene of script.scenes || []) {
    if (scene.audioFile) {
      scene.audioFile = `current_case/${scene.audioFile.replace(/^\/+/, "")}`;
    }
  }
}

const caseAssetsDir = path.join(absCase, "assets");
if (fs.existsSync(caseAssetsDir)) {
  fs.cpSync(caseAssetsDir, path.join(publicCaseDir, "assets"), { recursive: true });
}

const tempPropsPath = path.join(publicCaseDir, "props.json");
fs.writeFileSync(tempPropsPath, JSON.stringify(script, null, 2), "utf-8");

const outMp4 = path.resolve("out", `${caseName}.mp4`);
console.log(`Đang render ${outMp4}...`);
execSync(`npx.cmd remotion render DynamicVideo "${outMp4}" --props="${tempPropsPath}"`, {
  stdio: "inherit",
});
console.log(`\nHoàn tất! Video đã lưu tại: ${outMp4}`);
