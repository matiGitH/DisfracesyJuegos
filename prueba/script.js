// HEADER HIDE/SHOW
let lastScroll = 0;
const header = document.getElementById("header");

window.addEventListener("scroll", () => {
  let currentScroll = window.pageYOffset;

  if (currentScroll > lastScroll) {
    header.style.top = "-80px";
  } else {
    header.style.top = "0";
  }

  lastScroll = currentScroll;
});

// CARRUSEL OPINIONES
let index = 0;
const testimonials = document.querySelectorAll(".testimonial");

setInterval(() => {
  testimonials[index].classList.remove("active");
  index = (index + 1) % testimonials.length;
  testimonials[index].classList.add("active");
}, 3000);