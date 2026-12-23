const form = document.getElementById('frmClb');
const ketQua = document.getElementById('ketQua');

form.addEventListener('submit', function (e) {
  e.preventDefault(); // k cho tải lại trang

  if (!form.checkValidity()) return; // thiếu/sai thì dừng

  const hoTen = document.getElementById('hoTen').value.trim();
  const maSv = document.getElementById('maSv').value.trim();
  const lop = document.getElementById('lop').value;
  const kyNang = document.querySelector('input[name="kn"]:checked').value;

  ketQua.textContent = `Đăng ký thành công: ${hoTen} (${maSv} - ${lop}) | Kỹ năng: ${kyNang}`;
  ketQua.classList.remove('d-none');
});