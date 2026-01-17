// ============================
// DARK MODE TOGGLE
// ============================
function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
}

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
// NÚT BẬT DARK MODE
// ============================
document.addEventListener("DOMContentLoaded", function () {
  const darkBtn = document.createElement("button");
  darkBtn.textContent = "🌙 Dark Mode";
  darkBtn.className = "btn";
  darkBtn.style.position = "fixed";
  darkBtn.style.bottom = "20px";
  darkBtn.style.right = "20px";
  darkBtn.style.zIndex = "9999";
  darkBtn.addEventListener("click", toggleDarkMode);
  document.body.appendChild(darkBtn);
});
