document.addEventListener('DOMContentLoaded', () => {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined' || typeof SplitType === 'undefined') {
        console.warn('Required animation libraries are missing for Type Foundry.');
        return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const splitInstances = [];

    const splitTargets = document.querySelectorAll('[data-split]');
    splitTargets.forEach((target) => {
        const split = new SplitType(target, { types: 'words, chars' });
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
                amount: 0.85,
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
            { y: 32, opacity: 0, filter: 'blur(10px)' },
            {
                y: 0,
                opacity: 1,
                filter: 'blur(0px)',
                duration: 0.9,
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
        if (!items.length) return;

        gsap.from(items, {
            y: 18,
            opacity: 0,
            duration: 0.8,
            ease: 'power2.out',
            stagger: 0.08,
            scrollTrigger: {
                trigger: group,
                start: 'top 85%',
            },
        });
    });

    const heroDemo = document.querySelector('[data-effect="hero-marquee"]');
    if (heroDemo) {
        const spans = heroDemo.querySelectorAll('span');
        gsap.set(spans, { opacity: 0.18 });

        const heroTween = gsap.to(spans, {
            opacity: 0.75,
            duration: 1.6,
            ease: 'sine.inOut',
            stagger: {
                each: 0.35,
                yoyo: true,
                repeat: 1,
            },
            repeat: -1,
            paused: true,
        });

        ScrollTrigger.create({
            trigger: heroDemo,
            start: 'top 85%',
            onEnter: () => heroTween.play(),
            onLeave: () => heroTween.pause(),
            onEnterBack: () => heroTween.play(),
            onLeaveBack: () => heroTween.pause(),
        });
    }

    gsap.utils.toArray('[data-effect="blur-focus"]').forEach((module) => {
        const lines = module.querySelectorAll('[data-blur-line]');
        lines.forEach((line, index) => {
            gsap.to(line, {
                '--blur': '0px',
                opacity: 1,
                duration: 0.9,
                ease: 'power3.out',
                delay: index * 0.12,
                scrollTrigger: {
                    trigger: module,
                    start: 'top 80%',
                    toggleActions: 'play none none reverse',
                },
            });
        });
    });

    const weightHeadline = document.querySelector('[data-weight-shift]');
    if (weightHeadline) {
        const weightState = { value: 200 };
        gsap.to(weightState, {
            value: 900,
            scrollTrigger: {
                trigger: weightHeadline,
                start: 'top 80%',
                end: 'bottom top',
                scrub: true,
            },
            onUpdate: () => {
                weightHeadline.style.setProperty('--wght', weightState.value.toFixed(1));
                weightHeadline.style.fontVariationSettings = `"wght" ${weightState.value.toFixed(1)}`;
            },
        });
    }

    const gradientRibbon = document.querySelector('[data-gradient-flow]');
    if (gradientRibbon) {
        const gradientTween = gsap.to(gradientRibbon, {
            backgroundPosition: '200% center',
            duration: 8,
            ease: 'none',
            repeat: -1,
            paused: true,
        });

        ScrollTrigger.create({
            trigger: gradientRibbon,
            start: 'top 85%',
            onEnter: () => gradientTween.play(),
            onLeave: () => gradientTween.pause(),
            onEnterBack: () => gradientTween.play(),
            onLeaveBack: () => gradientTween.pause(),
        });
    }

    const outlineText = document.querySelector('.outline-text');
    if (outlineText) {
        gsap.to(outlineText, {
            clipPath: 'inset(0 0% 0 0)',
            duration: 1,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: outlineText.closest('[data-effect="outline-to-fill"]') || outlineText,
                start: 'top 80%',
                toggleActions: 'play none none reverse',
            },
        });
    }

    const retroPanel = document.querySelector('[data-effect="retro-future"] .retro-panel');
    if (retroPanel) {
        gsap.from(retroPanel.querySelectorAll('span'), {
            x: -32,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out',
            stagger: 0.08,
            scrollTrigger: {
                trigger: retroPanel,
                start: 'top 85%',
            },
        });
    }

    const ticker = document.querySelector('[data-ticker] .ticker-track');
    if (ticker) {
        gsap.to(ticker, {
            xPercent: -50,
            duration: 18,
            ease: 'none',
            repeat: -1,
        });
    }

    const scrambleHeadline = document.querySelector('[data-scramble]');
    if (scrambleHeadline) {
        const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        const original = scrambleHeadline.textContent;
        let frame;

        const scramble = () => {
            let iteration = 0;
            cancelAnimationFrame(frame);

            const animate = () => {
                const result = original
                    .split('')
                    .map((char, index) => {
                        if (char === ' ') return ' ';
                        if (index < iteration) return original[index];
                        return letters[Math.floor(Math.random() * letters.length)];
                    })
                    .join('');

                scrambleHeadline.textContent = result;

                iteration += 0.6;
                if (iteration >= original.length) {
                    scrambleHeadline.textContent = original;
                    return;
                }

                frame = requestAnimationFrame(animate);
            };

            animate();
        };

        scrambleHeadline.addEventListener('mouseenter', scramble);
        scrambleHeadline.addEventListener('focus', scramble);
        scrambleHeadline.addEventListener('mouseleave', () => {
            cancelAnimationFrame(frame);
            scrambleHeadline.textContent = original;
        });
        scrambleHeadline.addEventListener('blur', () => {
            cancelAnimationFrame(frame);
            scrambleHeadline.textContent = original;
        });
    }

    const verticalStack = document.querySelector('[data-vertical]');
    if (verticalStack) {
        const spans = verticalStack.querySelectorAll('span');
        gsap.from(spans, {
            y: 60,
            opacity: 0,
            duration: 0.9,
            ease: 'power3.out',
            stagger: 0.12,
            scrollTrigger: {
                trigger: verticalStack,
                start: 'top 85%',
            },
        });
    }

    const highlight = document.querySelector('[data-highlight]');
    if (highlight) {
        const highlightTimeline = gsap.timeline({
            paused: true,
            repeat: -1,
            repeatDelay: 1.2,
        });

        highlightTimeline
            .to(highlight, {
                '--highlight': '220%',
                duration: 1.6,
                ease: 'power2.inOut',
            })
            .set(highlight, { '--highlight': '-120%' });

        ScrollTrigger.create({
            trigger: highlight,
            start: 'top 85%',
            onEnter: () => highlightTimeline.play(),
            onLeave: () => highlightTimeline.pause(),
            onEnterBack: () => highlightTimeline.play(),
            onLeaveBack: () => highlightTimeline.pause(),
        });
    }

    ScrollTrigger.refresh();

    window.addEventListener('beforeunload', () => {
        splitInstances.forEach((instance) => instance.revert());
    });
});
