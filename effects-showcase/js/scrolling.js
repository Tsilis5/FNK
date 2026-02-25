// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');

            // Counter animation
            if (entry.target.classList.contains('counter-item')) {
                animateCounter(entry.target);
            }
        }
    });
}, observerOptions);

// Observe all elements with data-scroll attribute
const scrollElements = document.querySelectorAll('[data-scroll]');
scrollElements.forEach(el => observer.observe(el));

// Parallax effect
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;

    const layerBack = document.querySelector('.layer-back');
    const layerMid = document.querySelector('.layer-mid');

    if (layerBack) layerBack.style.transform = `translateY(${scrolled * 0.5}px)`;
    if (layerMid) layerMid.style.transform = `translateY(${scrolled * 0.3}px)`;
});

// Counter animation function
function animateCounter(element) {
    const numberElement = element.querySelector('.counter-number');
    if (!numberElement || numberElement.dataset.animated) return;

    const target = parseInt(numberElement.dataset.count);
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            numberElement.textContent = target + '+';
            clearInterval(timer);
        } else {
            numberElement.textContent = Math.floor(current);
        }
    }, 16);

    numberElement.dataset.animated = 'true';
}

// Horizontal scroll hint
const horizontalScroll = document.querySelector('.horizontal-scroll-container');
if (horizontalScroll) {
    // Add scroll behavior
    horizontalScroll.addEventListener('wheel', (e) => {
        if (e.deltaY !== 0) {
            e.preventDefault();
            horizontalScroll.scrollLeft += e.deltaY;
        }
    });
}

console.log('✨ Scrolling effects loaded!');
