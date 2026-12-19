const anhMau = document.getElementById("anh-mau");
const thanhNut = document.getElementById("thanh-nut");

thanhNut.addEventListener("click", function (e) {
    const btn = e.target.closest("button");
    if (!btn) return;

    const activeBtn = thanhNut.querySelector("button.active");
    if (activeBtn) {
        activeBtn.classList.remove("active");
    }
    btn.classList.add("active");

    anhMau.className = "fx-" + btn.dataset.fx;
});
