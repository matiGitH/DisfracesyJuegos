// Navbar scroll animation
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

// splashes click animation
document.addEventListener("DOMContentLoaded", () => {
    const splashes = document.querySelectorAll(".splash");
    const containers = document.querySelectorAll(".container");

    splashes.forEach(splash => {
        splash.addEventListener("click", () => {

            // Click
            splash.classList.add("active");
            document.body.classList.add("no-interaction");
            
        });
    });

    containers.forEach(container => {
        container.addEventListener("click", () => {

            // Click
            container.classList.add("active");
            
        });
    });

});