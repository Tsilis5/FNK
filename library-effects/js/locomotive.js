// Initialize Locomotive Scroll
const scroll = new LocomotiveScroll({
    el: document.querySelector('[data-scroll-container]'),
    smooth: true,
    smoothMobile: false,
    resetNativeScroll: true,
    multiplier: 1.0,
    lerp: 0.1, // Smoothness (0-1, lower = smoother but slower)
    smartphone: {
        smooth: false
    },
    tablet: {
        smooth: false
    }
});

// Custom scale animation
scroll.on('call', (func, way, obj) => {
    if (func === 'scaleElement') {
        const element = obj.el;
        const progress = obj.progress;
        const scale = 0.8 + (progress * 0.4); // Scale from 0.8 to 1.2
        element.style.transform = `scale(${scale})`;
    }
});

// Update scroll on window resize
window.addEventListener('resize', () => {
    scroll.update();
});

console.log('✨ Locomotive Scroll Loaded!');
