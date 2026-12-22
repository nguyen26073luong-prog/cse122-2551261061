const formClb = document.getElementById("form-clb");
const ketQua = document.getElementById("ket-qua");

formClb.addEventListener("submit", function (e) {
    e.preventDefault();
    const hoTen = document.getElementById("ho-ten").value.trim();
    const maSv = document.getElementById("ma-sv").value.trim();
    const email = document.getElementById("email").value.trim();
    const camKet = document.getElementById("cam-ket").checked;

    if (!hoTen || !maSv || !email || !camKet) {
        ketQua.innerHTML = '<div class="alert alert-danger mb-0">Vui lòng điền đầy đủ thông tin và xác nhận cam kết.</div>';
        return;
    }

    ketQua.innerHTML =
        '<div class="alert alert-success mb-0">Đăng ký thành công cho sinh viên <strong>' +
        hoTen +
        "</strong> (" +
        maSv +
        ")!</div>";
});

formClb.addEventListener("reset", function () {
    ketQua.innerHTML = "";
});
