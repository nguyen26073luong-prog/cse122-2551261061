function hinhSo(so) {
    return "images/0" + so + ".gif";
}

function capNhat() {
    const now = new Date();
    const gio = now.getHours();
    const phut = now.getMinutes();
    const giay = now.getSeconds();

    document.getElementById("gio-chuc").src = hinhSo(Math.floor(gio / 10));
    document.getElementById("gio-dv").src = hinhSo(gio % 10);
    document.getElementById("phut-chuc").src = hinhSo(Math.floor(phut / 10));
    document.getElementById("phut-dv").src = hinhSo(phut % 10);
    document.getElementById("giay-chuc").src = hinhSo(Math.floor(giay / 10));
    document.getElementById("giay-dv").src = hinhSo(giay % 10);

    const haiCham = document.querySelectorAll(".hai-cham");
    haiCham.forEach(function (el) {
        el.classList.toggle("an", giay % 2 === 1);
    });

    const elChao = document.getElementById("loi-chao");
    if (gio < 12) {
        elChao.textContent = "Chào buổi sáng";
    } else if (gio < 18) {
        elChao.textContent = "Chào buổi chiều";
    } else {
        elChao.textContent = "Chào buổi tối";
    }
}

capNhat();
setInterval(capNhat, 1000);
