"# Web_Weather_API" 
# Ứng dụng Bản đồ Thời tiết - OpenStreetMap & OpenWeather API
###

### PHẦN 1: GIỚI THIỆU
Đây là ứng dụng trang web tĩnh tích hợp bản đồ trực quan OpenStreetMap (thông qua thư viện Leaflet.js) và dữ liệu dự báo thời tiết thời gian thực từ OpenWeather API (phiên bản v2.5 Free Plan).

**Các tính năng nổi bật:**
- **Tìm kiếm địa điểm:** Nhập tên thành phố (không dấu), bản đồ sẽ tự động lướt đến vị trí đó và hiển thị thời tiết.
- **Click chọn vị trí:** Chọn một điểm bất kỳ trực tiếp trên bản đồ để tự động dịch ngược ra tên địa danh cụ thể (Reverse Geocoding).
- **Chi tiết thời tiết:** Hiển thị thông tin thời tiết hiện tại cùng dự báo chi tiết cho 3 ngày kế tiếp (Nhiệt độ, Độ ẩm, Tốc độ gió, Trạng thái chữ và Icon minh họa trực quan).

---

### PHẦN 2: CÁCH CHẠY CHƯƠNG TRÌNH
Để khởi động và chạy ứng dụng trên máy tính, bạn thực hiện theo các bước sau:

1. **Cấu hình mã khóa:**  
- Truy cập  https://home.openweathermap.org/users/sign_in để lấy API.  
-  Mở tệp `app.js`, tìm đến dòng số 10 và thay thế chuỗi API Key bằng mã kích hoạt hợp lệ từ tài khoản OpenWeather của bạn:
   ```javascript
   const API_KEY = 'your-api-here';
2. Click đúp chuột trực tiếp vào tệp index.html để khởi chạy trên trình duyệt web mặc định (Chrome, Edge, Firefox...).
## Thông tin
1. Họ Tên: Phạm Xuân Duy