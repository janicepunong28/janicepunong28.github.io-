/* --- HAMBURGER MENU TOGGLE --- */
const hamburger = document.querySelector('.hamburger');
const navLinksMenu = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinksMenu.classList.toggle('open');
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinksMenu.classList.remove('open');
    });
});


/* --- NAVIGATION ACTIVE LINK HIGHLIGHT --- */
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('nav .nav-links a');

window.addEventListener('scroll', () => {
    let currentSection = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= (sectionTop - 150)) {
            currentSection = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(currentSection)) {
            link.classList.add('active');
        }
    });
});


/* --- DYNAMIC TYPING EFFECT PARA SA HERO SUBHEADLINE --- */
const typingText = document.querySelector('.highlight-text');
const phrases = ["I'M A DEVELOPER|", "I'M A DESIGNER|", "I BUILD WEBSITES|"];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeAnimation() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
        typingText.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingText.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentPhrase.length) {
        typeSpeed = 1500;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typeSpeed = 500;
    }

    setTimeout(typeAnimation, typeSpeed);
}

document.addEventListener("DOMContentLoaded", () => {
    if (typingText) typeAnimation();
});


/* --- ADVANCED INTERSECTION OBSERVER FOR SCROLL EFFECTS --- */
const observerOptions = {
    root: null,
    rootMargin: "0px 0px -60px 0px",
    threshold: 0.12
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('section, .project-card, .certificate-card, .modern-profile-card, .grid-item-info, .modern-social-box').forEach(element => {
    element.classList.add('fade-in-hidden');
    observer.observe(element);
});

document.querySelectorAll('.projects-grid, .certificates-grid, .modern-details-grid').forEach(grid => {
    const children = grid.children;
    Array.from(children).forEach((child, index) => {
        if (index < 4) {
            child.classList.add(`stagger-${index + 1}`);
        }
    });
});


/* --- CONSOLE LOG DIAGNOSTICS --- */
console.log("%c👋 Hello World! Welcome to my portfolio!", "color: #00adb5; font-size: 20px; font-weight: bold;");
console.log("This site was coded by Janice Punong - Aspiring Web Developer.");

