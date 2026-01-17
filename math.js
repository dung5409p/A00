// ============================
// DARK MODE TOGGLE
// ============================
function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
}

// ============================
// ANIMATION KHI CUỘN TRANG
// ============================
window.addEventListener("scroll", function () {
  const elements = document.querySelectorAll(".fade-in, .slide-up, .scale-in");
  elements.forEach((el) => {
    const position = el.getBoundingClientRect().top;
    const screenHeight = window.innerHeight;
    if (position < screenHeight - 100) {
      el.classList.add("active");
    }
  });
});

// ============================
// FORM LIÊN HỆ
// ============================
document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector("form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      alert("Cảm ơn bạn đã gửi góp ý! Chúng tôi sẽ phản hồi sớm.");
      form.reset();
    });
  }
});

// ============================
// TIỆN ÍCH TOÁN HỌC
// ============================

// 1. Đạo hàm đa thức đơn giản: f(x) = ax^n
function derivative(a, n) {
  if (n === 0) return 0;
  return a * n + "x^" + (n - 1);
}
// Ví dụ: derivative(3,2) => "6x^1"

// 2. Tổ hợp C(n,k)
function factorial(num) {
  if (num === 0 || num === 1) return 1;
  return num * factorial(num - 1);
}

function combination(n, k) {
  if (k > n) return 0;
  return factorial(n) / (factorial(k) * factorial(n - k));
}
// Ví dụ: combination(5,2) => 10

// ============================
// NÚT BẬT DARK MODE
// ============================
document.addEventListener("DOMContentLoaded", function () {
  const darkBtn = document.createElement("button");
  darkBtn.textContent = "🌙 Dark Mode";
  darkBtn.className = "btn";
  darkBtn.style.position = "fixed";
  darkBtn.style.bottom = "20px";
  darkBtn.style.right = "20px";
  darkBtn.addEventListener("click", toggleDarkMode);
  document.body.appendChild(darkBtn);
});
