"""
Script tự động tạo voice từng cảnh bằng VieNeu-TTS (https://github.com/pnnbao97/VieNeu-TTS),
dùng FFmpeg (atempo + loudnorm) để tăng tốc 1.05x giữ nguyên độ trong trẻo và cân bằng âm lượng đều nhau,
ghép thành 1 file voice.wav tổng, xuất phụ đề sub.srt và tự động cập nhật durationSec vào script.json.

Cách dùng:
    python scripts/gen_voice.py cases/case_01_vf6_pin
    python scripts/gen_voice.py cases/case_01_vf6_pin --voice "Hải Đăng" --speed 1.05
"""

import argparse
import json
import shutil
import subprocess
import sys
import wave
from pathlib import Path

try:
    from vieneu import Vieneu
except ImportError:
    print("[LỖI] Chưa cài thư viện 'vieneu'.")
    sys.exit(1)


def find_ffmpeg() -> str:
    """Tìm ffmpeg.exe trong PATH hoặc trong node_modules của Remotion."""
    in_path = shutil.which("ffmpeg")
    if in_path:
        return in_path
    project_root = Path(__file__).resolve().parent.parent
    for candidate in project_root.glob("node_modules/@remotion/compositor-*/ffmpeg.exe"):
        return str(candidate)
    raise FileNotFoundError("Không tìm thấy ffmpeg.exe trong PATH hoặc node_modules/@remotion.")


def format_srt_time(seconds: float) -> str:
    ms = int(round(seconds * 1000))
    hrs = ms // 3_600_000
    ms %= 3_600_000
    mins = ms // 60_000
    ms %= 60_000
    secs = ms // 1000
    ms %= 1000
    return f"{hrs:02d}:{mins:02d}:{secs:02d},{ms:03d}"


def get_wav_duration(wav_path: Path) -> float:
    with wave.open(str(wav_path), "rb") as wf:
        return wf.getnframes() / float(wf.getframerate())


def process_wav_with_ffmpeg(wav_path: Path, speed: float, ffmpeg_bin: str) -> None:
    """Dùng ffmpeg atempo + loudnorm để giữ độ trong của giọng và cân bằng âm lượng đều giữa các cảnh."""
    temp_out = wav_path.with_suffix(".tmp.wav")
    filters = []
    if abs(speed - 1.0) >= 0.01:
        filters.append(f"atempo={speed}")
    filters.append("loudnorm=I=-16:TP=-1.5:LRA=11")
    af = ",".join(filters)

    cmd = [
        ffmpeg_bin,
        "-y",
        "-i",
        str(wav_path),
        "-af",
        af,
        "-c:a",
        "pcm_s16le",
        str(temp_out),
    ]
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    temp_out.replace(wav_path)


def merge_wavs_with_padding(
    wav_items: list[tuple[Path, float]], out_path: Path, pad_sec: float = 0.25
) -> None:
    if not wav_items:
        return

    with wave.open(str(wav_items[0][0]), "rb") as first:
        params = first.getparams()
        sample_width = first.getsampwidth()
        n_channels = first.getnchannels()
        framerate = first.getframerate()

    silence_frames = int(pad_sec * framerate)
    silence_bytes = b"\x00" * (silence_frames * n_channels * sample_width)

    with wave.open(str(out_path), "wb") as out_wf:
        out_wf.setparams(params)
        for idx, (wav_path, _) in enumerate(wav_items):
            with wave.open(str(wav_path), "rb") as wf:
                out_wf.writeframes(wf.readframes(wf.getnframes()))
            if idx < len(wav_items) - 1:
                out_wf.writeframes(silence_bytes)


def main():
    parser = argparse.ArgumentParser(description="Generate voiceover & SRT using VieNeu-TTS")
    parser.add_argument("case_dir", help="Thư mục case chứa script.json")
    parser.add_argument("--voice", default="Hải Đăng", help="ID giọng preset của VieNeu (mặc định: Hải Đăng)")
    parser.add_argument("--speed", type=float, default=1.05, help="Tốc độ đọc (mặc định: 1.05)")
    parser.add_argument("--ref-audio", default=None, help="Đường dẫn file wav mẫu để clone giọng (3-5s)")
    parser.add_argument("--ref-text", default=None, help="Transcript của file ref-audio")
    parser.add_argument("--pad", type=float, default=0.25, help="Khoảng nghỉ (giây) giữa các cảnh")
    args = parser.parse_args()

    case_dir = Path(args.case_dir).resolve()
    script_path = case_dir / "script.json"
    if not script_path.exists():
        print(f"[LỖI] Không tìm thấy {script_path}")
        sys.exit(1)

    ffmpeg_bin = find_ffmpeg()
    with open(script_path, "r", encoding="utf-8") as f:
        script = json.load(f)

    audio_dir = case_dir / "audio"
    audio_dir.mkdir(parents=True, exist_ok=True)

    print(f"Đang khởi tạo VieNeu-TTS (Giọng: {args.voice}, Tốc độ: {args.speed}x, FFmpeg loudnorm)...")
    tts = Vieneu()
    preset_voice = tts.get_preset_voice(args.voice) if args.voice else None

    wav_items: list[tuple[Path, float]] = []
    srt_lines: list[str] = []
    current_time = 0.0

    for idx, scene in enumerate(script.get("scenes", []), start=1):
        text = scene.get("voiceover", "").replace("-", " ").strip()
        scene_id = scene.get("id", f"scene_{idx:02d}")
        if not text:
            continue

        out_wav = audio_dir / f"{scene_id}.wav"
        print(f"  Đang tạo giọng cho {scene_id}: {text[:60]}...")

        if args.ref_audio and args.ref_text:
            audio = tts.infer(text=text, ref_audio=args.ref_audio, ref_text=args.ref_text)
        elif preset_voice is not None:
            audio = tts.infer(text=text, voice=preset_voice)
        else:
            audio = tts.infer(text=text)

        tts.save(audio, str(out_wav))
        process_wav_with_ffmpeg(out_wav, args.speed, ffmpeg_bin)

        dur = get_wav_duration(out_wav)
        scene_total_dur = round(dur + args.pad, 2)

        scene["durationSec"] = scene_total_dur
        scene["audioFile"] = f"audio/{scene_id}.wav"

        start_str = format_srt_time(current_time)
        end_str = format_srt_time(current_time + dur)
        srt_lines.append(f"{idx}\n{start_str} --> {end_str}\n{text}\n")

        wav_items.append((out_wav, dur))
        current_time += scene_total_dur

    merged_wav = case_dir / "voice.wav"
    merge_wavs_with_padding(wav_items, merged_wav, pad_sec=args.pad)

    srt_path = case_dir / "sub.srt"
    with open(srt_path, "w", encoding="utf-8") as f:
        f.write("\n".join(srt_lines))

    script["hasVoice"] = True
    script["voiceFile"] = "voice.wav"
    with open(script_path, "w", encoding="utf-8") as f:
        json.dump(script, f, ensure_ascii=False, indent=2)

    print("\n[HOÀN TẤT]")
    print(f"  - Tổng thời lượng: {current_time:.2f}s (tốc độ {args.speed}x)")
    print(f"  - Audio tổng: {merged_wav}")
    print(f"  - Phụ đề SRT: {srt_path}")


if __name__ == "__main__":
    main()
