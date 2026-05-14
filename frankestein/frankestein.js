const quickButtons =
    document.querySelectorAll(".quick-btn");

quickButtons.forEach(button => {

    button.addEventListener("click", () => {

        const target =
            document.getElementById(
                button.dataset.target
            );

        target.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });
});

// Carousel functionality

/**
 * initCarrousel(trackId)
 * - Flechas que detectan correctamente el borde derecho
 * - Se auto-oculta si todas las imágenes entran sin scroll
 */
function initCarrousel(trackId) {
    const track   = document.getElementById(trackId);
    const wrapper = track.closest('.carrousel-wrapper');
    const btnPrev = wrapper.querySelector('.carrousel-btn.prev');
    const btnNext = wrapper.querySelector('.carrousel-btn.next');
    const cards   = [...track.querySelectorAll('.image-container')];

    if (!cards.length) return;

    /* ── Scroll a card por índice ────────────────────────────── */
    function scrollToCard(index) {
        const card = cards[index];
        track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: 'smooth' });
    }

    /* ── Card más cercano al borde izquierdo ─────────────────── */
    function getVisibleIndex() {
        const scrollLeft = track.scrollLeft;
        let closest = 0, minDist = Infinity;
        cards.forEach((card, i) => {
            const dist = Math.abs(card.offsetLeft - track.offsetLeft - scrollLeft);
            if (dist < minDist) { minDist = dist; closest = i; }
        });
        return closest;
    }

    btnPrev.addEventListener('click', () => {
        const idx = getVisibleIndex();
        if (idx > 0) scrollToCard(idx - 1);
    });

    btnNext.addEventListener('click', () => {
        const idx = getVisibleIndex();
        if (idx < cards.length - 1) scrollToCard(idx + 1);
    });

    /* ── Actualizar flechas al scrollear ─────────────────────── */
    function onScroll() {
        const atStart = track.scrollLeft <= 5;   // ← era <= 1
        const atEnd   = track.scrollLeft + track.clientWidth >= track.scrollWidth - 1;
    }

    track.addEventListener('scroll', onScroll, { passive: true });

    /* ── Auto-detectar si se necesita scroll ─────────────────── */
    function checkOverflow() {
        const needsScroll = track.scrollWidth > track.clientWidth + 1;
        btnPrev.style.display = needsScroll ? '' : 'none';
        btnNext.style.display = needsScroll ? '' : 'none';
        onScroll();
    }

    // Se re-ejecuta cada vez que cambia el tamaño del contenedor
    const ro = new ResizeObserver(checkOverflow);
    ro.observe(track);
    track.scrollLeft = 0;   // ← forzar posición inicial antes de cualquier evaluación
    checkOverflow();
    window.addEventListener('load', checkOverflow);
}

/* Inicializar cada carrousel de la página */
initCarrousel('carrousel-latex');
initCarrousel('carrousel-metalizados');
initCarrousel('carrousel-cristal');
initCarrousel('carrousel-letras-numeros')
initCarrousel('carrousel-numeros-gigantes')
initCarrousel('carrousel-clientes')