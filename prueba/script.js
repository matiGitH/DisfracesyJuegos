document.addEventListener("DOMContentLoaded", () => {
  const splash = document.getElementById("splash");

  splash.addEventListener("click", () => {
    splash.classList.add("active");
  });
});