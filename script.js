document.addEventListener("DOMContentLoaded", () => {

  // =========================
  // Smooth button click effect
  // =========================
  const buttons = document.querySelectorAll(".btn");

  buttons.forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();

      // تأثير بسيط عند الضغط
      btn.style.transform = "scale(0.97)";

      setTimeout(() => {
        btn.style.transform = "";
      }, 150);
    });
  });

  // =========================
  // Optional: subtle card animation on load
  // =========================
  const card = document.querySelector(".card");
  card.style.opacity = "0";
  card.style.transform = "translateY(20px)";

  setTimeout(() => {
    card.style.transition = "0.6s ease";
    card.style.opacity = "1";
    card.style.transform = "translateY(0)";
  }, 100);

});document.addEventListener("DOMContentLoaded", () => {

  // =========================
  // CARD ENTRY ANIMATION
  // =========================
  const card = document.querySelector(".card");

  card.style.opacity = "0";
  card.style.transform = "translateY(30px)";

  setTimeout(() => {
    card.style.transition = "0.8s ease";
    card.style.opacity = "1";
    card.style.transform = "translateY(0)";
  }, 150);

  // =========================
  // BUTTON CLICK EFFECT
  // =========================
  const buttons = document.querySelectorAll(".btn");

  buttons.forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();

      btn.style.transform = "scale(0.96)";
      setTimeout(() => {
        btn.style.transform = "";
      }, 150);
    });
  });

});