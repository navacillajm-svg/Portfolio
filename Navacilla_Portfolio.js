document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Dynamic Footer Year
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // 2. --- Theme Toggle Logic (Light/Dark Mode) ---
    const body = document.body;
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const storedTheme = localStorage.getItem('theme');

    const applyStoredTheme = () => {
        if (storedTheme) {
            body.classList.remove('dark-mode', 'light-mode'); 
            body.classList.add(storedTheme);
            themeIcon.className = storedTheme === 'dark-mode' ? 'fas fa-sun' : 'fas fa-moon';
        } else {
            body.classList.add('dark-mode');
            themeIcon.className = 'fas fa-sun';
        }
    };
    
    applyStoredTheme();

    // Handle theme toggle click
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const isDarkMode = body.classList.contains('dark-mode');
            
            if (isDarkMode) {
                body.classList.replace('dark-mode', 'light-mode');
                localStorage.setItem('theme', 'light-mode');
                themeIcon.className = 'fas fa-moon'; 
            } else {
                body.classList.replace('light-mode', 'dark-mode');
                localStorage.setItem('theme', 'dark-mode');
                themeIcon.className = 'fas fa-sun'; 
            }
        });
    }

    // 4. --- NEW: Immediate Fade-in for Hero Section ---
    const revealHeroOnLoad = () => {
        const heroSection = document.querySelector('.reveal-on-load');
        // Use a small timeout to ensure the CSS class is registered before the reveal transition starts
        if (heroSection) {
            setTimeout(() => {
                heroSection.classList.add('reveal');
            }, 50); 
        }
    };
    
    revealHeroOnLoad();
    // ----------------------------------------------------


    // 3. --- Intersection Observer for Scroll Reveal Effect (Fade-in for SCROLLING sections) ---
    
    const observerCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add the 'reveal' class to trigger the CSS transition
                entry.target.classList.add('reveal');
                // Stop observing the element once it's visible
                observer.unobserve(entry.target);
            }
        });
    };

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1 
    };

    const sectionsObserver = new IntersectionObserver(observerCallback, observerOptions);

    // Watch all elements that should fade in across all pages (.content-section and .project-card)
    const revealElements = document.querySelectorAll('.content-section, .project-card');
    
    revealElements.forEach(element => {
        // Now we only exclude elements that have the ID 'hero' AND the 'reveal-on-load' class
        // This makes sure the Intersection Observer doesn't interfere with the manual load effect.
        if (!element.classList.contains('reveal-on-load')) { 
            // Apply the initial hidden state class defined in CSS
            element.classList.add('hidden-section');
            sectionsObserver.observe(element);
        }
    });
});