# Pipeline Tự Động Tạo Video Ngách Xe Điện (Remotion V2 + VieNeu-TTS)

## Cấu trúc thư mục
- `prompts/script_prompt.md`: Prompt & JSON Schema chuẩn để AI biến bài viết Facebook thành `script.json` (lọc sạch comment quảng cáo, chia 4 cảnh, viết lời thoại chuẩn TTS).
- `scripts/gen_voice.py`: Gọi **VieNeu-TTS** (`pnnbao97/VieNeu-TTS`) tạo giọng đọc cho từng cảnh, ghép thành `voice.wav`, xuất `sub.srt` và tự cập nhật thời lượng từng cảnh vào `script.json`.
- `scripts/render_case.mjs`: Đóng gói tài nguyên của case và gọi Remotion `DynamicVideo` render ra `out/<ten_case>.mp4`.
- `public/assets/`: Kho ảnh nền 3D/Studio dùng chung (`ev-suv.jpg`, `ev-cockpit.jpg`, `ev-battery.jpg`).
- `cases/<ten_case>/`: Nơi chứa từng bài viết (`raw_post.txt`, `script.json`, `voice.wav`, `sub.srt`, `assets/`).

---

## Quy trình 3 bước cho mỗi video mới

### Bước 1: Tạo `script.json`
Tạo thư mục `cases/case_02_ten_loi/`, bỏ bài viết + comment vào `raw_post.txt` (và ảnh thật vào `assets/` nếu có).
Nhắn cho AI: *"Đọc `prompts/script_prompt.md` và `cases/case_02_ten_loi/raw_post.txt`, xuất `cases/case_02_ten_loi/script.json`."*

### Bước 2: Tạo Voice + SRT bằng VieNeu-TTS (chạy 0 tốn token)
Cài đặt 1 lần:
```bash
pip install vieneu
```
*(Trên Windows nếu lỗi llama-cpp: `pip install vieneu --extra-index-url https://pnnbao97.github.io/llama-cpp-python-v0.3.16/cpu/`)*

Chạy lệnh tạo voice & tự khớp thời lượng cảnh:
```bash
python scripts/gen_voice.py cases/case_02_ten_loi
```

### Bước 3: Render ra Video MP4 (chạy 0 tốn token)
```bash
node scripts/render_case.mjs cases/case_02_ten_loi
```
Video hoàn chỉnh sẽ xuất ra tại `out/case_02_ten_loi.mp4`.

---

## Cài đặt trên máy tính khác (qua Git)

1. Cài sẵn **Node.js** (v20+), **Python** (3.10–3.14) và **Git**.
2. Clone repo về máy mới và cài thư viện:
   ```bash
   git clone <URL_REPO_CUA_BAN>
   cd VideoHoiXeDien
   npm install
   pip install vieneu --extra-index-url https://pnnbao97.github.io/llama-cpp-python-v0.3.16/cpu/
   ```
3. Ở lần chạy đầu tiên trên máy mới, `VieNeu-TTS` sẽ tự tải model giọng đọc và `Remotion` sẽ tự tải trình duyệt headless + `ffmpeg` (chỉ tải 1 lần duy nhất).
4. Sau đó chạy `python scripts/gen_voice.py ...` và `node scripts/render_case.mjs ...` bình thường.
