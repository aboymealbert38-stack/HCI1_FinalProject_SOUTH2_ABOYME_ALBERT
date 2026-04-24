// =========================================
// 1. SCROLL ANIMATION OBSERVER
// =========================================
const hiddenElements = document.querySelectorAll('.hidden');

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        } else {
            // Optional: entry.target.classList.remove('show');
        }
    });
}, {
    threshold: 0.1 // Triggers earlier for smoother feel
});

hiddenElements.forEach((el) => observer.observe(el));


// =========================================
// 2. NAVBAR SCROLL EFFECT & ACTIVE LINKS
// =========================================
const sections = document.querySelectorAll('.section');
const navLinks = document.querySelectorAll('.nav-links a');
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        if (window.pageYOffset >= sectionTop - 150) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach((link) => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });

    // Hide/Show navbar on scroll up/down
    if (window.pageYOffset > 50) {
        navbar.classList.remove('hidden');
    } else {
        navbar.classList.add('hidden');
    }
});


// =========================================
// 3. TYPEWRITER EFFECT (With blinking cursor styling)
// =========================================
const textElement = document.querySelector('.type-text');
const text = "Hello, I'm";
let index = 0;

function type() {
    if (index < text.length) {
        textElement.innerHTML += text.charAt(index);
        index++;
        // Varied typing speed for natural effect
        const speed = 120; 
        setTimeout(type, speed); 
    }
}

// Start typewriter with a short delay after onload
window.onload = () => {
    setTimeout(type, 700);
};

// =========================================
// 4. MOUSE TRACKING GLOW EFFECT (For Info Cards)
// =========================================
const infoCards = document.querySelectorAll('.info-card');

infoCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    });
});