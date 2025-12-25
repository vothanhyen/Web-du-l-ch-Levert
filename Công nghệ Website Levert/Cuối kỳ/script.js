let navbar = document.querySelector('.navbar');
let menuBtn = document.querySelector('#menu-btn');

// 1. Xử lý Menu Mobile (THÊM CÂU LỆNH IF)
if (menuBtn) { // Chỉ chạy lệnh bên trong nếu nút menu tồn tại
    menuBtn.onclick = () => {
        navbar.classList.toggle('active');
        menuBtn.classList.toggle('fa-times');
    }
}

window.onscroll = () => {
    navbar.classList.remove('active');
    // Cũng phải kiểm tra ở đây nữa
    if (menuBtn) {
        menuBtn.classList.remove('fa-times');
    }
}

// ... (Các phần code chặn ngày và tìm kiếm bên dưới giữ nguyên)

// 2. Chặn chọn ngày quá khứ
const dateInputs = document.querySelectorAll('input[type="date"]');
dateInputs.forEach(input => {
    const today = new Date().toISOString().split('T')[0];
    input.setAttribute('min', today);
});

// ======================================================
// 3. CHỨC NĂNG TÌM KIẾM TỪ TRANG CHỦ (Home Search)
// ======================================================
function searchFromHome(e) {
    e.preventDefault(); // Ngăn form reload trang

    // Lấy giá trị từ ô nhập liệu
    let dest = document.getElementById('home-dest').value.trim();
    
    // Nếu có nhập địa điểm, chuyển hướng sang trang all-tours kèm tham số
    if (dest) {
        // Chuyển hướng: all-tours.html?search=TenDiaDiem
        window.location.href = `all-tours.html?search=${encodeURIComponent(dest)}`;
    } else {
        // Nếu không nhập gì thì cứ chuyển sang trang tất cả tour
        window.location.href = 'all-tours.html';
    }
}

// ======================================================
// 4. CHỨC NĂNG LỌC TOUR (Nâng cấp)
// ======================================================

// Hàm này chạy ngay khi tải trang (dùng để bắt từ khóa từ trang chủ)
window.onload = function() {
    // Kiểm tra xem có đang ở trang all-tours.html không
    if (window.location.pathname.includes("all-tours.html")) {
        
        // Lấy tham số 'search' từ URL (ví dụ: ?search=HaLong)
        const urlParams = new URLSearchParams(window.location.search);
        const searchParam = urlParams.get('search');

        // Nếu có từ khóa, điền nó vào ô input và chạy lọc ngay
        if (searchParam) {
            let nameInput = document.getElementById('name-filter');
            if (nameInput) {
                nameInput.value = decodeURIComponent(searchParam);
                filterTours(); // Kích hoạt lọc
            }
        }
    }
};

function filterTours() {
    // 1. Lấy giá trị từ các ô lọc
    // Lấy tên (chuyển về chữ thường để so sánh không phân biệt hoa thường)
    let nameVal = document.getElementById('name-filter') ? document.getElementById('name-filter').value.toLowerCase() : '';
    let locationVal = document.getElementById('location-filter').value;
    let priceVal = document.getElementById('price-filter').value;
    
    // 2. Lấy danh sách tất cả các tour
    let tours = document.querySelectorAll('.tour-grid .box');

    tours.forEach(tour => {
        // Lấy thông tin của từng tour
        let tourLoc = tour.getAttribute('data-location');
        let tourPrice = parseInt(tour.getAttribute('data-price'));
        let tourTitle = tour.querySelector('h3').innerText.toLowerCase(); // Lấy tên tour trong thẻ h3

        // --- KIỂM TRA ĐIỀU KIỆN ---
        
        // 1. Kiểm tra Tên (Nếu người dùng có nhập)
        // Nếu tên tour CÓ CHỨA từ khóa người dùng nhập -> Trả về true
        let nameMatch = tourTitle.includes(nameVal);

        // 2. Kiểm tra Địa điểm
        let locMatch = (locationVal === 'all') || (locationVal === tourLoc);

        // 3. Kiểm tra Giá
        let priceMatch = false;
        if(priceVal === 'all') priceMatch = true;
        else if(priceVal === 'low' && tourPrice < 2000000) priceMatch = true;
        else if(priceVal === 'medium' && tourPrice >= 2000000 && tourPrice <= 4000000) priceMatch = true;
        else if(priceVal === 'high' && tourPrice > 4000000) priceMatch = true;

        // --- KẾT QUẢ ---
        // Phải thỏa mãn CẢ 3 điều kiện mới hiện
        if(nameMatch && locMatch && priceMatch) {
            tour.style.display = 'block'; 
        } else {
            tour.style.display = 'none';
        }
    });
}
