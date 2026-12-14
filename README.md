# Ngữ pháp tiếng Anh — app tự học

App học ngữ pháp tiếng Anh từ con số 0, ví dụ theo công việc khách sạn, homestay, du lịch, decor, quay chụp và chuyện gia đình. Có phần “Dạy lại cho con” trong mỗi bài.

App nằm trọn trong kho GitHub này, không phụ thuộc Claude hay dịch vụ nào khác.

## 1. Đưa app lên GitHub (làm một lần)

1. Vào https://github.com, đăng nhập.
2. Bấm dấu **+** góc trên bên phải, chọn **New repository**.
3. Ô **Repository name** gõ: `ngu-phap-tieng-anh`. Chọn **Public**. Bấm **Create repository**.
4. Trong trang kho vừa tạo, bấm dòng **uploading an existing file**.
5. Kéo thả **tất cả file trong thư mục này** vào (index.html, app.js, style.css, cap-1.js, cap-2.js, cap-3.js, cap-4.js, so-sanh.js, manifest.json, icon-180.png, icon-512.png, README.md). Bấm **Commit changes**.
6. Vào **Settings** › **Pages**. Mục **Branch** chọn `main`, thư mục `/ (root)`, bấm **Save**.
7. Chờ 1–2 phút, tải lại trang. Link app hiện ở trên cùng, dạng:
   `https://<tên-tài-khoản>.github.io/ngu-phap-tieng-anh/`

**Cài lên iPhone như app:** mở link bằng Safari › nút Chia sẻ › **Thêm vào MH chính**.

## 2. Cập nhật app

Vào kho trên GitHub › **Add file** › **Upload files** › kéo các file mới vào (trùng tên sẽ được thay) › **Commit changes**. Khoảng 1 phút sau link tự cập nhật.

## 3. Thêm hoặc sửa bài học

Nội dung nằm riêng trong các file, không cần đụng tới code:

| File | Nội dung |
|---|---|
| `cap-1.js` | Cấp 1 – Nền móng (A1), đầy đủ |
| `cap-2.js` | Cấp 2 – Cơ bản (A2), đầy đủ |
| `cap-3.js` | Cấp 3 – Trung cấp (B1), đầy đủ |
| `cap-4.js` | Cấp 4 – Nâng cao (B2+), đầy đủ |
| `so-sanh.js` | Bảng so sánh những cặp hay nhầm |

Cách dễ nhất: đưa file cần sửa cho một AI (Claude, ChatGPT, Gemini…) kèm lời nhắn, ví dụ:
> “Đây là file cap-3.js của app học ngữ pháp. Hãy thêm bài ‘Mạo từ nâng cao’ theo đúng khung các bài có sẵn trong file. Ví dụ theo công việc homestay và gia đình có vợ và 4 con.”

Rồi tải file mới lên GitHub như mục 2.

### Cách viết câu tiếng Anh có tô màu

Bọc từng phần trong `{chữ cái:nội dung}`:

| Ký hiệu | Màu | Vai trò |
|---|---|---|
| `{s:...}` | xanh dương | Chủ ngữ |
| `{v:...}` | đỏ | Động từ |
| `{o:...}` | vàng | Tân ngữ, danh từ |
| `{a:...}` | xanh lá | Tính từ, bổ ngữ |
| `{t:...}` | tím | Trạng ngữ (lúc nào, ở đâu, thế nào) |
| `{x:...}` | xám | Từ chức năng (a, the, than, There is…) |

Ví dụ: `{s:My wife} {v:has decorated} {o:three rooms} {t:this month}.`

### Chủ đề ví dụ (`k`)
`d` đón khách · `p` giới thiệu phòng · `n` xử lý phàn nàn · `l` du lịch · `c` decor · `q` quay chụp · `v` vợ chồng · `k` các con

### Bài luyện (`quiz`)
- Chọn đáp án: `{ t: "mc", q: "The kids ___ to bed at 9.", opts: ["go","goes","going"], a: 0, why: "..." }` (a là số thứ tự đáp án đúng, đếm từ 0)
- Điền từ: `{ t: "fill", q: "He ___ (watch) TV.", a: ["watches"], why: "..." }`
- Sắp xếp câu: `{ t: "order", a: "Do you need an extra bed?", why: "..." }`
- Tìm lỗi: `{ t: "err", s: "She have two sons.", w: 1, fix: "has", why: "..." }` (w là vị trí từ sai, đếm từ 0)

## 4. Tiến độ học

- Tiến độ lưu ngay trong trình duyệt của từng máy, không cần tài khoản.
- Mỗi người một hồ sơ (Bố, Mẹ, Con…), đổi trong mục **Tiến độ**.
- **Đổi điện thoại:** mục Tiến độ › **Sao lưu** (tải file .json) › mở app trên máy mới › **Khôi phục** › chọn file đó.
- Xóa dữ liệu Safari hoặc gỡ app khỏi màn hình chính có thể làm mất tiến độ, nên thỉnh thoảng bấm Sao lưu.

## 5. Giọng đọc

Nút 🔊 dùng giọng đọc có sẵn của máy (miễn phí, không cần mạng). Bấm lần 2 sẽ đọc chậm hơn. Trên iPhone, nên tải giọng tốt hơn: Cài đặt › Trợ năng › Nội dung được đọc › Giọng nói › Tiếng Anh › **Ava (Nâng cao)** hoặc **Zoe**.
