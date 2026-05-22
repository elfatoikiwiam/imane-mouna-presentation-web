const btn = document.getElementById("btn");
if (btn) {
  btn.addEventListener("click", function () {
    window.location.href = "vases.html";
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.card');
  cards.forEach((card, index) => {
    setTimeout(() => {
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, 100 + (200 * index));
  });
});