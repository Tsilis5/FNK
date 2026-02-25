// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all elements with data-scroll
const scrollElements = document.querySelectorAll('[data-scroll]');
scrollElements.forEach(el => observer.observe(el));

// Effect 4: Flip Cards
const flipCards = document.querySelectorAll('.flip-card');
flipCards.forEach(card => {
    card.addEventListener('click', () => {
        card.classList.toggle('flipped');
    });
});

// Effect 6: 3D Tilt Effect
const tiltCards = document.querySelectorAll('.tilt-card');
tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
    });
});

// Effect 7: Expand Gallery
const expandItems = document.querySelectorAll('.expand-item');
expandItems.forEach(item => {
    const closeBtn = item.querySelector('.close-btn');

    item.addEventListener('click', (e) => {
        if (!e.target.classList.contains('close-btn')) {
            // Close all others
            expandItems.forEach(other => {
                if (other !== item) other.classList.remove('expanded');
            });
            item.classList.toggle('expanded');
        }
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            item.classList.remove('expanded');
        });
    }
});

// Effect 8: Parallax Cards
const parallaxCards = document.querySelectorAll('.parallax-card');
parallaxCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const xPercent = (x / rect.width - 0.5) * 20;
        const yPercent = (y / rect.height - 0.5) * 20;

        const bg = card.querySelector('.parallax-bg');
        const content = card.querySelector('.parallax-content');

        bg.style.transform = `translate(${xPercent}px, ${yPercent}px) scale(1.1)`;
        content.style.transform = `translate(${xPercent * 0.5}px, ${yPercent * 0.5}px)`;
    });

    card.addEventListener('mouseleave', () => {
        const bg = card.querySelector('.parallax-bg');
        const content = card.querySelector('.parallax-content');
        bg.style.transform = 'translate(0, 0) scale(1)';
        content.style.transform = 'translate(0, 0)';
    });
});

// Effect 9: Filter Gallery
const filterBtns = document.querySelectorAll('.filter-btn');
const filterItems = document.querySelectorAll('.filter-item');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');

        // Update active button
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Filter items
        filterItems.forEach(item => {
            const category = item.getAttribute('data-category');

            if (filter === 'all' || category === filter) {
                item.classList.remove('hidden');
            } else {
                item.classList.add('hidden');
            }
        });
    });
});

// Effect 11: Grid Morph
const morphBtn = document.querySelector('.morph-btn');
const morphGrid = document.querySelector('.morph-grid');
let currentLayout = 1;

if (morphBtn && morphGrid) {
    morphBtn.addEventListener('click', () => {
        currentLayout = (currentLayout % 3) + 1;

        morphGrid.classList.remove('layout-2', 'layout-3');

        if (currentLayout === 2) {
            morphGrid.classList.add('layout-2');
            morphBtn.textContent = 'Switch to List';
        } else if (currentLayout === 3) {
            morphGrid.classList.add('layout-3');
            morphBtn.textContent = 'Switch to Grid';
        } else {
            morphBtn.textContent = 'Switch to 2 Columns';
        }
    });
}

// Effect 13: Lightbox
const lightboxThumbs = document.querySelectorAll('.lightbox-thumb');
const lightboxModal = document.querySelector('.lightbox-modal');
const lightboxClose = document.querySelector('.lightbox-close');

lightboxThumbs.forEach(thumb => {
    thumb.addEventListener('click', () => {
        lightboxModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
});

if (lightboxClose) {
    lightboxClose.addEventListener('click', () => {
        lightboxModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
}

if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
        if (e.target === lightboxModal) {
            lightboxModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
}

// Effect 14: Carousel
const carouselItems = document.querySelectorAll('.carousel-item');
const prevBtn = document.querySelector('.carousel-btn.prev');
const nextBtn = document.querySelector('.carousel-btn.next');
const dots = document.querySelectorAll('.dot');
let currentSlide = 0;

function showSlide(index) {
    carouselItems.forEach((item, i) => {
        item.classList.remove('active', 'prev');
        if (i === index) {
            item.classList.add('active');
        } else if (i < index) {
            item.classList.add('prev');
        }
    });

    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % carouselItems.length;
    showSlide(currentSlide);
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + carouselItems.length) % carouselItems.length;
    showSlide(currentSlide);
}

if (nextBtn) nextBtn.addEventListener('click', nextSlide);
if (prevBtn) prevBtn.addEventListener('click', prevSlide);

dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
        currentSlide = i;
        showSlide(currentSlide);
    });
});

// Auto-play carousel
setInterval(nextSlide, 5000);

console.log('✨ Gallery effects loaded!');
