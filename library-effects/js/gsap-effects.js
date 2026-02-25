// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// GSAP Effect 1: Stagger Animation
gsap.from('.stagger-card', {
    scrollTrigger: {
        trigger: '.stagger-grid',
        start: 'top 80%',
        toggleActions: 'play none none none'
    },
    y: 100,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2,
    ease: 'power3.out'
});

// GSAP Effect 2: Pin & Scrub
ScrollTrigger.create({
    trigger: '.pin-container',
    start: 'top top',
    end: '+=1000',
    pin: '.pin-text',
    pinSpacing: false,
    scrub: true
});

gsap.to('.pin-visual', {
    scrollTrigger: {
        trigger: '.pin-section',
        start: 'top top',
        end: 'bottom top',
        scrub: 1
    },
    rotation: 360,
    scale: 1.5,
    ease: 'none'
});

// GSAP Effect 3: Timeline Animation
const tl = gsap.timeline({paused: true});
tl.to('.box-1', {opacity: 1, x: 100, duration: 0.5})
  .to('.box-2', {opacity: 1, y: 100, duration: 0.5}, '-=0.3')
  .to('.box-3', {opacity: 1, x: -100, duration: 0.5}, '-=0.3')
  .to('.box-4', {opacity: 1, rotation: 360, duration: 0.5}, '-=0.3');

document.querySelector('.play-timeline').addEventListener('click', () => {
    tl.restart();
});

// GSAP Effect 4: SVG Morph
const morphPath = document.querySelector('.morph-path');
const shapes = [
    'M150,50 L250,150 L150,250 L50,150 Z',
    'M150,50 C50,50 50,250 150,250 C250,250 250,50 150,50 Z',
    'M150,100 L200,100 L200,200 L100,200 L100,100 Z',
    'M150,50 L250,100 L200,200 L100,200 L50,100 Z'
];
let currentShape = 0;

document.querySelector('.morph-btn').addEventListener('click', () => {
    currentShape = (currentShape + 1) % shapes.length;
    gsap.to(morphPath, {
        attr: {d: shapes[currentShape]},
        duration: 1,
        ease: 'power2.inOut'
    });
});

// GSAP Effect 5: Parallax Layers
gsap.to('.layer-1', {
    scrollTrigger: {
        trigger: '.parallax-section',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1
    },
    y: -100,
    ease: 'none'
});

gsap.to('.layer-2', {
    scrollTrigger: {
        trigger: '.parallax-section',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1
    },
    y: -200,
    ease: 'none'
});

gsap.to('.layer-3', {
    scrollTrigger: {
        trigger: '.parallax-section',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1
    },
    y: -150,
    ease: 'none'
});

// GSAP Effect 6: Counter Animation
const counters = document.querySelectorAll('.counter-number');
const targets = [250, 500, 25];

counters.forEach((counter, index) => {
    gsap.from(counter, {
        scrollTrigger: {
            trigger: counter,
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        textContent: 0,
        duration: 2,
        snap: {textContent: 1},
        onUpdate: function() {
            counter.textContent = Math.floor(this.targets()[0].textContent) + '+';
        },
        callbackScope: this
    });

    gsap.to(counter, {
        scrollTrigger: {
            trigger: counter,
            start: 'top 80%'
        },
        textContent: targets[index],
        duration: 2,
        snap: {textContent: 1},
        onUpdate: function() {
            counter.textContent = Math.floor(counter.textContent) + '+';
        }
    });
});

// GSAP Effect 7: Text Scramble
const scrambleText = document.querySelector('.scramble-text');
const originalText = scrambleText.textContent;
const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*';

document.querySelector('.scramble-btn').addEventListener('click', () => {
    let iterations = 0;
    const maxIterations = originalText.length;

    const interval = setInterval(() => {
        scrambleText.textContent = originalText.split('').map((char, index) => {
            if (index < iterations) {
                return originalText[index];
            }
            return chars[Math.floor(Math.random() * chars.length)];
        }).join('');

        iterations += 1/3;

        if (iterations >= maxIterations) {
            clearInterval(interval);
            scrambleText.textContent = originalText;
        }
    }, 30);
});

// GSAP Effect 8: Path Drawing
gsap.to('.draw-path', {
    scrollTrigger: {
        trigger: '.path-container',
        start: 'top 80%',
        toggleActions: 'play none none none'
    },
    strokeDashoffset: 0,
    duration: 2,
    ease: 'power2.inOut'
});

console.log('✨ GSAP Effects Loaded!');
