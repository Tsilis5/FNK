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

    // Keyboard Navigation for Project Gallery
    document.addEventListener('keydown', (e) => {
        if (!galleryModal.classList.contains('active')) return;

        if (e.key === 'ArrowLeft' && modalPrev) modalPrev.click();
        if (e.key === 'ArrowRight' && modalNext) modalNext.click();
        if (e.key === 'Escape' && modalClose) modalClose.click();
    });

    // ===================================
    // Awards Modal Functionality
    // ===================================

    const awardsData = {
        1: {
            title: 'H77_THE DIAMOND HOUSE',
            subtitle: 'Mies van der Rohe Awards 2022',
            badge: 'EU MIES AWARD 2022',
            location: 'Athens, Greece',
            year: '2022',
            category: 'Residential',
            area: '450 m²',
            description: 'The Diamond House is a stunning contemporary residence that pushes the boundaries of modern architecture. The design features angular geometry inspired by the facets of a diamond, creating dramatic light plays throughout the day. Floor-to-ceiling windows blur the line between interior and exterior spaces, while sustainable materials and energy-efficient systems ensure minimal environmental impact.',
            awardInfo: 'Selected for the prestigious Mies van der Rohe Award 2022, recognizing the most outstanding works of architecture built in Europe. The jury praised the innovative approach to residential design and the seamless integration of form and function.',
            images: [
                { src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200', desc: 'Main facade' },
                { src: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200', desc: 'Living area' },
                { src: 'https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?w=1200', desc: 'Interior details' },
                { src: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200', desc: 'Kitchen' }
            ]
        },
        2: {
            title: 'H34_APARTMENT BUILDING IN VOULA',
            subtitle: 'Mies van der Rohe Awards 2019',
            badge: 'EU MIES AWARD 2019',
            location: 'Voula, Athens',
            year: '2019',
            category: 'Multi-Residential',
            area: '2,800 m²',
            description: 'This apartment building in Voula represents a new paradigm in multi-residential architecture. The design emphasizes privacy while fostering community, with each unit enjoying generous outdoor spaces and sea views. The building\'s stepped profile responds to the sloping site and maximizes natural ventilation and daylight.',
            awardInfo: 'Nominated for the Mies van der Rohe Award 2019, this project was recognized for its innovative approach to urban density and its contribution to sustainable living in the Mediterranean context.',
            images: [
                { src: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200', desc: 'Building exterior' },
                { src: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200', desc: 'Facade detail' },
                { src: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200', desc: 'Terrace view' },
                { src: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200', desc: 'Interior apartment' }
            ]
        },
        3: {
            title: 'C29_OPTIMIST OPTICAL STORE',
            subtitle: 'Mies van der Rohe Awards 2017',
            badge: 'EU MIES AWARD 2017',
            location: 'Athens, Greece',
            year: '2017',
            category: 'Commercial / Retail',
            area: '120 m²',
            description: 'The Optimist Optical Store reimagines the retail experience through architecture. The interior features a dramatic interplay of light and shadow, created by a sculptural ceiling system that diffuses natural light. Custom display units float within the space, allowing products to take center stage while maintaining visual clarity and spatial flow.',
            awardInfo: 'Selected for the Mies van der Rohe Award 2017, this project demonstrates how architectural innovation can transform even small commercial spaces into memorable experiences.',
            images: [
                { src: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200', desc: 'Store interior' },
                { src: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200', desc: 'Display area' },
                { src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200', desc: 'Entrance' },
                { src: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1200', desc: 'Detail shot' }
            ]
        },
        4: {
            title: 'H3_HOUSE',
            subtitle: 'Mies van der Rohe Awards 2015',
            badge: 'EU MIES AWARD 2015',
            location: 'Kifisia, Athens',
            year: '2015',
            category: 'Residential',
            area: '380 m²',
            description: 'H3 House is a minimalist residence that celebrates the relationship between architecture and landscape. The design features three interconnected volumes that frame views of the surrounding garden. Large sliding glass panels open the living spaces to covered terraces, creating a seamless indoor-outdoor living experience typical of Mediterranean architecture.',
            awardInfo: 'Nominated for the prestigious Mies van der Rohe Award 2015, H3 House was recognized for its refined simplicity and thoughtful integration with its suburban context.',
            images: [
                { src: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200', desc: 'Exterior view' },
                { src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200', desc: 'Garden facade' },
                { src: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200', desc: 'Living room' },
                { src: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200', desc: 'Interior' }
            ]
        },
        5: {
            title: 'COASTAL RESIDENCE',
            subtitle: 'Architecture Awards Greece 2024',
            badge: 'ARCH AWARDS GR 2024',
            location: 'Mykonos, Greece',
            year: '2024',
            category: 'Residential',
            area: '520 m²',
            description: 'This coastal residence on Mykonos reinterprets traditional Cycladic architecture through a contemporary lens. The design respects the island\'s vernacular while introducing modern comforts and spatial innovations. White-washed volumes step down the hillside, each framing spectacular views of the Aegean Sea. An infinity pool and expansive terraces extend the living space outdoors.',
            awardInfo: 'Winner of the Architecture Awards Greece 2024 in the Residential category, this project was praised for its sensitive approach to context and its exemplary craftsmanship.',
            images: [
                { src: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1200', desc: 'Sea view' },
                { src: 'https://images.unsplash.com/photo-1613977257592-4871e5fcd7c4?w=1200', desc: 'Pool area' },
                { src: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=1200', desc: 'Terrace' },
                { src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200', desc: 'Living space' }
            ]
        }
    };

    // Award Modal Elements
    const awardModal = document.getElementById('awardModal');
    const awardModalClose = document.querySelector('.award-modal-close');
    const awardModalImage = document.querySelector('.award-modal-image');
    const awardModalThumbnails = document.querySelector('.award-modal-thumbnails');
    const awardModalPrev = document.querySelector('.award-modal-prev');
    const awardModalNext = document.querySelector('.award-modal-next');

    let currentAwardId = null;
    let currentAwardImageIndex = 0;

    // Open Award Modal
    document.querySelectorAll('.award-view-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            currentAwardId = btn.getAttribute('data-award-id');
            currentAwardImageIndex = 0;
            openAwardModal();
        });
    });

    function openAwardModal() {
        const award = awardsData[currentAwardId];
        if (!award) return;

        awardModal.classList.add('active');
        document.body.style.overflow = 'hidden';

        // Populate modal content
        document.querySelector('.award-modal-badge').textContent = award.badge;
        document.querySelector('.award-modal-title').textContent = award.title;
        document.querySelector('.award-modal-subtitle').textContent = award.subtitle;
        document.querySelector('.award-modal-location').textContent = award.location;
        document.querySelector('.award-modal-year').textContent = award.year;
        document.querySelector('.award-modal-category').textContent = award.category;
        document.querySelector('.award-modal-area').textContent = award.area;
        document.querySelector('.award-modal-desc-text').textContent = award.description;
        document.querySelector('.award-modal-award-text').textContent = award.awardInfo;

        // Load thumbnails
        awardModalThumbnails.innerHTML = '';
        award.images.forEach((img, index) => {
            const thumb = document.createElement('img');
            thumb.src = img.src;
            thumb.className = 'award-modal-thumb';
            thumb.addEventListener('click', () => {
                currentAwardImageIndex = index;
                updateAwardModalImage();
            });
            awardModalThumbnails.appendChild(thumb);
        });

        updateAwardModalImage();
        
        // Scroll to top of modal
        document.querySelector('.award-modal-scroll').scrollTop = 0;
    }

    function updateAwardModalImage() {
        const award = awardsData[currentAwardId];
        const currentImg = award.images[currentAwardImageIndex];

        awardModalImage.src = currentImg.src;

        // Update thumbnails
        document.querySelectorAll('.award-modal-thumb').forEach((thumb, index) => {
            thumb.classList.toggle('active', index === currentAwardImageIndex);
        });

        // Update navigation buttons
        awardModalPrev.disabled = currentAwardImageIndex === 0;
        awardModalNext.disabled = currentAwardImageIndex === award.images.length - 1;
    }

    // Close Award Modal
    if (awardModalClose) {
        awardModalClose.addEventListener('click', () => {
            awardModal.classList.remove('active');
            document.body.style.overflow = '';
        });
    }

    if (awardModal) {
        awardModal.addEventListener('click', (e) => {
            if (e.target === awardModal) {
                awardModal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    // Navigate Award Images
    if (awardModalPrev) {
        awardModalPrev.addEventListener('click', () => {
            if (currentAwardImageIndex > 0) {
                currentAwardImageIndex--;
                updateAwardModalImage();
            }
        });
    }

    if (awardModalNext) {
        awardModalNext.addEventListener('click', () => {
            const award = awardsData[currentAwardId];
            if (currentAwardImageIndex < award.images.length - 1) {
                currentAwardImageIndex++;
                updateAwardModalImage();
            }
        });
    }

    // Keyboard Navigation for Award Modal
    document.addEventListener('keydown', (e) => {
        if (!awardModal || !awardModal.classList.contains('active')) return;

        if (e.key === 'ArrowLeft' && awardModalPrev) awardModalPrev.click();
        if (e.key === 'ArrowRight' && awardModalNext) awardModalNext.click();
        if (e.key === 'Escape' && awardModalClose) awardModalClose.click();
    });

    // ===================================
    // Section-based Animation System
    // Triggers animations when sections become visible via parallax
    // ===================================
    
    const sections = document.querySelectorAll('.background');
    const sectionAnimated = new Map();

    function animateSectionEffects(section) {
        if (sectionAnimated.get(section)) return;
        sectionAnimated.set(section, true);

        // EFFECT: Gradient Text Reveal
        const gradientElements = section.querySelectorAll('.gradient-reveal');
        gradientElements.forEach((element) => {
            gsap.from(element, {
                backgroundPosition: '0% 0%',
                duration: 1.8,
                ease: 'power3.out'
            });
        });

        // EFFECT: Split Reveal from Center
        const splitElements = section.querySelectorAll('.split-reveal');
        splitElements.forEach((element) => {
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
                ease: 'power3.out'
            });
        });

        // EFFECT: Blur to Clear
        const blurElements = section.querySelectorAll('.blur-reveal');
        blurElements.forEach((element, index) => {
            gsap.to(element, {
                opacity: 1,
                filter: 'blur(0px)',
                duration: 1.5,
                delay: index * 0.1,
                ease: 'power2.out'
            });
        });
    }

    // Animate first section immediately
    if (sections[0]) {
        animateSectionEffects(sections[0]);
    }

    // Watch for section transitions using MutationObserver
    sections.forEach((section, index) => {
        if (index === 0) return;
        
        const prevSection = sections[index - 1];
        if (!prevSection) return;
        
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.attributeName === 'class') {
                    if (prevSection.classList.contains('down-scroll')) {
                        animateSectionEffects(section);
                    }
                }
            });
        });
        
        observer.observe(prevSection, { attributes: true });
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
