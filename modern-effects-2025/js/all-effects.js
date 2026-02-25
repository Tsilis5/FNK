document.addEventListener('DOMContentLoaded', () => {
    gsap.registerPlugin(ScrollTrigger);

    const scrollContainer = document.querySelector('#scroll-container');
    if (!scrollContainer) return;

    // Initialize Locomotive Scroll
    const locoScroll = new LocomotiveScroll({
        el: scrollContainer,
        smooth: true,
        lerp: 0.09,
        multiplier: 1,
        smartphone: {smooth: true},
        tablet: {smooth: true}
    });

    locoScroll.on('scroll', ScrollTrigger.update);

    ScrollTrigger.scrollerProxy(scrollContainer, {
        scrollTop(value) {
            if (arguments.length) {
                locoScroll.scrollTo(value, {duration: 0, disableLerp: true});
            }
            return locoScroll.scroll.instance.scroll.y;
        },
        getBoundingClientRect() {
            return {top: 0, left: 0, width: window.innerWidth, height: window.innerHeight};
        },
        pinType: 'transform'
    });

    ScrollTrigger.defaults({scroller: scrollContainer});

    // Scroll Progress Bar
    const progressBar = document.querySelector('.scroll-progress-bar');
    if (progressBar) {
        ScrollTrigger.create({
            start: 0,
            end: () => locoScroll.scroll.instance.limit.y || scrollContainer.scrollHeight - window.innerHeight,
            onUpdate: (self) => {
                progressBar.style.width = `${self.progress * 100}%`;
            }
        });
    }

    // SplitType for titles
    const splitTargets = document.querySelectorAll('[data-split]');
    splitTargets.forEach((target) => {
        const split = new SplitType(target, {types: 'words, chars'});
        gsap.set(split.chars, {opacity: 0, yPercent: 120, rotateX: 55, transformOrigin: '50% 100%'});
        gsap.to(split.chars, {
            opacity: 1, yPercent: 0, rotateX: 0, ease: 'power4.out', duration: 1.1,
            stagger: {from: 'random', amount: 0.9},
            scrollTrigger: {trigger: target, start: 'top 80%'}
        });
    });

    // EFFECT #1: Infinite Text Scroll + Gradient
    const infiniteTextTrack = document.querySelector('.infinite-text-track');
    if (infiniteTextTrack) {
        gsap.to(infiniteTextTrack, {xPercent: -50, ease: 'none', duration: 20, repeat: -1});
        const infiniteItems = document.querySelectorAll('.infinite-text-item');
        ScrollTrigger.create({
            start: 0, end: 'max',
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

    // EFFECT #2: Pin Story Stack
    const pinPanels = gsap.utils.toArray('[data-panel]');
    const pinOverlay = document.querySelector('.pin-overlay');
    let activePanelIndex = 0;

    if (pinPanels.length) {
        pinPanels[0].classList.add('is-active');
        ScrollTrigger.create({
            trigger: '.pin-section',
            start: 'top top',
            end: () => `+=${pinPanels.length * window.innerHeight * 0.8}`,
            pin: '.pin-wrapper',
            scrub: true,
            snap: pinPanels.length > 1 ? {
                snapTo: (value) => Math.round(value * (pinPanels.length - 1)) / (pinPanels.length - 1),
                duration: 0.6,
                ease: 'power2.out'
            } : false,
            onUpdate: (self) => {
                const index = Math.round(self.progress * (pinPanels.length - 1));
                if (index !== activePanelIndex) {
                    pinPanels[activePanelIndex].classList.remove('is-active');
                    pinPanels[index].classList.add('is-active');
                    gsap.fromTo(pinPanels[index], {y: 40, opacity: 0.35}, {y: 0, opacity: 1, duration: 0.9, ease: 'power3.out'});
                    activePanelIndex = index;
                }
                if (pinOverlay) {
                    gsap.to(pinOverlay, {opacity: 0.25 + self.progress * 0.6, duration: 0.4, overwrite: 'auto'});
                }
            }
        });
    }

    // EFFECT #4: Gradient Reactor
    const reactor = document.querySelector('.color-reactor');
    if (reactor) {
        gsap.to(reactor, {
            '--reactor-hue': 420, '--reactor-light': 68, ease: 'none',
            scrollTrigger: {trigger: reactor, start: 'top 80%', end: 'bottom top', scrub: true}
        });
    }

    const reactorParticles = document.querySelectorAll('.reactor-particle');
    reactorParticles.forEach((particle, index) => {
        gsap.to(particle, {scale: 1.3, opacity: 0.8, duration: 2.5, yoyo: true, repeat: -1, delay: index * 0.2, ease: 'sine.inOut'});
    });

    // EFFECT #5: Horizontal Scroll
    const horizontalSection = document.querySelector('#effect-5');
    const horizontalContent = document.querySelector('.horizontal-scroll-content');
    if (horizontalSection && horizontalContent) {
        const panels = gsap.utils.toArray('.h-scroll-panel');
        gsap.to(horizontalContent, {
            xPercent: -100 * (panels.length - 1) / panels.length,
            ease: 'none',
            scrollTrigger: {trigger: horizontalSection, start: 'top top', end: () => `+=${horizontalContent.offsetWidth}`, pin: true, scrub: 1, anticipatePin: 1}
        });
    }

    // EFFECT #6: Gradient Text Reveal
    const gradientRevealElements = document.querySelectorAll('[data-scroll-reveal]');
    gradientRevealElements.forEach((element) => {
        gsap.from(element, {
            backgroundPosition: '0% 0%', duration: 1.5, ease: 'power3.out',
            scrollTrigger: {trigger: element, start: 'top 80%'}
        });
    });

    // EFFECT #7: Circular Progress
    const circularProgress = document.querySelector('.circular-progress .progress-ring');
    const progressPercent = document.querySelector('.progress-percent');
    if (circularProgress && progressPercent) {
        const radius = 90;
        const circumference = 2 * Math.PI * radius;
        circularProgress.style.strokeDasharray = circumference;
        circularProgress.style.strokeDashoffset = circumference;

        ScrollTrigger.create({
            trigger: '#effect-7',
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

    // EFFECT #8: Animated Counters
    const counterBoxes = document.querySelectorAll('[data-scroll-counter]');
    counterBoxes.forEach((box) => {
        const valueElement = box.querySelector('.counter-value');
        const target = parseInt(valueElement.getAttribute('data-target'));

        gsap.to(valueElement, {
            textContent: target,
            duration: 2,
            ease: 'power2.out',
            snap: {textContent: 1},
            scrollTrigger: {trigger: box, start: 'top 80%', toggleActions: 'play none none none'}
        });
    });

    // EFFECT #9: Image Parallax
    const parallaxImage = document.querySelector('.parallax-image');
    if (parallaxImage) {
        gsap.to(parallaxImage, {
            y: -80, scale: 1.2, ease: 'none',
            scrollTrigger: {trigger: '.parallax-image-container', start: 'top bottom', end: 'bottom top', scrub: 1}
        });
    }

    // EFFECT #10: Staggered Cards
    const staggerContainer = document.querySelector('[data-scroll-stagger]');
    if (staggerContainer) {
        const staggerCards = staggerContainer.querySelectorAll('.stagger-card');
        gsap.from(staggerCards, {
            y: 80, opacity: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out',
            scrollTrigger: {trigger: staggerContainer, start: 'top 80%'}
        });
    }

    // EFFECT #11: Morphing Background
    const morphBgSection = document.querySelector('.morph-bg-section');
    if (morphBgSection) {
        gsap.to(morphBgSection, {
            '--morph-hue-1': 320, '--morph-hue-2': 280, ease: 'none',
            scrollTrigger: {trigger: morphBgSection, start: 'top bottom', end: 'bottom top', scrub: 1}
        });
    }

    // TEXT EFFECTS (Category B)
    // EFFECT #12: Char by Char
    const charAnim = new SplitType('.char-anim', {types: 'chars'});
    gsap.from(charAnim.chars, {
        scrollTrigger: {trigger: '.char-anim', start: 'top 80%'},
        y: 100, opacity: 0, duration: 0.8, stagger: 0.05, ease: 'power3.out'
    });

    // EFFECT #13: Word by Word
    const wordAnim = new SplitType('.word-anim', {types: 'words'});
    gsap.from(wordAnim.words, {
        scrollTrigger: {trigger: '.word-anim', start: 'top 80%'},
        y: 50, opacity: 0, duration: 0.6, stagger: 0.1, ease: 'power2.out'
    });

    // EFFECT #14: Line by Line
    const lineAnim = new SplitType('.line-anim', {types: 'lines'});
    gsap.from(lineAnim.lines, {
        scrollTrigger: {trigger: '.line-anim', start: 'top 80%'},
        x: -100, opacity: 0, duration: 0.8, stagger: 0.2, ease: 'power3.out'
    });

    // EFFECT #15: Rotate Chars
    const rotateChars = new SplitType('.rotate-chars', {types: 'chars'});
    gsap.from(rotateChars.chars, {
        scrollTrigger: {trigger: '.rotate-chars', start: 'top 80%'},
        rotation: 180, opacity: 0, duration: 0.8, stagger: 0.05, ease: 'back.out(1.7)'
    });

    // EFFECT #16: Wave
    const waveAnim = new SplitType('.wave-anim', {types: 'chars'});
    gsap.from(waveAnim.chars, {
        scrollTrigger: {trigger: '.wave-anim', start: 'top 80%'},
        y: (i) => -50 * Math.sin(i * 0.5), opacity: 0, duration: 0.8, stagger: 0.03, ease: 'elastic.out(1, 0.5)'
    });

    // EFFECT #17: Split from Center
    const splitCenter = new SplitType('.split-center', {types: 'chars'});
    const centerIndex = Math.floor(splitCenter.chars.length / 2);
    gsap.from(splitCenter.chars, {
        scrollTrigger: {trigger: '.split-center', start: 'top 80%'},
        x: (i) => (i < centerIndex ? -100 : 100), opacity: 0, duration: 1,
        stagger: {each: 0.05, from: 'center'}, ease: 'power3.out'
    });

    // EFFECT #18: Blur to Clear
    const blurChars = new SplitType('.blur-chars', {types: 'chars'});
    gsap.from(blurChars.chars, {
        scrollTrigger: {trigger: '.blur-chars', start: 'top 80%'},
        filter: 'blur(20px)', opacity: 0, duration: 0.8, stagger: 0.03, ease: 'power2.out'
    });

    // EFFECT #19: Scale Chars
    const scaleChars = new SplitType('.scale-chars', {types: 'chars'});
    gsap.from(scaleChars.chars, {
        scrollTrigger: {trigger: '.scale-chars', start: 'top 80%'},
        scale: 0, duration: 0.6, stagger: 0.05, ease: 'back.out(2)'
    });

    // EFFECT #20: Color Shift
    const colorShift = new SplitType('.color-shift', {types: 'chars'});
    const colors = ['#667eea', '#764ba2', '#f093fb', '#f5576c', '#4facfe', '#00f2fe'];
    gsap.from(colorShift.chars, {
        scrollTrigger: {trigger: '.color-shift', start: 'top 80%'},
        color: (i) => colors[i % colors.length], duration: 1, stagger: 0.05, ease: 'power2.inOut'
    });

    // EFFECT #21: 3D Perspective
    const perspectiveText = new SplitType('.perspective-text', {types: 'chars'});
    gsap.from(perspectiveText.chars, {
        scrollTrigger: {trigger: '.perspective-text', start: 'top 80%'},
        rotateY: 90, opacity: 0, duration: 0.8, stagger: 0.05, ease: 'power3.out', transformOrigin: 'center center'
    });

    ScrollTrigger.addEventListener('refresh', () => locoScroll.update());
    ScrollTrigger.refresh();
});
