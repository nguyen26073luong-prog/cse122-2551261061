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
    return datTrangThai(email, document.getElementById("tb-email"), true, "");
}

function kiemTraMatKhau() {
    const val = matKhau.value;
    if (val.length < 6) {
        return datTrangThai(matKhau, document.getElementById("tb-mat-khau"), false, "Mật khẩu phải có ít nhất 6 ký tự");
    }
    return datTrangThai(matKhau, document.getElementById("tb-mat-khau"), true, "");
}

function kiemTraXacNhan() {
    const val = xacNhan.value;
    if (!val) {
        return datTrangThai(xacNhan, document.getElementById("tb-xac-nhan"), false, "Vui lòng xác nhận mật khẩu");
    }
    if (val !== matKhau.value) {
        return datTrangThai(xacNhan, document.getElementById("tb-xac-nhan"), false, "Mật khẩu xác nhận không khớp");
    }
    return datTrangThai(xacNhan, document.getElementById("tb-xac-nhan"), true, "");
}

hoTen.addEventListener("input", kiemTraHoTen);
email.addEventListener("input", kiemTraEmail);
matKhau.addEventListener("input", function () {
    kiemTraMatKhau();
    if (xacNhan.value) kiemTraXacNhan();
});
xacNhan.addEventListener("input", kiemTraXacNhan);

formDk.addEventListener("submit", function (e) {
    e.preventDefault();
    const ok1 = kiemTraHoTen();
    const ok2 = kiemTraEmail();
    const ok3 = kiemTraMatKhau();
    const ok4 = kiemTraXacNhan();

    if (ok1 && ok2 && ok3 && ok4) {
        tbChung.textContent = "✓ Đăng ký tài khoản thành công!";
    } else {
        tbChung.textContent = "";
    }
});
