let dsViec = [
    { ten: "Đọc chương HTML5 cơ bản", xong: true },
    { ten: "Làm bài tập CSS Grid", xong: false },
    { ten: "Quay video OBS nộp bài", xong: false }
];

const formViec = document.getElementById("form-viec");
const nhapViec = document.getElementById("nhap-viec");
const elDanhSach = document.getElementById("danh-sach");
const elChanTrang = document.getElementById("chan-trang");

function capNhat() {
    elDanhSach.innerHTML = "";
    dsViec.forEach(function (viec, idx) {
        const li = document.createElement("li");
        if (viec.xong) {
            li.classList.add("done");
        }

        const oKiem = document.createElement("span");
        oKiem.className = "o-kiem";

