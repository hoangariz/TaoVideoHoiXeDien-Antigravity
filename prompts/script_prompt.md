# Prompt Chuyển Bài Viết Facebook Thành `script.json` (Ngách Xe Điện)

Khi người dùng đưa cho bạn một bài viết + bình luận từ hội nhóm Facebook (thường có bình luận quảng cáo, spam, hỏi lạc đề), hãy thực hiện đúng quy trình sau và **chỉ xuất ra file `script.json`** theo đúng schema bên dưới.

## Quy tắc lọc & biên tập nội dung
1. **Lọc bỏ rác:** Xóa toàn bộ bình luận quảng cáo (phim cách nhiệt, cam hành trình, phụ kiện Shopee, số điện thoại môi giới), bình luận trêu đùa/cà khịa, hoặc câu hỏi lạc đề.
2. **Tổng hợp kỹ thuật chính xác:** Xác định đúng *Triệu chứng → Đối chứng thực tế từ chủ xe khác → Nguyên nhân kỹ thuật → 3 bước xử lý*.
3. **Ẩn danh cộng đồng:** Không đưa tên thật hay link cá nhân của người đăng/người bình luận vào video.
4. **Lời thoại (`voiceover`) chuẩn cho VieNeu-TTS & Hook 3 giây đầu:**
   - **Cảnh 1 (Hook 3 giây đầu):** Bắt buộc viết cực ngắn và gắt (chỉ **10–15 từ**, đọc trong 3–3.5 giây), đánh thẳng vào nỗi sợ mất tiền, sai lầm phổ biến hoặc câu hỏi gây tò mò ngay lập tức (vd: *"Mới chạy hai nghìn bảy trăm cây mà tụt pin? Khoan vội kết luận chai pin!"*).
   - Viết tiếng Việt tự nhiên, ngắt câu rõ ràng bằng dấu phẩy `,` và dấu chấm `.` để TTS đọc có nhịp nghỉ.
   - **TUYỆT ĐỐI KHÔNG dùng dấu gạch ngang `-` hay dấu gạch chéo `/` trong `voiceover`** (vì TTS sẽ đọc thành chữ "gạch ngang"!). Ví dụ: viết `VF6`, `LFP`, `BMS` (hoặc `Vê Ép Sáu`), viết `"20 đến 90 phần trăm"` thay cho `"20-90%"`, viết `"hành trình A và B"` thay cho `"A/B"`.
   - Viết số hoặc đơn vị rõ ràng để TTS đọc chuẩn (vd: `"2 nghìn 700 ki-lô-mét"` -> sửa thành `"2 nghìn 700 cây số"` hoặc `"2700 km"`, `"80 phần trăm"`).
   - Mỗi cảnh giữ lời thoại tự nhiên (khoảng **20–40 từ**, tương đương 6–10 giây/cảnh). **Tổng thời lượng toàn video bắt buộc từ 30 giây trở lên (tối ưu 32–45 giây).**
5. **Bổ sung thông số chính hãng & tài liệu kỹ thuật:**
   - Không chỉ dựa vào bình luận cộng đồng — hãy chủ động tìm kiếm/đối chiếu thêm **thông số kỹ thuật từ nhà sản xuất** (dung lượng pin kWh, quãng đường chuẩn NEDC/WLTP, loại pin LFP/Lithium, khuyến cáo sạc/bảo dưỡng của hãng) và các bài báo/tài liệu kỹ thuật uy tín để làm video chính xác, có chiều sâu và thuyết phục hơn.
6. **Chọn `bgAsset`:**
   - Nếu trong `cases/<case>/assets/` có ảnh thật phù hợp, ưu tiên dùng tên file đó (vd: `"cases/case_01/assets/odo.jpg"`).
   - Nếu không có ảnh thật, dùng kho ảnh mặc định trong `public/assets/`:
     - `"assets/ev-suv.jpg"` (ảnh xe điện studio — hợp cảnh Hook & Checklist)
     - `"assets/ev-cockpit.jpg"` (ảnh táp-lô ban đêm — hợp cảnh số liệu/đồng hồ)
     - `"assets/ev-battery.jpg"` (ảnh khối pin X-ray 3D — hợp cảnh giải thích kỹ thuật BMS/cell pin)

## JSON Schema chuẩn (`script.json`)
```json
{
  "title": "Tiêu đề ngắn gọn của video",
  "fps": 30,
  "hasVoice": false,
  "scenes": [
    {
      "id": "scene_01",
      "type": "hook",
      "durationSec": 6,
      "bgAsset": "assets/ev-suv.jpg",
      "tag": "HỎI ĐÁP XE ĐIỆN",
      "headline": "VF6 Eco mới chạy 2.700 km đã tụt km pin?",
      "voiceover": "Xe điện mới chạy hơn hai nghìn bảy trăm cây mà báo số ki-lô-mét tụt nhanh, liệu có phải pin bị chai sớm?",
      "metrics": [
        { "label": "ODO hiện tại", "value": "2.700 km", "accent": "#38bdf8" },
        { "label": "Báo 100% pin", "value": "455 km ↓", "accent": "#f87171" }
      ],
      "footer": "Có phải pin bị chai sớm như nhiều người lo?"
    },
    {
      "id": "scene_02",
      "type": "chart",
      "durationSec": 9,
      "bgAsset": "assets/ev-cockpit.jpg",
      "tag": "ĐỐI CHỨNG THỰC TẾ CỘNG ĐỒNG",
      "headline": "100% pin đi được bao xa theo số ODO?",
      "voiceover": "Nhìn số liệu thực tế từ anh em chạy V-F-6: xe chạy tám vạn cây mới giảm khoảng tám phần trăm, nên mới hơn hai nghìn cây gần như không thể chai pin.",
      "bars": [
        { "label": "Xe mới xuất xưởng", "value": 485, "unit": "km", "note": "0 km", "color": "#38bdf8" },
        { "label": "Chạy 1,6 vạn km", "value": 475, "unit": "km", "note": "-2,1%", "color": "#4ade80" },
        { "label": "Chạy 3,5 vạn km", "value": 456, "unit": "km", "note": "-6,0%", "color": "#a3e635" },
        { "label": "Chạy 8,0 vạn km", "value": 444, "unit": "km", "note": "-8,5%", "color": "#facc15" }
      ],
      "verdict": "Chạy 80.000 km mới giảm ~8%. Mới 2.700 km gần như KHÔNG thể chai pin!"
    },
    {
      "id": "scene_03",
      "type": "diagram",
      "durationSec": 9,
      "bgAsset": "assets/ev-battery.jpg",
      "tag": "GIẢI MÃ KỸ THUẬT",
      "headline": "Tại sao đi ít mà số km lại tụt nhanh?",
      "voiceover": "Nguyên nhân là xe đi ít và để lâu, hệ thống B-M-S chưa kịp cân bằng các cell pin, khiến đồng hồ ước lượng báo tụt ảo.",
      "steps": [
        { "text": "1. Đi ít / Cất xe lâu → Ít chu kỳ xả - sạc sâu", "color": "#fbbf24" },
        { "text": "2. Hệ thống BMS chưa kịp cân bằng các Cell pin", "color": "#38bdf8" },
        { "text": "3. Đồng hồ ước lượng (GOM) báo tụt km “ảo”", "color": "#f87171" }
      ]
    },
    {
      "id": "scene_04",
      "type": "checklist",
      "durationSec": 8,
      "bgAsset": "assets/ev-suv.jpg",
      "tag": "CÁCH XỬ LÝ TỪ ANH EM CHẠY 1–8 VẠN",
      "headline": "3 việc làm ngay để pin chuẩn lại",
      "voiceover": "Bạn chỉ cần sạc đầy một trăm phần trăm định kỳ, đặt lại hành trình về không và chạy xe đều hơn. Xe bạn đang báo bao nhiêu cây, bình luận bên dưới nhé!",
      "items": [
        { "title": "Sạc đầy 100% định kỳ", "desc": "Để BMS cân bằng lại toàn bộ cell pin.", "color": "#4ade80" },
        { "title": "Reset hành trình A / B về 0", "desc": "Nhấn giữ ODO để đo quãng đường thực tế.", "color": "#38bdf8" },
        { "title": "Chạy đều hơn, tránh để nằm im lâu", "desc": "Quen chân ga + chu kỳ xả sạc đều, số km tự tăng lại!", "color": "#fbbf24" }
      ],
      "cta": "Xe bạn 100% pin đang báo bao nhiêu km? Comment nhé!"
    }
  ]
}
```
