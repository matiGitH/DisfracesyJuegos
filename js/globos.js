const root = document.getElementById('view-globos');
if (root) {
    const quickButtons = root.querySelectorAll('.gl-quick-btn');

    quickButtons.forEach(button => {
        button.addEventListener('click', () => {
            const target = root.querySelector(`#${button.dataset.target}`);
            if (!target) return;

            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    });

    // Hero primary button: scroll to promotions header
    const heroPrimary = root.querySelector('.gl-hero-btn.primary');
    const promoHeader = root.querySelector('.gl-promo-header');
    if (heroPrimary && promoHeader) {
        heroPrimary.addEventListener('click', () => {
            promoHeader.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    }
}

// Carousel functionality

/**
 * initCarrousel(trackId)
 * - Flechas que detectan correctamente el borde derecho
 * - Se auto-oculta si todas las imágenes entran sin scroll
 */
function initCarrousel(trackId) {
    const track   = root ? root.querySelector('#' + trackId) : document.getElementById(trackId);
    const wrapper = track.closest('.gl-carrousel-wrapper');
    const btnPrev = wrapper.querySelector('.gl-carrousel-btn.prev');
    const btnNext = wrapper.querySelector('.gl-carrousel-btn.next');
    const cards   = [...track.querySelectorAll('.gl-image-container')];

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

    let scrollEndTimeout;

    /* ── Actualizar flechas al scrollear ─────────────────────── */
    function onScroll() {
        const atStart = track.scrollLeft <= 1;
        const atEnd = track.scrollLeft >= track.scrollWidth - track.clientWidth - 1;

        btnPrev.classList.toggle('hidden', atStart);
        btnNext.classList.toggle('hidden', atEnd);
    }

    const scheduleScrollUpdate = () => {
        onScroll();
        clearTimeout(scrollEndTimeout);
        scrollEndTimeout = window.setTimeout(onScroll, 100);
    };

    track.addEventListener('scroll', scheduleScrollUpdate, { passive: true });

    /* ── Auto-detectar si se necesita scroll ─────────────────── */
    function checkOverflow() {
        const needsScroll = track.scrollWidth > track.clientWidth + 1;
        btnPrev.style.display = needsScroll ? '' : 'none';
        btnNext.style.display = needsScroll ? '' : 'none';

        if (needsScroll) {
            btnPrev.classList.add('hidden');
            btnNext.classList.remove('hidden');
            requestAnimationFrame(() => {
                track.scrollLeft = 0;
                requestAnimationFrame(() => {
                    onScroll();
                    clearTimeout(scrollEndTimeout);
                    scrollEndTimeout = window.setTimeout(onScroll, 100);
                });
            });
        } else {
            btnPrev.classList.add('hidden');
            btnNext.classList.add('hidden');
        }
    }

    // Se re-ejecuta cada vez que cambia el tamaño del contenedor
    const ro = new ResizeObserver(checkOverflow);
    ro.observe(track);
    track.scrollLeft = 0;   // ← forzar posición inicial antes de cualquier evaluación
    checkOverflow();
    window.addEventListener('load', checkOverflow);
}

/* Inicializar cada carrousel de la página */
initCarrousel('view-globos-carrousel-latex');
initCarrousel('view-globos-carrousel-metalizados');
initCarrousel('view-globos-carrousel-cristal');
initCarrousel('view-globos-carrousel-letras-numeros');
initCarrousel('view-globos-carrousel-numeros-gigantes');
initCarrousel('view-globos-carrousel-clientes');