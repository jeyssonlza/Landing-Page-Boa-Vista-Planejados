document.addEventListener('DOMContentLoaded', () => {

    // Intersection Observer for Timeline Animation
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: Stop observing once visible if you want animation only once
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const timelineBlocks = document.querySelectorAll('.timeline-block');
    timelineBlocks.forEach(block => {
        observer.observe(block);
    });

    // Smooth Scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Simple interaction for CTA buttons to show alert (Simulation)
    const ctaButtons = document.querySelectorAll('.btn-primary');
    ctaButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            if (btn.getAttribute('href') !== '#timeline') {
                // If it's the "Aprobar" button (not the hero one that scrolls)
                if (!btn.getAttribute('href')) {
                    alert('¡Excelente elección! Redirigiendo al contrato digital...');
                }
            }
        });
    });
});
