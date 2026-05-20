// Khởi tạo bản đồ OpenStreetMap tại khu vực TP.HCM
const map = L.map('map').setView([10.7626, 106.6819], 12);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

// API KEY cá nhân của bạn
const API_KEY = 'YOUR-API-HERE';

// Biến lưu trữ Marker hiện tại để tránh tạo trùng lặp nhiều điểm ghim trên bản đồ
let currentMarker = null;

// Hàm định dạng chuỗi ngày/tháng từ đối tượng Timestamp của hệ thống
function formatDate(timestamp) {
    const date = new Date(timestamp * 1000);
    return `Ngày ${date.getDate()}/${date.getMonth() + 1}`;
}

// HÀM XỬ LÝ CHÍNH: Lấy thông tin thời tiết và hiển thị lên bảng điều khiển bên cạnh
function fetchWeatherAndRender(lat, lon, displayName = "") {
    const url = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=vi`;

    fetch(url)
        .then(response => {
            if (!response.ok) throw new Error('Lỗi kết nối API thời tiết');
            return response.json();
        })
        .then(data => {
            const current = data.list[0];
            const day1 = data.list[8];
            const day2 = data.list[16];
            const day3 = data.list[24];

            const currentIcon = `https://openweathermap.org/img/wn/${current.weather[0].icon}@2x.png`;
            const day1Icon = `https://openweathermap.org/img/wn/${day1.weather[0].icon}.png`;
            const day2Icon = `https://openweathermap.org/img/wn/${day2.weather[0].icon}.png`;
            const day3Icon = `https://openweathermap.org/img/wn/${day3.weather[0].icon}.png`;

            const locationName = displayName || `${lat.toFixed(4)}, ${lon.toFixed(4)}`;
            const panel = document.getElementById('weatherInfoPanel');

            panel.innerHTML = `
                <div class="location-title">📍 Thời tiết tại: ${locationName}</div>
                
                <div class="current-weather-header">
                    <img src="${currentIcon}" alt="Weather Icon" class="main-icon">
                    <div class="current-temp">${current.main.temp} °C</div>
                </div>

                <ul class="weather-details">
                    <li><strong>☁️ Trạng thái:</strong> ${current.weather[0].description}</li>
                    <li><strong>💧 Độ ẩm:</strong> ${current.main.humidity}%</li>
                    <li><strong>💨 Tốc độ gió:</strong> ${current.wind.speed} m/s</li>
                </ul>

                <div class="forecast-title">📅 Dự báo 3 ngày tiếp theo:</div>
                <div class="forecast-list">
                    <div class="forecast-card">
                        <div class="forecast-header">
                            <strong>${formatDate(day1.dt)}</strong> 
                            <img src="${day1Icon}" alt="icon" class="small-icon">
                        </div>
                        <div class="forecast-body">
                            <div>🌡️ Nhiệt độ: ${day1.main.temp} °C</div>
                            <div>☁️ Trạng thái: <i>${day1.weather[0].description}</i></div>
                            <div>💧 Độ ẩm: ${day1.main.humidity}%</div>
                            <div>💨 Tốc độ gió: ${day1.wind.speed} m/s</div>
                        </div>
                    </div>
                    
                    <div class="forecast-card">
                        <div class="forecast-header">
                            <strong>${formatDate(day2.dt)}</strong> 
                            <img src="${day2Icon}" alt="icon" class="small-icon">
                        </div>
                        <div class="forecast-body">
                            <div>🌡️ Nhiệt độ: ${day2.main.temp} °C</div>
                            <div>☁️ Trạng thái: <i>${day2.weather[0].description}</i></div>
                            <div>💧 Độ ẩm: ${day2.main.humidity}%</div>
                            <div>💨 Tốc độ gió: ${day2.wind.speed} m/s</div>
                        </div>
                    </div>
                    
                    <div class="forecast-card">
                        <div class="forecast-header">
                            <strong>${formatDate(day3.dt)}</strong> 
                            <img src="${day3Icon}" alt="icon" class="small-icon">
                        </div>
                        <div class="forecast-body">
                            <div>🌡️ Nhiệt độ: ${day3.main.temp} °C</div>
                            <div>☁️ Trạng thái: <i>${day3.weather[0].description}</i></div>
                            <div>💧 Độ ẩm: ${day3.main.humidity}%</div>
                            <div>💨 Tốc độ gió: ${day3.wind.speed} m/s</div>
                        </div>
                    </div>
                </div>
            `;

            // Cập nhật hoặc di chuyển điểm ghim vị trí (Marker) trên bản đồ chính
            if (currentMarker) {
                currentMarker.setLatLng([lat, lon]);
            } else {
                currentMarker = L.marker([lat, lon]).addTo(map);
            }
        })
        .catch(error => {
            console.error(error);
            alert('Không thể tải thông tin thời tiết cho vị trí này.');
        });
}

// ----------------------------------------------------
// LOGIC SỰ KIỆN 1: Click chuột trực tiếp vào bản đồ 
// ----------------------------------------------------
map.on('click', function(event) {
    const lat = event.latlng.lat;
    const lon = event.latlng.lng;

    // Sử dụng Reverse Geocoding API để tra cứu tên gọi từ hệ tọa độ số phẳng
    const reverseGeoUrl = `https://api.openweathermap.org/geo/1.0/reverse?lat=${lat}&lon=${lon}&limit=1&appid=${API_KEY}`;

    fetch(reverseGeoUrl)
        .then(response => response.json())
        .then(data => {
            let cityName = "";
            if (data && data.length > 0) {
                // Ưu tiên trích xuất ngôn ngữ tiếng Việt bản địa nếu có sẵn trong DB của hệ thống
                const name = data[0].local_names?.vi || data[0].name;
                const country = data[0].country;
                // Nếu địa điểm thuộc một tiểu bang/tỉnh cụ thể thì bổ sung thêm vào chuỗi hiển thị
                cityName = data[0].state ? `${name}, ${data[0].state}, ${country}` : `${name}, ${country}`;
            }
            // Gọi hàm render truyền đầy đủ tên gọi tường minh của địa danh
            fetchWeatherAndRender(lat, lon, cityName);
        })
        .catch(error => {
            console.error("Lỗi khi chuyển đổi tọa độ sang tên địa điểm:", error);
            // Trong trường hợp lỗi đường truyền Geocoding, vẫn render thời tiết dựa trên tọa độ gốc để tránh treo ứng dụng
            fetchWeatherAndRender(lat, lon);
        });
});

// ----------------------------------------------------
// LOGIC SỰ KIỆN 2: Nhập địa điểm vào ô Input và ấn Tìm kiếm
// ----------------------------------------------------
function executeSearch() {
    const cityName = document.getElementById('searchInput').value.trim();
    
    if (cityName === "") {
        alert("Vui lòng nhập tên địa điểm cần tìm kiếm!");
        return;
    }

    const geoUrl = `https://api.openweathermap.org/geo/1.0/direct?q=${cityName}&limit=1&appid=${API_KEY}`;

    fetch(geoUrl)
        .then(response => response.json())
        .then(data => {
            if (data.length === 0) {
                alert("Không tìm thấy địa điểm này. Hãy thử nhập tiếng Anh không dấu!");
                return;
            }

            const lat = data[0].lat;
            const lon = data[0].lon;
            const finalName = data[0].local_names?.vi || data[0].name;
            const country = data[0].country;
            const displayName = data[0].state ? `${finalName}, ${data[0].state}, ${country}` : `${finalName}, ${country}`;

            map.flyTo([lat, lon], 12);
            fetchWeatherAndRender(lat, lon, displayName);
        })
        .catch(error => {
            console.error(error);
            alert('Có lỗi xảy ra trong quá trình định vị địa điểm.');
        });
}

document.getElementById('searchBtn').addEventListener('click', executeSearch);

document.getElementById('searchInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        executeSearch();
    }
});