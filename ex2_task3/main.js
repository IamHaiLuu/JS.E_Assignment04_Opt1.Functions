// Mảng chứa các tên
const names = [
    "Chris",
    "Li Kang",
    "Anne",
    "Francesca",
    "Mustafa",
    "Tina",
    "Bert",
    "Jada"
];

// Lấy thẻ paragraph
const para = document.getElementById("result");

// Hàm tạo số nguyên ngẫu nhiên từ min đến max
function random(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Hàm chọn và trả về một phần tử ngẫu nhiên trong mảng
function chooseName(nameArray) {
    const randomIndex = random(0, nameArray.length - 1);

    return nameArray[randomIndex];
}

// Hiển thị kết quả vào paragraph
para.textContent = chooseName(names);