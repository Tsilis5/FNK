document.addEventListener('DOMContentLoaded', () => {
    const hasGSAP = typeof gsap !== 'undefined';
    const hasSplitType = typeof SplitType !== 'undefined';
    const hasScrollTrigger = typeof ScrollTrigger !== 'undefined';
    const body = document.body;

    if (hasGSAP && hasScrollTrigger) {
        gsap.registerPlugin(ScrollTrigger);
    }

    const splitInstances = [];
    if (hasSplitType) {
        document.querySelectorAll('[data-split]').forEach((target) => {
            const split = new SplitType(target, { types: 'words, chars' });
            splitInstances.push(split);

            if (hasGSAP) {
                gsap.set(split.chars, { opacity: 0, yPercent: 120, rotateX: 55, transformOrigin: '50% 100%' });
                gsap.to(split.chars, {
                    opacity: 1,
                    yPercent: 0,
                    rotateX: 0,
                    ease: 'power4.out',
                    duration: 1.1,
                    stagger: { from: 'random', amount: 0.9 },
                    scrollTrigger: hasScrollTrigger
                        ? { trigger: target, start: 'top 80%' }
                        : undefined,
                });
            }
        });
    }

    if (hasGSAP && hasScrollTrigger) {
        const fadeElements = gsap.utils.toArray('[data-animate="fade"]');
        fadeElements.forEach((element) => {
            gsap.fromTo(
                element,
                { y: 32, opacity: 0, filter: 'blur(12px)' },
                {
                    y: 0,
                    opacity: 1,
                    filter: 'blur(0px)',
                    duration: 0.9,
                    ease: 'power3.out',
                    scrollTrigger: { trigger: element, start: 'top 85%' },
                },
            );
        });

        const staggerGroups = gsap.utils.toArray('[data-animate="stagger"]');
        staggerGroups.forEach((group) => {
            const children = Array.from(group.children);
            if (!children.length) return;

            gsap.from(children, {
                y: 18,
                opacity: 0,
                duration: 0.8,
                ease: 'power2.out',
                stagger: 0.08,
                scrollTrigger: { trigger: group, start: 'top 85%' },
            });
        });
    }

    // ------------------------------------------------------
    // Hero particle canvas
    // ------------------------------------------------------
    const heroCanvas = document.querySelector('.hero-particles');
    if (heroCanvas?.getContext) {
        const ctx = heroCanvas.getContext('2d');
        const DPR = window.devicePixelRatio || 1;
        const width = heroCanvas.width;
        const height = heroCanvas.height;
        heroCanvas.width = width * DPR;
        heroCanvas.height = height * DPR;
        heroCanvas.style.width = `${width}px`;
        heroCanvas.style.height = `${height}px`;
        ctx.scale(DPR, DPR);

        const particleCount = 42;
        const particles = new Array(particleCount).fill(0).map(() => ({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.6,
            vy: (Math.random() - 0.5) * 0.6,
            radius: 1 + Math.random() * 2,
            hue: 220 + Math.random() * 40,
        }));

        const drawParticles = () => {
            ctx.clearRect(0, 0, width, height);
            if (!body.classList.contains('reduce-motion')) {
                particles.forEach((particle) => {
                    particle.x += particle.vx;
                    particle.y += particle.vy;

                    if (particle.x < 0 || particle.x > width) particle.vx *= -1;
                    if (particle.y < 0 || particle.y > height) particle.vy *= -1;

                    ctx.beginPath();
                    ctx.fillStyle = `hsla(${particle.hue}, 70%, 70%, 0.6)`;
                    ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
                    ctx.fill();
                });
            }
            requestAnimationFrame(drawParticles);
        };

        drawParticles();
    }

    // ------------------------------------------------------
    // Magnetic buttons
    // ------------------------------------------------------
    document.querySelectorAll('[data-magnetic]').forEach((element) => {
        const strength = element.classList.contains('halo-btn') ? 0.45 : 0.35;
        const scale = element.classList.contains('halo-btn') ? 1.05 : 1.04;
        let xTo;
        let yTo;

        if (hasGSAP) {
            xTo = gsap.quickTo(element, 'x', { duration: 0.4, ease: 'power3' });
            yTo = gsap.quickTo(element, 'y', { duration: 0.4, ease: 'power3' });
        }

        element.addEventListener('pointermove', (event) => {
            const rect = element.getBoundingClientRect();
            const offsetX = event.clientX - rect.left - rect.width / 2;
            const offsetY = event.clientY - rect.top - rect.height / 2;
            const translateX = offsetX * strength;
            const translateY = offsetY * strength;

            if (hasGSAP) {
                xTo(translateX);
                yTo(translateY);
                gsap.to(element, { scale, duration: 0.3, overwrite: 'auto' });
            } else {
                element.style.transform = `translate(${translateX}px, ${translateY}px) scale(${scale})`;
            }
        });

        element.addEventListener('pointerleave', () => {
            if (hasGSAP) {
                xTo(0);
                yTo(0);
                gsap.to(element, { scale: 1, duration: 0.3, overwrite: 'auto' });
            } else {
                element.style.transform = 'translate(0, 0) scale(1)';
            }
        });
    });

    // ------------------------------------------------------
    // Ripple + pressable buttons
    // ------------------------------------------------------
    document.querySelectorAll('[data-ripple]').forEach((button) => {
        button.addEventListener('click', (event) => {
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            const rect = button.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            ripple.style.width = ripple.style.height = `${size}px`;
            ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
            ripple.style.top = `${event.clientY - rect.top - size / 2}px`;
            button.appendChild(ripple);
            setTimeout(() => ripple.remove(), 700);
        });
    });

    document.querySelectorAll('[data-pressable]').forEach((button) => {
        button.addEventListener('pointerdown', () => {
            if (hasGSAP) {
                gsap.to(button, { scale: 0.94, duration: 0.15, overwrite: 'auto' });
            } else {
                button.style.transform = 'scale(0.94)';
            }
        });
        button.addEventListener('pointerup', () => {
            if (hasGSAP) {
                gsap.to(button, { scale: 1, duration: 0.3, ease: 'power2.out', overwrite: 'auto' });
            } else {
                button.style.transform = 'scale(1)';
            }
        });
        button.addEventListener('pointerleave', () => {
            if (hasGSAP) {
                gsap.to(button, { scale: 1, duration: 0.3, overwrite: 'auto' });
            } else {
                button.style.transform = 'scale(1)';
            }
        });
    });

    // ------------------------------------------------------
    // Toggle switches
    // ------------------------------------------------------
    document.querySelectorAll('[data-toggle-switch]').forEach((toggle) => {
        toggle.addEventListener('click', () => {
            const isActive = toggle.classList.toggle('active');
            toggle.setAttribute('aria-pressed', String(isActive));
        });
    });

    // ------------------------------------------------------
    // AI suggestion chips
    // ------------------------------------------------------
    const aiResponses = {
        'Generate hero copy': [
            'Launch into a dimly lit corridor where kinetic typography breathes in sync with the soundtrack.',
            'Pair cinematic scroll with hero statements that pulse through gradient halos.',
            'Craft a mission statement that morphs letter weight as the user scrubs the hero timeline.',
        ],
        'Suggest motion curve': [
            'Use a custom cubic-bezier(0.25, 1, 0.5, 1) for buttery entrance of panels.',
            'Adopt a spring curve with 12/20 tension for micro-interaction flicks.',
            'Layer a 720ms ease-out with 120ms overlaps across your stagger for luxury pacing.',
        ],
        'Draft voice-over': [
            '“We choreograph human moments in a digital-first world—effortless, precise, unforgettable.”',
            '“This is where tactile motion meets storytelling. Every interaction, a crafted vignette.”',
            '“Slide into a universe of stitched transitions and data-rich feedback—built for award juries.”',
        ],
    };

    const aiOutput = document.querySelector('[data-ai-output]');
    document.querySelectorAll('[data-ai-chip]').forEach((chip) => {
        chip.addEventListener('click', () => {
            const label = chip.textContent.trim();
            document.querySelectorAll('[data-ai-chip]').forEach((c) => c.classList.remove('active'));
            chip.classList.add('active');
            const responses = aiResponses[label] || ['Polish this micro-copy to fit your tone.'];
            const response = responses[Math.floor(Math.random() * responses.length)];
            aiOutput.textContent = response;

            if (hasGSAP) {
                gsap.fromTo(aiOutput, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' });
            }
        });
    });

    // ------------------------------------------------------
    // Progress rings
    // ------------------------------------------------------
    const progressRings = document.querySelectorAll('[data-progress-ring]');
    progressRings.forEach((container, index) => {
        const svg = container.querySelector('svg');
        const progressCircle = svg?.querySelector('circle.progress');
        const valueElement = container.querySelector('.radial-value');

        if (!svg || !progressCircle || !valueElement) return;

        const ns = 'http://www.w3.org/2000/svg';
        const defs = document.createElementNS(ns, 'defs');
        const gradient = document.createElementNS(ns, 'linearGradient');
        const gradientId = `ringGradient-${index}`;
        gradient.setAttribute('id', gradientId);
        gradient.setAttribute('x1', '0%');
        gradient.setAttribute('x2', '100%');
        gradient.setAttribute('y1', '0%');
        gradient.setAttribute('y2', '100%');
        const stop1 = document.createElementNS(ns, 'stop');
        stop1.setAttribute('offset', '0%');
        stop1.setAttribute('stop-color', '#7877c6');
        const stop2 = document.createElementNS(ns, 'stop');
        stop2.setAttribute('offset', '100%');
        stop2.setAttribute('stop-color', '#4f46e5');
        gradient.appendChild(stop1);
        gradient.appendChild(stop2);
        defs.appendChild(gradient);
        svg.insertBefore(defs, svg.firstChild);
        progressCircle.setAttribute('stroke', `url(#${gradientId})`);

        const target = Number(container.getAttribute('data-progress-ring')) || 0;
        const circumference = 2 * Math.PI * 52; // radius in markup

        if (hasGSAP && hasScrollTrigger) {
            const counter = { value: 0 };
            valueElement.textContent = '0%';
            gsap.fromTo(
                progressCircle,
                { strokeDashoffset: circumference },
                {
                    strokeDashoffset: circumference - (target / 100) * circumference,
                    ease: 'power2.out',
                    duration: 1.4,
                    scrollTrigger: { trigger: container, start: 'top 80%', once: true },
                },
            );

            gsap.to(counter, {
                value: target,
                duration: 1.4,
                ease: 'power2.out',
                scrollTrigger: { trigger: container, start: 'top 80%', once: true },
                onUpdate: () => {
                    valueElement.textContent = `${Math.round(counter.value)}%`;
                },
            });
        } else {
            progressCircle.style.strokeDashoffset = String(circumference - (target / 100) * circumference);
            valueElement.textContent = `${target}%`;
        }
    });

    // ------------------------------------------------------
    // Depth stage parallax
    // ------------------------------------------------------
    const depthStage = document.querySelector('[data-depth-stage]');
    const depthCards = depthStage ? depthStage.querySelectorAll('[data-depth-card]') : [];

    if (depthStage && depthCards.length) {
        const resetDepthCards = () => {
            depthCards.forEach((card) => {
                if (hasGSAP) {
                    gsap.to(card, { x: 0, y: 0, rotateX: 0, rotateY: 0, duration: 0.6, ease: 'power3.out' });
                } else {
                    card.style.transform = 'translate3d(0,0,0)';
                }
            });
        };

        depthStage.addEventListener('pointermove', (event) => {
            const rect = depthStage.getBoundingClientRect();
            const xRatio = (event.clientX - rect.left) / rect.width - 0.5;
            const yRatio = (event.clientY - rect.top) / rect.height - 0.5;

            depthCards.forEach((card) => {
                const depth = Number(card.getAttribute('data-depth')) || 10;
                const translateX = xRatio * depth * 6;
                const translateY = yRatio * depth * 6;
                const rotateX = -yRatio * depth * 1.2;
                const rotateY = xRatio * depth * 1.2;

                if (hasGSAP) {
                    gsap.to(card, {
                        x: translateX,
                        y: translateY,
                        rotateX,
                        rotateY,
                        transformPerspective: 1000,
                        duration: 0.45,
                        ease: 'power3.out',
                        overwrite: 'auto',
                    });
                } else {
                    card.style.transform = `perspective(1000px) translate(${translateX}px, ${translateY}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
                }
            });
        });

        depthStage.addEventListener('pointerleave', resetDepthCards);
    }

    // ------------------------------------------------------
    // Cursor system
    // ------------------------------------------------------
    const cursorSystem = document.querySelector('.cursor-system');
    const cursorOuter = cursorSystem?.querySelector('.cursor-outer');
    const cursorInner = cursorSystem?.querySelector('.cursor-inner');
    let cursorEnabled = window.matchMedia('(pointer: fine)').matches;
    let cursorVariant = 'accent';
    let ticker;

    const activateCursor = (enabled) => {
        cursorEnabled = enabled;
        if (!cursorSystem) return;
        cursorSystem.classList.toggle('active', enabled);
        if (!enabled) {
            cursorOuter?.style.removeProperty('transform');
            cursorInner?.style.removeProperty('transform');
            if (ticker) {
                cancelAnimationFrame(ticker);
                ticker = null;
            }
        }
    };

    if (cursorSystem) {
        const position = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
        const target = { ...position };

        const render = () => {
            if (!cursorEnabled) return;
            position.x += (target.x - position.x) * 0.16;
            position.y += (target.y - position.y) * 0.16;

            const { sizeOuter, sizeInner } = getCursorSizes(cursorVariant);

            cursorOuter.style.transform = `translate(${position.x}px, ${position.y}px) translate(-50%, -50%) scale(${sizeOuter})`;
            cursorInner.style.transform = `translate(${target.x}px, ${target.y}px) translate(-50%, -50%) scale(${sizeInner})`;

            ticker = requestAnimationFrame(render);
        };

        document.addEventListener('pointermove', (event) => {
            if (!cursorEnabled) return;
            target.x = event.clientX;
            target.y = event.clientY;
            if (!ticker) render();
        });

        activateCursor(cursorEnabled);
    }

    function getCursorSizes(variant) {
        switch (variant) {
            case 'ghost':
                return { sizeOuter: 2.2, sizeInner: 0.4 };
            case 'text':
                return { sizeOuter: 1.2, sizeInner: 0.1 };
            case 'accent':
                return { sizeOuter: 1.6, sizeInner: 0.6 };
            default:
                return { sizeOuter: 1, sizeInner: 0.2 };
        }
    }

    document.querySelectorAll('[data-cursor]').forEach((element) => {
        const variant = element.getAttribute('data-cursor') || 'accent';
        element.addEventListener('pointerenter', () => {
            cursorVariant = variant;
        });
        element.addEventListener('pointerleave', () => {
            cursorVariant = 'accent';
        });
    });

    document.querySelectorAll('[data-cursor-variant]').forEach((chip) => {
        chip.addEventListener('click', () => {
            document.querySelectorAll('[data-cursor-variant]').forEach((item) => item.classList.remove('active'));
            chip.classList.add('active');
            const variant = chip.getAttribute('data-cursor-variant');
            if (variant === 'remove') {
                activateCursor(false);
                return;
            }
            cursorVariant = variant;
            activateCursor(true);
        });
    });

    const cursorToggle = document.querySelector('[data-toggle="cursor"]');
    if (cursorToggle) {
        cursorToggle.setAttribute('aria-pressed', String(cursorEnabled));
        cursorToggle.classList.toggle('active', cursorEnabled);
        cursorToggle.addEventListener('click', (event) => {
            const nextState = !cursorEnabled;
            activateCursor(nextState);
            cursorToggle.setAttribute('aria-pressed', String(nextState));
            event.currentTarget.classList.toggle('active', nextState);
        });
    }

    // ------------------------------------------------------
    // Utility toggles (motion, contrast, grain)
    // ------------------------------------------------------
    const utilityMap = {
        motion: 'reduce-motion',
        contrast: 'high-contrast',
        grain: 'show-grain',
    };

    document.querySelectorAll('[data-utility]').forEach((button) => {
        button.addEventListener('click', () => {
            const utility = button.getAttribute('data-utility');
            const className = utilityMap[utility];
            if (!className) return;

            const willActivate = !body.classList.contains(className);
            body.classList.toggle(className, willActivate);
            button.setAttribute('aria-pressed', String(willActivate));

            if (utility === 'motion' && !willActivate && !ticker && cursorEnabled) {
                // restart cursor loop
                cursorVariant = 'accent';
                activateCursor(true);
            }
        });
    });

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        body.classList.add('reduce-motion');
        const motionButton = document.querySelector('[data-utility="motion"]');
        motionButton?.setAttribute('aria-pressed', 'true');
    }

    // ------------------------------------------------------
    // Clean up
    // ------------------------------------------------------
    window.addEventListener('beforeunload', () => {
        splitInstances.forEach((instance) => instance.revert());
    });
});
