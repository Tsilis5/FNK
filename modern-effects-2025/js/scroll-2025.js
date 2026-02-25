document.addEventListener('DOMContentLoaded', () => {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined' || typeof LocomotiveScroll === 'undefined') {
        console.warn('Required animation libraries are missing for Scroll Lab.');
        return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const scrollContainer = document.querySelector('#scroll-container');
    if (!scrollContainer) {
        return;
    }

    const splitInstances = [];

    const locoScroll = new LocomotiveScroll({
        el: scrollContainer,
        smooth: true,
        lerp: 0.09,
        multiplier: 1,
        smartphone: {
            smooth: true,
        },
        tablet: {
            smooth: true,
        },
    });

    locoScroll.on('scroll', ScrollTrigger.update);

    ScrollTrigger.scrollerProxy(scrollContainer, {
        scrollTop(value) {
            if (arguments.length) {
                locoScroll.scrollTo(value, { duration: 0, disableLerp: true });
            }
            return locoScroll.scroll.instance.scroll.y;
        },
        getBoundingClientRect() {
            return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight };
        },
        pinType: 'transform',
    });

    ScrollTrigger.defaults({
        scroller: scrollContainer,
    });

    const splitTargets = document.querySelectorAll('[data-split]');
    splitTargets.forEach((target) => {
        const split = new SplitType(target, {
            types: 'words, chars',
        });
        splitInstances.push(split);

        gsap.set(split.chars, {
            opacity: 0,
            yPercent: 120,
            rotateX: 55,
            transformOrigin: '50% 100%',
        });

        gsap.to(split.chars, {
            opacity: 1,
            yPercent: 0,
            rotateX: 0,
            ease: 'power4.out',
            duration: 1.1,
            stagger: {
                from: 'random',
                amount: 0.9,
            },
            scrollTrigger: {
                trigger: target,
                start: 'top 80%',
            },
        });
    });

    gsap.utils.toArray('[data-animate="fade"]').forEach((element) => {
        gsap.fromTo(
            element,
            {
                y: 40,
                opacity: 0,
                filter: 'blur(12px)',
            },
            {
                y: 0,
                opacity: 1,
                filter: 'blur(0px)',
                duration: 1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: element,
                    start: 'top 85%',
                },
            },
        );
    });

    gsap.utils.toArray('[data-animate="stagger"]').forEach((group) => {
        const items = Array.from(group.children);
        if (!items.length) {
            return;
        }
        gsap.from(items, {
            y: 20,
            opacity: 0,
            duration: 0.9,
            ease: 'power2.out',
            stagger: 0.08,
            scrollTrigger: {
                trigger: group,
                start: 'top 85%',
            },
        });
    });

    gsap.utils.toArray('.parallax-card').forEach((card) => {
        gsap.from(card, {
            y: 60,
            opacity: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
            },
        });
    });

    gsap.utils.toArray('[data-animate="card"]').forEach((card) => {
        gsap.from(card, {
            y: 50,
            opacity: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                onEnter: () => card.classList.add('gsap-animated'),
                onEnterBack: () => card.classList.add('gsap-animated'),
            },
        });
    });

    const indicatorCircle = document.querySelector('.scroll-indicator .indicator');
    const indicatorLabel = document.querySelector('.indicator-label');
    const indicatorCircumference = 339.292;

    if (indicatorCircle && indicatorLabel) {
        ScrollTrigger.create({
            start: 0,
            end: () => locoScroll.scroll.instance.limit.y || scrollContainer.scrollHeight - window.innerHeight,
            onUpdate: (self) => {
                const progress = self.progress;
                const offset = indicatorCircumference - progress * indicatorCircumference;
                indicatorCircle.style.strokeDashoffset = offset;
                indicatorLabel.textContent = `${Math.round(progress * 100)}%`;
            },
        });
    }

    const pinPanels = gsap.utils.toArray('[data-panel]');
    const pinOverlay = document.querySelector('.pin-overlay');
    let activePanelIndex = 0;

    const setActivePanel = (index) => {
        if (!pinPanels.length || index === activePanelIndex || index < 0 || index >= pinPanels.length) {
            return;
        }

        const previous = pinPanels[activePanelIndex];
        const current = pinPanels[index];

        if (previous) {
            previous.classList.remove('is-active');
        }
        if (current) {
            current.classList.add('is-active');
            gsap.fromTo(
                current,
                { y: 40, opacity: 0.35 },
                { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out' },
            );
        }

        activePanelIndex = index;
    };

    if (pinPanels.length) {
        pinPanels[0].classList.add('is-active');
        ScrollTrigger.create({
            trigger: '.pin-stage',
            start: 'top top',
            end: () => `+=${pinPanels.length * window.innerHeight * 0.8}`,
            pin: true,
            scrub: true,
            snap: pinPanels.length > 1
                ? {
                    snapTo: (value) => {
                        const snapped = Math.round(value * (pinPanels.length - 1));
                        return snapped / (pinPanels.length - 1);
                    },
                    duration: 0.6,
                    ease: 'power2.out',
                }
                : false,
            onUpdate: (self) => {
                const index = Math.round(self.progress * (pinPanels.length - 1));
                if (index !== activePanelIndex) {
                    setActivePanel(index);
                }

                if (pinOverlay) {
                    gsap.to(pinOverlay, {
                        opacity: 0.25 + self.progress * 0.6,
                        duration: 0.4,
                        overwrite: 'auto',
                    });
                }
            },
        });
    }

    const reactor = document.querySelector('.color-reactor');
    if (reactor) {
        gsap.to(reactor, {
            '--reactor-hue': 420,
            '--reactor-light': 68,
            ease: 'none',
            scrollTrigger: {
                trigger: reactor,
                start: 'top 80%',
                end: 'bottom top',
                scrub: true,
            },
        });
    }

    const reactorParticles = document.querySelectorAll('.reactor-particle');
    reactorParticles.forEach((particle, index) => {
        gsap.to(particle, {
            scale: 1.3,
            opacity: 0.8,
            duration: 2.5,
            yoyo: true,
            repeat: -1,
            delay: index * 0.2,
            ease: 'sine.inOut',
        });
    });

    const storylineTrack = document.querySelector('[data-storyline]');
    if (storylineTrack) {
        gsap.to(storylineTrack, {
            '--line-progress': 1,
            duration: 1.2,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: storylineTrack,
                start: 'top 80%',
            },
        });
    }

    const parallaxColumns = gsap.utils.toArray('[data-animate="column"]');
    parallaxColumns.forEach((column) => {
        gsap.from(column.querySelectorAll('.parallax-card'), {
            y: 60,
            opacity: 0,
            duration: 1,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: column,
                start: 'top 85%',
            },
        });
    });

    const closingInner = document.querySelector('.closing-inner');
    if (closingInner) {
        gsap.from(closingInner, {
            y: 40,
            opacity: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: closingInner,
                start: 'top 85%',
            },
        });
    }

    ScrollTrigger.addEventListener('refresh', () => locoScroll.update());
    ScrollTrigger.refresh();

    // Effect #1: Infinite Text Scroll + Gradient on Scroll
    const infiniteTextTrack = document.querySelector('.infinite-text-track');
    if (infiniteTextTrack) {
        gsap.to(infiniteTextTrack, {
            xPercent: -50,
            ease: 'none',
            duration: 20,
            repeat: -1
        });

        const infiniteItems = document.querySelectorAll('.infinite-text-item');
        ScrollTrigger.create({
            start: 0,
            end: 'max',
            onUpdate: (self) => {
                const hue = 260 + (self.progress * 160);
                infiniteItems.forEach((item) => {
                    item.style.background = `linear-gradient(90deg, hsl(${hue}, 82%, 65%), hsl(${hue + 40}, 75%, 60%))`;
                    item.style.webkitBackgroundClip = 'text';
                    item.style.webkitTextFillColor = 'transparent';
                    item.style.backgroundClip = 'text';
                });
            }
        });
    }

    // Effect #7: Horizontal Scroll
    const horizontalSection = document.querySelector('#effect-horizontal-scroll');
    const horizontalContent = document.querySelector('.horizontal-scroll-content');
    if (horizontalSection && horizontalContent) {
        const panels = gsap.utils.toArray('.h-scroll-panel');
        gsap.to(horizontalContent, {
            xPercent: -100 * (panels.length - 1) / panels.length,
            ease: 'none',
            scrollTrigger: {
                trigger: horizontalSection,
                start: 'top top',
                end: () => `+=${horizontalContent.offsetWidth}`,
                pin: true,
                scrub: 1,
                anticipatePin: 1
            }
        });
    }

    // Effect #8: Gradient Text Reveal
    const gradientRevealElements = document.querySelectorAll('[data-scroll-reveal]');
    gradientRevealElements.forEach((element) => {
        gsap.from(element, {
            backgroundPosition: '0% 0%',
            duration: 1.5,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: element,
                start: 'top 80%'
            }
        });
    });

    // Effect #9: Circular Progress (already handled by indicator above, but add section-specific one)
    const circularProgress = document.querySelector('.circular-progress .progress-ring');
    const progressPercent = document.querySelector('.progress-percent');
    if (circularProgress && progressPercent) {
        const radius = 90;
        const circumference = 2 * Math.PI * radius;
        circularProgress.style.strokeDasharray = circumference;
        circularProgress.style.strokeDashoffset = circumference;

        ScrollTrigger.create({
            trigger: '#effect-circular-progress',
            start: 'top center',
            end: 'bottom center',
            onUpdate: (self) => {
                const progress = self.progress;
                const offset = circumference - (progress * circumference);
                circularProgress.style.strokeDashoffset = offset;
                progressPercent.textContent = `${Math.round(progress * 100)}%`;
            }
        });
    }

    // Effect #10: Animated Counters
    const counterBoxes = document.querySelectorAll('[data-scroll-counter]');
    counterBoxes.forEach((box) => {
        const valueElement = box.querySelector('.counter-value');
        const target = parseInt(valueElement.getAttribute('data-target'));

        gsap.from(valueElement, {
            textContent: 0,
            duration: 2,
            ease: 'power2.out',
            snap: { textContent: 1 },
            scrollTrigger: {
                trigger: box,
                start: 'top 80%',
                toggleActions: 'play none none none'
            },
            onUpdate: function() {
                valueElement.textContent = Math.ceil(valueElement.textContent);
            }
        });

        gsap.to(valueElement, {
            textContent: target,
            duration: 2,
            ease: 'power2.out',
            snap: { textContent: 1 },
            scrollTrigger: {
                trigger: box,
                start: 'top 80%',
                toggleActions: 'play none none none'
            }
        });
    });

    // Effect #11: Image Parallax
    const parallaxImage = document.querySelector('.parallax-image');
    if (parallaxImage) {
        gsap.to(parallaxImage, {
            y: -80,
            scale: 1.2,
            ease: 'none',
            scrollTrigger: {
                trigger: '.parallax-image-container',
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1
            }
        });
    }

    // Effect #12: Staggered Card Reveal
    const staggerContainer = document.querySelector('[data-scroll-stagger]');
    if (staggerContainer) {
        const staggerCards = staggerContainer.querySelectorAll('.stagger-card');
        gsap.from(staggerCards, {
            y: 80,
            opacity: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: staggerContainer,
                start: 'top 80%'
            }
        });
    }

    // Effect #13: Morphing Background
    const morphBgSection = document.querySelector('.morph-bg-section');
    if (morphBgSection) {
        gsap.to(morphBgSection, {
            '--morph-hue-1': 320,
            '--morph-hue-2': 280,
            ease: 'none',
            scrollTrigger: {
                trigger: morphBgSection,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1
            }
        });
    }

    window.addEventListener('beforeunload', () => {
        splitInstances.forEach((instance) => instance.revert());
    });
});
