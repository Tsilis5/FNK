// Effect 1: Typing Animation
const typingText = document.querySelector('.typing-text');
if (typingText) {
    const text = typingText.getAttribute('data-text');
    let index = 0;
    typingText.textContent = '';

    function type() {
        if (index < text.length) {
            typingText.textContent += text.charAt(index);
            index++;
            setTimeout(type, 50);
        }
    }

    setTimeout(type, 500);
}

// Effect 2: Letter by Letter Fade
const letterFadeElements = document.querySelectorAll('.letter-fade');
letterFadeElements.forEach(element => {
    const text = element.textContent;
    element.textContent = '';

    text.split('').forEach((char, index) => {
        const span = document.createElement('span');
        span.textContent = char;
        span.style.animationDelay = `${index * 0.1}s`;
        element.appendChild(span);
    });
});

// Effect 3: Wave Animation
const waveText = document.querySelector('.wave-text');
if (waveText) {
    const text = waveText.textContent;
    waveText.textContent = '';

    text.split('').forEach((char, index) => {
        const span = document.createElement('span');
        span.textContent = char === ' ' ? '\u00A0' : char;
        span.style.animationDelay = `${index * 0.1}s`;
        waveText.appendChild(span);
    });
}

// Effect 7: Split Reveal
const splitReveal = document.querySelector('.split-reveal');
if (splitReveal) {
    splitReveal.setAttribute('data-text', splitReveal.textContent);
}

// Effect 8: Bounce Letters
const bounceText = document.querySelector('.bounce-text');
if (bounceText) {
    const text = bounceText.textContent;
    bounceText.textContent = '';

    text.split('').forEach((char, index) => {
        const span = document.createElement('span');
        span.textContent = char === ' ' ? '\u00A0' : char;
        span.style.animationDelay = `${index * 0.05}s`;
        bounceText.appendChild(span);
    });
}

// Effect 11: Scramble/Decrypt
const scrambleText = document.querySelector('.scramble-text');
const scrambleBtn = document.querySelector('.scramble-btn');

function scramble(element) {
    const originalText = element.getAttribute('data-text');
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*';
    let iterations = 0;

    const interval = setInterval(() => {
        element.textContent = originalText
            .split('')
            .map((char, index) => {
                if (index < iterations) {
                    return originalText[index];
                }
                return chars[Math.floor(Math.random() * chars.length)];
            })
            .join('');

        if (iterations >= originalText.length) {
            clearInterval(interval);
        }

        iterations += 1/3;
    }, 30);
}

if (scrambleText && scrambleBtn) {
    scrambleBtn.addEventListener('click', () => {
        scramble(scrambleText);
    });

    // Auto-scramble on load
    setTimeout(() => scramble(scrambleText), 500);
}

// Effect 12: Flip Letters
const flipText = document.querySelector('.flip-text');
if (flipText) {
    const text = flipText.textContent;
    flipText.textContent = '';

    text.split('').forEach(char => {
        const span = document.createElement('span');
        span.textContent = char === ' ' ? '\u00A0' : char;
        flipText.appendChild(span);
    });
}

// Effect 14: Morphing Text
const morphWord = document.querySelector('.morph-word');
if (morphWord) {
    const words = ['Creative', 'Innovative', 'Professional', 'Modern', 'Dynamic'];
    let currentIndex = 0;

    setInterval(() => {
        morphWord.style.opacity = '0';
        morphWord.style.transform = 'translateY(-20px)';

        setTimeout(() => {
            currentIndex = (currentIndex + 1) % words.length;
            morphWord.textContent = words[currentIndex];
            morphWord.style.opacity = '1';
            morphWord.style.transform = 'translateY(0)';
        }, 300);
    }, 2500);

    morphWord.style.transition = 'all 0.3s ease';
}

// Intersection Observer for scroll-triggered effects
const observerOptions = {
    threshold: 0.5,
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

console.log('✨ Text effects loaded!');
