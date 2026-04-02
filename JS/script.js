const reveals = document.querySelectorAll(".reveal");
const cards = document.querySelectorAll(".feature-card, .step-card, .pricing-card, .testimonial-card");

window.addEventListener("scroll", () => {

  reveals.forEach((el) => {
    if (el.getBoundingClientRect().top < window.innerHeight - 100) {
      el.classList.add("active");
    }
  });

  cards.forEach((card) => {
  if (card.getBoundingClientRect().top < window.innerHeight - 50) {
    card.classList.add("show");
  }
});

  // navbar scroll effect
  const navbar = document.querySelector(".navbar");
  navbar.classList.toggle("scrolled", window.scrollY > 50);
});

// FAQ
const items = document.querySelectorAll(".faq-item");

items.forEach(item => {
  const btn = item.querySelector(".faq-question");
  btn.addEventListener("click", () => {
    item.classList.toggle("active");
  });
});
