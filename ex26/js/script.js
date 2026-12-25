const frmClb = document.getElementById("frmClb");
const ketQua = document.getElementById("ketQua");

function getRegistrationData(form) {
    const formData = new FormData(form);
    return {
        hoTen: String(formData.get("hoTen") || "").trim(),
        maSv: String(formData.get("maSv") || "").trim(),
        lop: String(formData.get("lop") || ""),
        kyNang: String(formData.get("kn") || "")
    };
}

function formatSuccessMessage(data) {
    return `Đăng ký thành công: ${data.hoTen} (${data.maSv} - ${data.lop}) | Kỹ năng: ${data.kyNang}`;
}

function showResult(message) {
    ketQua.textContent = message;
    ketQua.classList.remove("d-none");
}

function clearResult() {
    ketQua.classList.add("d-none");
    ketQua.textContent = "";
}

function handleSubmit(event) {
    event.preventDefault();

    if (!frmClb.checkValidity()) {
        clearResult();
        frmClb.reportValidity();
        return;
    }

    const data = getRegistrationData(frmClb);
    showResult(formatSuccessMessage(data));
}

function handleReset() {
    clearResult();
}

frmClb.addEventListener("submit", handleSubmit);
frmClb.addEventListener("reset", handleReset);
