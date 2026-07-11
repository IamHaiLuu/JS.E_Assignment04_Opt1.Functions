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

// Hàm chọn ngẫu nhiên một tên
function chooseName() {
    const randomIndex = Math.floor(Math.random() * names.length);

    para.textContent = names[randomIndex];
}

// Chạy hàm một lần
chooseName();