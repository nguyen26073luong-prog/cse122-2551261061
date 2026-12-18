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

        const ten = document.createElement("span");
        ten.className = "ten-viec";
        ten.textContent = viec.ten;

        const nutXoa = document.createElement("button");
        nutXoa.type = "button";
        nutXoa.className = "nut-xoa";
        nutXoa.textContent = "Xoá";
        nutXoa.addEventListener("click", function (e) {
            e.stopPropagation();
            dsViec.splice(idx, 1);
            capNhat();
        });

        li.addEventListener("click", function () {
            dsViec[idx].xong = !dsViec[idx].xong;
            capNhat();
        });

        li.appendChild(oKiem);
        li.appendChild(ten);
        li.appendChild(nutXoa);
        elDanhSach.appendChild(li);
    });

    const chuaXong = dsViec.filter(function (v) {
        return !v.xong;
    }).length;
    elChanTrang.textContent = "Còn " + chuaXong + " việc chưa hoàn thành";
}

formViec.addEventListener("submit", function (e) {
    e.preventDefault();
    const noiDung = nhapViec.value.trim();
    if (!noiDung) return;
    dsViec.push({ ten: noiDung, xong: false });
    nhapViec.value = "";
    capNhat();
});

capNhat();
