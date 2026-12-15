const formLich = document.getElementById("form-lich");
const nhapNgay = document.getElementById("nhap-ngay");
const nhapThang = document.getElementById("nhap-thang");
const nhapNam = document.getElementById("nhap-nam");
const thongBaoLoi = document.getElementById("thong-bao-loi");

const dinhDangThu = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

function hienLoiChao() {
    const gio = new Date().getHours();
    let loi;
    if (gio < 12) loi = "Chào buổi sáng!";
    else if (gio < 18) loi = "Chào buổi chiều!";
    else loi = "Chào buổi tối!";
    document.getElementById("loi-chao").textContent = loi;
}

function inLich(ngay, thang, nam) {
    const date = new Date(nam, thang - 1, ngay);

    const hopLe =
        date.getFullYear() === nam &&
        date.getMonth() === thang - 1 &&
        date.getDate() === ngay;

    if (!hopLe) {
        thongBaoLoi.textContent = "Ngày không tồn tại, nhập lại!";
        return;
    }
    thongBaoLoi.textContent = "";

    document.querySelector(".nam").textContent = nam;
    document.querySelector(".thang").textContent = "Tháng " + thang;
    document.querySelector(".ngay").textContent = ngay;
    document.querySelector(".thu").textContent = dinhDangThu.format(date);
}

formLich.addEventListener("submit", function (event) {
    event.preventDefault(); // chặn trang tải lại
    inLich(
        Number(nhapNgay.value),
        Number(nhapThang.value),
        Number(nhapNam.value)
    );
});

const homNay = new Date();
nhapNgay.value = homNay.getDate();
nhapThang.value = homNay.getMonth() + 1;
nhapNam.value = homNay.getFullYear();
inLich(homNay.getDate(), homNay.getMonth() + 1, homNay.getFullYear());
hienLoiChao();