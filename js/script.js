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

            // Splash is clicked
            splash.classList.add("active");
            document.body.classList.add("no-interaction");  
        });
        // When splash animation ends:
        splash.addEventListener("transitionend", (e) => {
            if (e.propertyName !== "transform") return;
            
            // put main-view on top of everything
            const mainView = document.getElementById("view-main");
            mainView.style.zIndex = "1000";

            // Get target view and show it
            const targetId = splash.dataset.target;
            const targetView = document.getElementById(targetId);
            const ViewContainer = document.getElementById("view-container");
            targetView.classList.remove("hidden");
            ViewContainer.classList.remove("hidden");

            // Scroll to top
            window.scrollTo(0, 0);

            // Change nav color
            const nav = document.querySelector(".navbar");
            const color = targetView.getAttribute("color");
            nav.classList.add("nav-" + color);

            // fade main view from splash wrap
            mainView.classList.add("fade-out");

            // Remove no interaction body
            document.body.classList.remove("no-interaction");  
        });

    });


    containers.forEach(container => {
        container.addEventListener("click", () => {
            // Click
            container.classList.add("active");
        });
    });
});

// Me queda pendiente usar este codigo. Debe ejecutarse si el usuario regresa al main page. Este código elimina la etiqueta de color del nav volviendolo a la normalidad
// // 🔹 Limpiar clases anteriores del tipo "nav-*"
// nav.classList.forEach(cls => {
//     if (cls.startsWith("nav-")) {
//         nav.classList.remove(cls);
//     }
// });