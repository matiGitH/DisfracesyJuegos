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

            // Get target view and show it
            const targetId = splash.dataset.target;
            const targetView = document.getElementById(targetId);
            const ViewContainer = document.getElementById("view-container");
            targetView.classList.remove("hidden");
            ViewContainer.classList.remove("hidden");

            // Update url to 'url#view-name'
            const viewName = targetId.replace("view-", "");
            history.pushState(null, "", "#" + viewName);

            // Get overlay and color
            const overlay = document.getElementById("transition-overlay");
            const color = getComputedStyle(targetView)
                .getPropertyValue("--accent-color");
            overlay.style.backgroundColor = color;
            overlay.classList.remove("hidden");

            // Hide old content instantly
            const mainView = document.getElementById("view-main");
            mainView.style.display = "none";

            // Change nav color
            const nav = document.querySelector(".navbar");
            const colorName = targetView.getAttribute("color");
            nav.classList.add("nav-" + colorName);

            // Scroll to top
            window.scrollTo(0, 0);
                
            setTimeout(() => {

                // Start overlay fade out
                overlay.classList.add("fade-out");

            }, 500);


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

// Direct URL access via hash
document.addEventListener("DOMContentLoaded", () => {
    const hash = window.location.hash.replace("#", "");
    if (!hash) return;

    const targetId = "view-" + hash;
    const targetView = document.getElementById(targetId);
    if (!targetView) return;

    // Mostrar view y container
    const viewContainer = document.getElementById("view-container");
    viewContainer.classList.remove("hidden");
    targetView.classList.remove("hidden");

    // Ocultar main
    const mainView = document.getElementById("view-main");
    mainView.style.display = "none";

    // Aplicar color al nav
    const nav = document.querySelector(".navbar");
    const colorName = targetView.getAttribute("color");
    if (colorName) nav.classList.add("nav-" + colorName);
});

window.addEventListener("popstate", () => {
    const hash = window.location.hash.replace("#", "");

    // Ocultar todas las views
    document.querySelectorAll(".view").forEach(v => v.classList.add("hidden"));

    if (!hash) {
        // Volver al main
        document.getElementById("view-container").classList.add("hidden");
        document.getElementById("view-main").style.display = "";

        // Sacar el color del nav
        const nav = document.querySelector(".navbar");
        nav.className = "navbar";

    } else {
        // Mostrar la view correspondiente
        const targetView = document.getElementById("view-" + hash);
        if (!targetView) return;

        document.getElementById("view-container").classList.remove("hidden");
        document.getElementById("view-main").style.display = "none";
        targetView.classList.remove("hidden");

        // Aplicar color al nav
        const nav = document.querySelector(".navbar");
        nav.className = "navbar";
        const colorName = targetView.getAttribute("color");
        if (colorName) nav.classList.add("nav-" + colorName);
        requestAnimationFrame(() => {
        nav.classList.remove("no-transition");
}       );
    }
});

// doesn't show the body until the page has completely loaded
// document.addEventListener("DOMContentLoaded", () => {
//     const hash = window.location.hash.replace("#", "");

//     if (hash) {
//         const targetId = "view-" + hash;
//         const targetView = document.getElementById(targetId);
//         if (targetView) {
//             document.getElementById("view-container").classList.remove("hidden");
//             targetView.classList.remove("hidden");
//             document.getElementById("view-main").style.display = "none";
//             const nav = document.querySelector(".navbar");
//             const colorName = targetView.getAttribute("color");
//             if (colorName) nav.classList.add("nav-" + colorName);
//         }
//     }

//     // Mostrar el body una vez que todo está listo
//     document.body.style.visibility = "visible";
// });

// Me queda pendiente usar este codigo. Debe ejecutarse si el usuario regresa al main page. Este código elimina la etiqueta de color del nav volviendolo a la normalidad
// // 🔹 Limpiar clases anteriores del tipo "nav-*"
// nav.classList.forEach(cls => {
//     if (cls.startsWith("nav-")) {
//         nav.classList.remove(cls);
//     }
// });