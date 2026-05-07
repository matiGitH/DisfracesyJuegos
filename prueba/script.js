document.addEventListener('DOMContentLoaded', () => {

    const overlay = document.getElementById('transition-overlay');
  
    overlay.classList.remove('hidden'); 
    
    // Hide old content instantly
    const main = document.getElementById('view-main');
    if (main) {
        main.style.display = 'none'; 
    }
    
    // Start overlay fade out
    overlay.classList.add('fade-out');
});

