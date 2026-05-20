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
            nav.classList.add("nav-in-view");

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
    nav.classList.add("nav-in-view");
});

// Gestiona hashes y views para navegar entre URLs
window.addEventListener("popstate", () => {
    const overlay = document.getElementById("transition-overlay");
    overlay.classList.add("hidden");
    overlay.classList.remove("fade-out");

    document.querySelectorAll(".splash").forEach(s => s.classList.remove("active"));
    document.querySelectorAll(".container").forEach(c => c.classList.remove("active"));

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
        nav.classList.add("nav-in-view");
        requestAnimationFrame(() => {
        nav.classList.remove("no-transition");
}       );
    }
});

document.fonts.ready.then(() => {
    document.body.classList.add("no-transition");
    document.body.classList.add("visible");
    requestAnimationFrame(() => {
        document.body.classList.remove("no-transition");
    });
});

// =========================
// BACK BUTTONS
// =========================

document.addEventListener("DOMContentLoaded", () => {

    const backButtons = document.querySelectorAll(
        ".back-btn, .an-back-button, .nos-back-button"
    );

    backButtons.forEach(button => {

        button.addEventListener("click", () => {

            // Scroll to top
            window.scrollTo({
                top: 0,
                behavior: "instant"
            });

            // Navigate to homepage
            history.pushState(null, "", location.pathname);

            window.dispatchEvent(
                new PopStateEvent("popstate", { state: null })
            );
        });

    });

});


// =========================
// REVIEWS CAROUSEL
// =========================

const reviewsTrack =
    document.querySelector(".reviews-track");

const leftArrow =
    document.querySelector(".reviews-arrow.left");

const rightArrow =
    document.querySelector(".reviews-arrow.right");

if(reviewsTrack){

    rightArrow.addEventListener("click", () => {

        reviewsTrack.scrollBy({
            left: 380,
            behavior: "smooth"
        });
    });

    leftArrow.addEventListener("click", () => {

        reviewsTrack.scrollBy({
            left: -380,
            behavior: "smooth"
        });
    });
}