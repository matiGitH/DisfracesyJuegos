document.addEventListener("DOMContentLoaded", () => {
    let lastScroll = 0;
    const threshold = 8;
    const header = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > lastScroll + threshold && currentScroll > 80) {
            header.classList.add('nav-hidden');
        } 
        else if (currentScroll < lastScroll - threshold) {
            header.classList.remove('nav-hidden');
        }

        lastScroll = currentScroll;
    });
});

document.addEventListener("DOMContentLoaded", () => {
    const splashes = document.querySelectorAll(".splash");

    splashes.forEach(splash => {
        splash.addEventListener("click", () => {

            // 🔹 Opcional: desactivar otros splashes
            splashes.forEach(s => s.classList.remove("active"));

            // 🔹 activar el clickeado
            splash.classList.add("active");
        });
    });
});
