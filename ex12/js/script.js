function capNhatLoiChao() {
    const gio = new Date().getHours();
    const elChao = document.getElementById("loi-chao");
    if (gio < 12) {
        elChao.textContent = "Chào buổi sáng!";
    } else if (gio < 18) {
        elChao.textContent = "Chào buổi chiều!";
    } else {
        elChao.textContent = "Chào buổi tối!";
    }
}

function hienThiLich(ngay, thang, nam) {
    const elLoi = document.getElementById("thong-bao-loi");
    const d = new Date(nam, thang - 1, ngay);
    if (
        Number.isNaN(ngay) ||
        Number.isNaN(thang) ||
        Number.isNaN(nam) ||
        d.getFullYear() !== nam ||
        d.getMonth() !== thang - 1 ||
        d.getDate() !== ngay
    ) {
        elLoi.textContent = "Ngày tháng năm không hợp lệ! Vui lòng kiểm tra lại.";
        return;
    }

    elLoi.textContent = "";
    const thu = new Intl.DateTimeFormat("vi-VN", { weekday: "long" }).format(d);
    document.getElementById("hien-nam").textContent = nam;
    document.getElementById("hien-thang").textContent = "Tháng " + thang;
    document.getElementById("hien-ngay").textContent = ngay < 10 ? "0" + ngay : ngay;
    document.getElementById("hien-thu").textContent = thu;
}

document.addEventListener("DOMContentLoaded", function () {
    capNhatLoiChao();

    const homNay = new Date();
    const d = homNay.getDate();
    const m = homNay.getMonth() + 1;
    const y = homNay.getFullYear();

    document.getElementById("nhap-ngay").value = d;
    document.getElementById("nhap-thang").value = m;
    document.getElementById("nhap-nam").value = y;
    hienThiLich(d, m, y);

    document.getElementById("form-lich").addEventListener("submit", function (event) {
        event.preventDefault();
        const ngay = parseInt(document.getElementById("nhap-ngay").value, 10);
        const thang = parseInt(document.getElementById("nhap-thang").value, 10);
        const nam = parseInt(document.getElementById("nhap-nam").value, 10);
        hienThiLich(ngay, thang, nam);
    });
});
