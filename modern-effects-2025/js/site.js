document.addEventListener('DOMContentLoaded', () => {
    const splitTargets = document.querySelectorAll('[data-split]');
    const splitInstances = [];

    splitTargets.forEach((target) => {
        const split = new SplitType(target, { types: 'words,chars' });
        splitInstances.push(split);

        gsap.set(split.chars, {
            opacity: 0,
            yPercent: 120,
            rotateX: 65,
            transformOrigin: '50% 100%',
        });

        gsap.to(split.chars, {
            opacity: 1,
            yPercent: 0,
            rotateX: 0,
            ease: 'power4.out',
            duration: 1.2,
            stagger: {
                amount: 0.9,
                from: 'random',
            },
            scrollTrigger: {
                trigger: target,
                start: 'top 80%',
            },
        });
    });

    gsap.utils.toArray('[data-animate="fade-up"]').forEach((element, index) => {
        gsap.fromTo(
            element,
            {
                y: 32,
                opacity: 0,
                filter: 'blur(8px)',
            },
            {
                y: 0,
                opacity: 1,
                filter: 'blur(0px)',
                ease: 'power3.out',
                duration: 0.9,
                delay: index * 0.08,
                scrollTrigger: {
                    trigger: element,
                    start: 'top 85%',
                },
            },
        );
    });

    gsap.utils.toArray('[data-animate="card"]').forEach((card) => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
            },
        });

        tl.fromTo(
            card,
            {
                y: 28,
                opacity: 0,
                scale: 0.98,
            },
            {
                y: 0,
                opacity: 1,
                scale: 1,
                duration: 0.9,
                ease: 'power3.out',
            },
        ).fromTo(
            card.querySelectorAll('li'),
            {
                opacity: 0,
                x: -12,
            },
            {
                opacity: 1,
                x: 0,
                ease: 'power3.out',
                duration: 0.6,
                stagger: 0.08,
            },
            '-=0.45',
        );
    });

    gsap.to('.grain-overlay', {
        opacity: 0.75,
        duration: 2,
        ease: 'sine.out',
    });

    window.addEventListener('beforeunload', () => {
        splitInstances.forEach((instance) => instance.revert());
    });
});

