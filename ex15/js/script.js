const elPhepTinh = document.getElementById("phep-tinh");
const elKetQua = document.getElementById("ket-qua");
const banPhim = document.getElementById("ban-phim");

let bieuThuc = "";

function dinhDangHienThi(str) {
    return str
        .replace(/\*/g, " × ")
        .replace(/\//g, " ÷ ")
        .replace(/\+/g, " + ")
        .replace(/-/g, " − ");
}

function tinhToan(expr) {
    if (!/^[0-9+\-*/().\s]+$/.test(expr)) {
        throw new Error("Biểu thức không hợp lệ");
    }
    const ketQua = Function('"use strict"; return (' + expr + ");")();
    if (!Number.isFinite(ketQua)) {
        throw new Error("Lỗi chia cho 0");
    }
    return Math.round(ketQua * 1e10) / 1e10;
}

banPhim.addEventListener("click", function (e) {
    const btn = e.target.closest("button");
    if (!btn) return;

    const action = btn.dataset.action;
    const val = btn.dataset.val;

    if (action === "clear") {
        bieuThuc = "";
        elPhepTinh.textContent = "0";
        elKetQua.textContent = "0";
        return;
    }

    if (action === "eval") {
        if (!bieuThuc) return;
        try {
            const kq = tinhToan(bieuThuc);
            elPhepTinh.textContent = dinhDangHienThi(bieuThuc);
            elKetQua.textContent = kq;
            bieuThuc = String(kq);
        } catch (err) {
            elKetQua.textContent = "Lỗi";
        }
        return;
    }

    if (val) {
        bieuThuc += val;
        elPhepTinh.textContent = dinhDangHienThi(bieuThuc);
    }
});
