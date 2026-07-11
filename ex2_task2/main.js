// Lấy phần tử canvas
const canvas = document.getElementById("canvas");

// Tạo drawing context 2D
const ctx = canvas.getContext("2d");

// Hàm vẽ hình chữ nhật
function drawRectangle(x, y, width, height, color) {
    // Xóa toàn bộ nội dung canvas trước khi vẽ
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Thiết lập màu cho hình chữ nhật
    ctx.fillStyle = color;

    // Vẽ hình chữ nhật
    ctx.fillRect(x, y, width, height);
}

// Gọi hàm để vẽ hình chữ nhật màu xanh
drawRectangle(50, 50, 100, 80, "blue");