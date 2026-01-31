console.log("Kabira Cleantech Website Loaded");

// Toggle Mobile Menu
const setupMobileMenu = () => {
    // To be implemented if dynamic menu is added
};

// Hero Slider Logic
const initHeroSlider = () => {
    const slides = document.querySelectorAll('.hero-slider .slide');
    if (slides.length === 0) return;

    let currentSlide = 0;
    const slideInterval = 5000; // 5 seconds

    setInterval(() => {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }, slideInterval);
};

// Scroll Animation Init
const initScrollAnimations = () => {
    const reveals = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: Stop observing once revealed
                // observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        threshold: 0.15 // Trigger when 15% of element is visible
    });

    reveals.forEach(reveal => revealObserver.observe(reveal));
};

// Execute when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    setupMobileMenu();
    initHeroSlider();
    initScrollAnimations();
});
