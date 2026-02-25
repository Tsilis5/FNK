gsap.registerPlugin(ScrollTrigger);

// Effect 1: Char by Char
const charAnim = new SplitType('.char-anim', {types: 'chars'});
gsap.from(charAnim.chars, {
    scrollTrigger: {trigger: '.char-anim', start: 'top 80%'},
    y: 100,
    opacity: 0,
    duration: 0.8,
    stagger: 0.05,
    ease: 'power3.out'
});

// Effect 2: Word by Word
const wordAnim = new SplitType('.word-anim', {types: 'words'});
gsap.from(wordAnim.words, {
    scrollTrigger: {trigger: '.word-anim', start: 'top 80%'},
    y: 50,
    opacity: 0,
    duration: 0.6,
    stagger: 0.1,
    ease: 'power2.out'
});

// Effect 3: Line by Line
const lineAnim = new SplitType('.line-anim', {types: 'lines'});
gsap.from(lineAnim.lines, {
    scrollTrigger: {trigger: '.line-anim', start: 'top 80%'},
    x: -100,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2,
    ease: 'power3.out'
});

// Effect 4: Rotate Chars
const rotateChars = new SplitType('.rotate-chars', {types: 'chars'});
gsap.from(rotateChars.chars, {
    scrollTrigger: {trigger: '.rotate-chars', start: 'top 80%'},
    rotation: 180,
    opacity: 0,
    duration: 0.8,
    stagger: 0.05,
    ease: 'back.out(1.7)'
});

// Effect 5: Wave
const waveAnim = new SplitType('.wave-anim', {types: 'chars'});
gsap.from(waveAnim.chars, {
    scrollTrigger: {trigger: '.wave-anim', start: 'top 80%'},
    y: (i) => -50 * Math.sin(i * 0.5),
    opacity: 0,
    duration: 0.8,
    stagger: 0.03,
    ease: 'elastic.out(1, 0.5)'
});

// Effect 6: Split from Center
const splitCenter = new SplitType('.split-center', {types: 'chars'});
const centerIndex = Math.floor(splitCenter.chars.length / 2);
gsap.from(splitCenter.chars, {
    scrollTrigger: {trigger: '.split-center', start: 'top 80%'},
    x: (i) => (i < centerIndex ? -100 : 100),
    opacity: 0,
    duration: 1,
    stagger: {
        each: 0.05,
        from: 'center'
    },
    ease: 'power3.out'
});

// Effect 7: Blur to Clear
const blurChars = new SplitType('.blur-chars', {types: 'chars'});
gsap.from(blurChars.chars, {
    scrollTrigger: {trigger: '.blur-chars', start: 'top 80%'},
    filter: 'blur(20px)',
    opacity: 0,
    duration: 0.8,
    stagger: 0.03,
    ease: 'power2.out'
});

// Effect 8: Scale Chars
const scaleChars = new SplitType('.scale-chars', {types: 'chars'});
gsap.from(scaleChars.chars, {
    scrollTrigger: {trigger: '.scale-chars', start: 'top 80%'},
    scale: 0,
    duration: 0.6,
    stagger: 0.05,
    ease: 'back.out(2)'
});

// Effect 9: Color Shift
const colorShift = new SplitType('.color-shift', {types: 'chars'});
const colors = ['#667eea', '#764ba2', '#f093fb', '#f5576c', '#4facfe', '#00f2fe'];
gsap.from(colorShift.chars, {
    scrollTrigger: {trigger: '.color-shift', start: 'top 80%'},
    color: (i) => colors[i % colors.length],
    duration: 1,
    stagger: 0.05,
    ease: 'power2.inOut'
});

// Effect 10: 3D Perspective
const perspectiveText = new SplitType('.perspective-text', {types: 'chars'});
gsap.from(perspectiveText.chars, {
    scrollTrigger: {trigger: '.perspective-text', start: 'top 80%'},
    rotateY: 90,
    opacity: 0,
    duration: 0.8,
    stagger: 0.05,
    ease: 'power3.out',
    transformOrigin: 'center center'
});

console.log('✨ SplitType Effects Loaded!');
