# Quy tắc cho bài ôn tập lớp 4

Áp dụng cho `on-tap-hki-toan-anh.html`, mục tương ứng trên `index.html` và các bài mới dựa trên mẫu này. Giữ nguyên các bài gốc khi bổ sung bài mới. Nếu yêu cầu thay đổi, làm theo chỉ dẫn mới nhất của người dùng và cập nhật tài liệu này.

## Bài luyện Toán riêng

`luyen-toan-tong-hieu.html` có thẻ riêng trong `#on-tap`. Bài chỉ có môn Toán, gồm 12 câu tổng và hiệu, 9 câu toán có lời văn theo dạng câu 27–34 và 4 câu tìm thế kỉ. Dùng nút **Về đầu bài** thay cho **Đổi môn**. Giữ nguyên 67 câu của bài hai môn.

## Đề cương 31-12

- Ba trang Công nghệ, Tin học, Lịch sử và Địa lí dùng chung `assets/de-cuong-4.css` và `assets/de-cuong-4.js`. Giữ hai chế độ **Học bài** và **Làm bài**, ghi số câu gốc bên cạnh từng thẻ và câu luyện.
- Ba môn này dùng cảnh tương tác trong `assets/kham-pha-4.js` thay cho chủ đề Giáng sinh. Công nghệ dùng khu vườn, Tin học dùng máy tính và rô-bốt, Lịch sử và Địa lí dùng cảnh di tích và địa hình. Giữ nút hiệu ứng và giảm chuyển động. Chỉ mở minh họa đáp án trong phần Học bài.
- Công nghệ có 18 câu (19 ý), Tin học có 15 câu (16 ý). Lịch sử và Địa lí có 23 câu trắc nghiệm và 5 câu tự luận (33 ý). Phần Học bài chỉ để đọc, hiện sẵn câu hỏi và câu trả lời kèm minh họa, không có ô nhập hay nút nộp bài. Tính thẻ đã xem khi mở thẻ. Phần luyện chấm từng ý, không hiện đáp án ở kết quả.
- Giữ ảnh, tệp ZIP và ghi chú đối chiếu trong `31-12/` ở máy. Chờ người dùng duyệt ba bài trước khi triển khai.

## Trang chủ và chọn môn

- Dùng `index.html` gốc làm trang chủ. Đặt thẻ **Ôn tập Toán và Tiếng Anh** trong mục **Ôn tập & kiểm tra** (`#on-tap`), liên kết bằng đường dẫn tương đối tới `on-tap-hki-toan-anh.html`. Kiểm tra số hoạt động nếu thêm hoặc bớt thẻ.
- Trang bài tập là một tệp HTML riêng. Cho học sinh chọn **Toán** hoặc **Tiếng Anh**, ghi số câu của từng môn trước khi bắt đầu. Mỗi lượt làm một môn. Cho phép quay về trang chủ hoặc đổi môn. Nếu đổi môn làm mất bài đang làm, hỏi xác nhận trước.

## Nội dung và số câu

Soạn câu mới tương tự đề gốc, đúng mức độ lớp 4 học kì I. Đếm từng ý cần trả lời độc lập. Giữ đủ **67 câu** cho hai môn.

| Môn | Nguồn tham khảo | Cấu trúc |
| --- | --- | --- |
| Toán | `toan-4-bai-1.html` | 34 câu trắc nghiệm, mỗi câu có 4 lựa chọn và một đáp án đúng. Gồm số tự nhiên, đơn vị đo, thời gian, biểu thức, hình học và toán có lời văn. |
| Tiếng Anh | `ÔN TẬP HKI LỚP 4.docx` | 33 câu gồm 8 câu ghép hỏi–đáp, 9 câu đọc hiểu đúng/sai theo hai đoạn văn (5 và 4), 8 câu điền từ và 8 câu sắp xếp từ. |

- Đề Toán gốc có các ý 6a, 6b, 7a, 7b, 7c và bỏ số 16. Trang mới đánh số liên tục từ 1 đến 34.
- Với Tiếng Anh, hiển thị đoạn văn tương ứng trên từng câu đọc hiểu. Khi xếp câu, cho phép chọn và gỡ từng từ.
- Mỗi câu điền từ (18–25) có 2–3 từ gợi ý để bấm chọn, ví dụ `is` và `are` ở câu 20. Chọn từ sẽ điền vào ô. Vẫn cho phép gõ, sửa và xóa. Đồng bộ lựa chọn với ô nhập và tiến độ. Không đánh dấu lựa chọn nào là đúng lúc làm bài.

## Giao diện và điều hướng

- Dùng chủ đề Giáng sinh có hoạt ảnh như tuyết rơi, đèn nhấp nháy và ông già Noel. Giữ nút bật/tắt hiệu ứng và hỗ trợ tùy chọn giảm chuyển động của thiết bị.
- Trên màn hình rộng, chia hai cột như `toan-4-bai-1.html`. **Bên trái** là phần làm bài, **bên phải** là bảng theo dõi. Trên điện thoại, xếp bảng theo dõi dưới câu hỏi để dễ đọc và không tràn ngang.
- Mỗi lượt chỉ hiện **một câu hỏi**. Có nút **Câu trước**, **Câu tiếp** và nút số để đến trực tiếp từng câu. Giữ câu trả lời, thứ tự lựa chọn và cả phần xếp từ đang làm dở khi chuyển câu.
- Bảng theo dõi hiển thị số câu đã trả lời trên tổng số câu, thanh tiến độ và trạng thái từng câu. Phân biệt câu đang làm, đã trả lời và còn trống. Chỉ tính câu xếp từ khi đã ghép đủ từ.
- Cho phép bỏ qua và quay lại sửa. Khi còn thiếu, đưa học sinh tới câu chưa làm. Chỉ chấm khi đã trả lời đủ cả môn.

## Sau khi nộp bài

- Hiển thị điểm thang 10, số câu đúng trên tổng số câu, số thứ tự các câu sai và trạng thái từng câu. Dùng cả chữ và màu để phân biệt **Đúng** (xanh) và **Chưa đúng** (đỏ).
- **Không hiển thị đáp án đúng hoặc lời giải**, kể cả khi học sinh làm sai, điền từ hay xếp câu. Không in lại câu trả lời đã chọn trên màn hình kết quả. Có thể hiện đề bài và đoạn đọc để học sinh tự ôn.
- Giữ nút **Làm lại** để bắt đầu lượt mới với tiến độ trống và nút **Đổi môn**.

## Kiểm tra và triển khai

1. Mở từ thẻ trên trang chủ. Thử cả hai môn ở chiều rộng máy tính và điện thoại. Kiểm tra số câu, bố cục, chuyển câu, lưu lựa chọn, gợi ý, bỏ qua và quay lại.
2. Thử nộp bài với cả câu đúng và câu sai. Kiểm tra điểm, danh sách câu sai, trạng thái từng câu và việc ẩn đáp án, lời giải. Kiểm tra làm lại và đổi môn.
3. Khi triển khai, chỉ đưa các tệp liên quan lên nhánh `main` của `thien-0408/halloweengame`. GitHub Pages dùng thư mục gốc của nhánh này. Đợi triển khai thành công rồi mở [trang chủ công khai](https://thien-0408.github.io/halloweengame/#on-tap) và kiểm tra lại đường dẫn vào bài cùng màn hình kết quả.
