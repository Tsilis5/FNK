// ===================================
// Parallax Full Page Scroll Effect
// ===================================

(function() {
    'use strict';

    // Variables
    var ticking = false;
    var isFirefox = (/Firefox/i.test(navigator.userAgent));
    var isIe = (/MSIE/i.test(navigator.userAgent)) || (/Trident.*rv\:11\./i.test(navigator.userAgent));
    var scrollSensitivitySetting = 30;
    var slideDurationSetting = 600;
    var currentSlideNumber = 0;
    var totalSlideNumber = document.querySelectorAll(".background").length;

    // Determine scroll direction
    function parallaxScroll(evt) {
        // Check if we're scrolling inside the awards list
        var target = evt.target;
        var awardsContainer = target.closest('.awards-list-container');

        // If we're inside awards container, let it handle the scroll
        if (awardsContainer) {
            var isAtTop = awardsContainer.scrollTop === 0;
            var isAtBottom = awardsContainer.scrollTop + awardsContainer.clientHeight >= awardsContainer.scrollHeight - 1;

            var delta;
            if (isFirefox) {
                delta = evt.detail * (-120);
            } else if (isIe) {
                delta = -evt.deltaY;
            } else {
                delta = evt.wheelDelta;
            }

            // Only trigger parallax if at edges
            if ((delta > 0 && !isAtTop) || (delta < 0 && !isAtBottom)) {
                return; // Let the container scroll
            }
        }

        var delta;

        if (isFirefox) {
            delta = evt.detail * (-120);
        } else if (isIe) {
            delta = -evt.deltaY;
        } else {
            delta = evt.wheelDelta;
        }

        if (ticking != true) {
            if (delta <= -scrollSensitivitySetting) {
                // Down scroll
                ticking = true;
                if (currentSlideNumber !== totalSlideNumber - 1) {
                    currentSlideNumber++;
                    nextItem();
                }
                slideDurationTimeout(slideDurationSetting);
            }
            if (delta >= scrollSensitivitySetting) {
                // Up scroll
                ticking = true;
                if (currentSlideNumber !== 0) {
                    currentSlideNumber--;
                    previousItem();
                }
                slideDurationTimeout(slideDurationSetting);
            }
        }
    }

    // Set timeout to temporarily "lock" slides
    function slideDurationTimeout(slideDuration) {
        setTimeout(function() {
            ticking = false;
        }, slideDuration);
    }

    // Add event listener
    var mousewheelEvent = isFirefox ? "DOMMouseScroll" : "wheel";
    window.addEventListener(mousewheelEvent, _.throttle(parallaxScroll, 60), false);

    // Slide motion
    function nextItem() {
        var previousSlide = document.querySelectorAll(".background")[currentSlideNumber - 1];
        if (previousSlide) {
            previousSlide.classList.remove("up-scroll");
            previousSlide.classList.add("down-scroll");
        }
    }

    function previousItem() {
        var currentSlide = document.querySelectorAll(".background")[currentSlideNumber];
        if (currentSlide) {
            currentSlide.classList.remove("down-scroll");
            currentSlide.classList.add("up-scroll");
        }
    }

    console.log('✨ Parallax scroll effect initialized with ' + totalSlideNumber + ' sections!');

})();

// ===================================
// Main Website Functionality
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    gsap.registerPlugin(ScrollTrigger);

    // Project Gallery Data
    const projectGalleries = {
        1: {
            title: 'VILLA ARTEMIS',
            images: [
                { src: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200', desc: 'Modern facade with clean lines' },
                { src: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200', desc: 'Spacious living area' },
                { src: 'https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?w=1200', desc: 'Master bedroom suite' },
                { src: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200', desc: 'Kitchen and dining area' },
                { src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200', desc: 'Outdoor terrace view' }
            ]
        },
        2: {
            title: 'OFFICE NEXUS',
            images: [
                { src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200', desc: 'Modern office lobby' },
                { src: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200', desc: 'Open workspace' },
                { src: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200', desc: 'Conference room' },
                { src: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1200', desc: 'Executive office' }
            ]
        },
        3: {
            title: 'URBAN BLOCK',
            images: [
                { src: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200', desc: 'Building exterior' },
                { src: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200', desc: 'Ground floor retail' },
                { src: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200', desc: 'Residential units' },
                { src: 'https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=1200', desc: 'Rooftop common area' }
            ]
        },
        4: {
            title: 'AEGEAN HOUSE',
            images: [
                { src: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1200', desc: 'Sea view facade' },
                { src: 'https://images.unsplash.com/photo-1613977257592-4871e5fcd7c4?w=1200', desc: 'Infinity pool' },
                { src: 'https://images.unsplash.com/photo-1613977257365-aaae5a9817ff?w=1200', desc: 'Living room with view' },
                { src: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=1200', desc: 'Outdoor lounge area' }
            ]
        },
        5: {
            title: 'ZENITH TOWER',
            images: [
                { src: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200', desc: 'Tower exterior' },
                { src: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=1200', desc: 'Lobby entrance' },
                { src: 'https://images.unsplash.com/photo-1486718448742-163732cd1544?w=1200', desc: 'Rooftop garden' },
                { src: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200', desc: 'Night view' }
            ]
        }
    };

    // Horizontal Scroll Navigation
    const scrollContainer = document.querySelector('.projects-horizontal-scroll');
    const scrollLeftBtn = document.querySelector('.scroll-nav-left');
    const scrollRightBtn = document.querySelector('.scroll-nav-right');

    if (scrollLeftBtn && scrollRightBtn && scrollContainer) {
        scrollLeftBtn.addEventListener('click', () => {
            scrollContainer.scrollBy({ left: -560, behavior: 'smooth' });
        });

        scrollRightBtn.addEventListener('click', () => {
            scrollContainer.scrollBy({ left: 560, behavior: 'smooth' });
        });
    }

    // Gallery Modal Functionality
    const galleryModal = document.getElementById('galleryModal');
    const modalClose = document.querySelector('.modal-close');
    const modalImage = document.querySelector('.modal-image');
    const modalProjectTitle = document.querySelector('.modal-project-title');
    const modalImageDescription = document.querySelector('.modal-image-description');
    const modalPrev = document.querySelector('.modal-prev');
    const modalNext = document.querySelector('.modal-next');
    const modalThumbnails = document.querySelector('.modal-thumbnails');

    let currentProjectId = null;
    let currentImageIndex = 0;

    // Open Gallery
    document.querySelectorAll('.view-gallery-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            currentProjectId = btn.getAttribute('data-project-id');
            currentImageIndex = 0;
            openGallery();
        });
    });

    function openGallery() {
        if (!projectGalleries[currentProjectId]) return;

        galleryModal.classList.add('active');
        document.body.style.overflow = 'hidden';

        const project = projectGalleries[currentProjectId];
        modalProjectTitle.textContent = project.title;

        // Load thumbnails
        modalThumbnails.innerHTML = '';
        project.images.forEach((img, index) => {
            const thumb = document.createElement('img');
            thumb.src = img.src;
            thumb.className = 'modal-thumbnail';
            thumb.addEventListener('click', () => {
                currentImageIndex = index;
                updateModalImage();
            });
            modalThumbnails.appendChild(thumb);
        });

        updateModalImage();
    }

    function updateModalImage() {
        const project = projectGalleries[currentProjectId];
        const currentImg = project.images[currentImageIndex];

        modalImage.src = currentImg.src;
        modalImageDescription.textContent = currentImg.desc;

        // Update thumbnails
        document.querySelectorAll('.modal-thumbnail').forEach((thumb, index) => {
            thumb.classList.toggle('active', index === currentImageIndex);
        });

        // Update navigation buttons
        modalPrev.disabled = currentImageIndex === 0;
        modalNext.disabled = currentImageIndex === project.images.length - 1;
    }

    // Close Modal
    if (modalClose) {
        modalClose.addEventListener('click', () => {
            galleryModal.classList.remove('active');
            document.body.style.overflow = '';
        });
    }

    if (galleryModal) {
        galleryModal.addEventListener('click', (e) => {
            if (e.target === galleryModal) {
                galleryModal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    // Navigate Images
    if (modalPrev) {
        modalPrev.addEventListener('click', () => {
            if (currentImageIndex > 0) {
                currentImageIndex--;
                updateModalImage();
            }
        });
    }

    if (modalNext) {
        modalNext.addEventListener('click', () => {
            const project = projectGalleries[currentProjectId];
            if (currentImageIndex < project.images.length - 1) {
                currentImageIndex++;
                updateModalImage();
            }
        });
    }

    // Keyboard Navigation
    document.addEventListener('keydown', (e) => {
        if (!galleryModal.classList.contains('active')) return;

        if (e.key === 'ArrowLeft' && modalPrev) modalPrev.click();
        if (e.key === 'ArrowRight' && modalNext) modalNext.click();
        if (e.key === 'Escape' && modalClose) modalClose.click();
    });

    // EFFECT: Gradient Text Reveal
    const gradientRevealElements = document.querySelectorAll('.gradient-reveal');
    gradientRevealElements.forEach((element) => {
        gsap.from(element, {
            backgroundPosition: '0% 0%',
            duration: 1.8,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: element,
                start: 'top 80%',
                toggleActions: 'play none none none'
            }
        });
    });

    // EFFECT: Split Reveal from Center
    const splitRevealElements = document.querySelectorAll('.split-reveal');
    splitRevealElements.forEach((element) => {
        const split = new SplitType(element, {types: 'chars'});
        const centerIndex = Math.floor(split.chars.length / 2);

        gsap.from(split.chars, {
            x: (i) => (i < centerIndex ? -100 : 100),
            opacity: 0,
            duration: 1.2,
            stagger: {
                each: 0.04,
                from: 'center'
            },
            ease: 'power3.out',
            scrollTrigger: {
                trigger: element,
                start: 'top 85%',
                toggleActions: 'play none none none'
            }
        });
    });

    // EFFECT: Blur to Clear
    const blurRevealElements = document.querySelectorAll('.blur-reveal');
    blurRevealElements.forEach((element) => {
        gsap.to(element, {
            opacity: 1,
            filter: 'blur(0px)',
            duration: 1.5,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: element,
                start: 'top 80%',
                toggleActions: 'play none none none'
            }
        });
    });

    // Smooth scroll for navigation (within sections)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);

            // Find which section index contains this ID
            const sections = document.querySelectorAll('.background');
            sections.forEach((section, index) => {
                if (section.id === targetId) {
                    // Simulate scrolling to that section
                    const currentSection = document.querySelectorAll('.background')[0];
                    for (let i = 0; i < index; i++) {
                        // Trigger parallax scroll to the target section
                        setTimeout(() => {
                            const scrollEvent = new WheelEvent('wheel', {
                                deltaY: 100,
                                bubbles: true,
                                cancelable: true
                            });
                            window.dispatchEvent(scrollEvent);
                        }, i * 700);
                    }
                }
            });
        });
    });

    console.log('✨ FNK Studio - All effects loaded successfully!');
});
