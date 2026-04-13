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
