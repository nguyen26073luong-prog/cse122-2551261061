const formDk = document.getElementById("form-dk");
const hoTen = document.getElementById("ho-ten");
const email = document.getElementById("email");
const matKhau = document.getElementById("mat-khau");
const xacNhan = document.getElementById("xac-nhan");
const tbChung = document.getElementById("tb-chung");

function datTrangThai(input, tbEl, hopLe, thongBao) {
    input.classList.remove("loi", "ok");
    tbEl.classList.remove("loi", "ok");
    if (hopLe) {
        input.classList.add("ok");
        tbEl.classList.add("ok");
        tbEl.textContent = "✓ Hợp lệ";
    } else {
        input.classList.add("loi");
        tbEl.classList.add("loi");
        tbEl.textContent = "✗ " + thongBao;
    }
    return hopLe;
}

function kiemTraHoTen() {
    const val = hoTen.value.trim();
    if (!val) {
        return datTrangThai(hoTen, document.getElementById("tb-ho-ten"), false, "Vui lòng nhập họ và tên");
    }
    if (val.length < 2) {
        return datTrangThai(hoTen, document.getElementById("tb-ho-ten"), false, "Họ và tên phải có ít nhất 2 ký tự");
    }
    return datTrangThai(hoTen, document.getElementById("tb-ho-ten"), true, "");
}

function kiemTraEmail() {
    const val = email.value.trim();
    if (!val) {
        return datTrangThai(email, document.getElementById("tb-email"), false, "Vui lòng nhập email");
    }
    if (!val.includes("@")) {
        return datTrangThai(email, document.getElementById("tb-email"), false, "Email không hợp lệ (thiếu @)");
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val)) {
        return datTrangThai(email, document.getElementById("tb-email"), false, "Email không hợp lệ (thiếu tên miền)");
    }
