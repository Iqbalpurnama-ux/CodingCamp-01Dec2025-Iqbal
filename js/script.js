// Mobile Menu Toggle
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Smooth Scrolling for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 70,
                behavior: 'smooth'
            });

            // Close mobile menu if open
            navLinks.classList.remove('active');
        }
    });
});

// Animation on Scroll
function animateOnScroll() {
    const elements = document.querySelectorAll(
        '.about-image, .about-text, .skills-text, .project-card, .contact-info, .contact-form'
    );

    elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight * 0.8;

        if (elementPosition < screenPosition) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
}

// Initialize elements with hidden state
document.addEventListener('DOMContentLoaded', () => {
    const elements = document.querySelectorAll(
        '.about-image, .about-text, .skills-text, .project-card, .contact-info, .contact-form'
    );

    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });

    setTimeout(animateOnScroll, 100);
});

window.addEventListener('scroll', animateOnScroll);

// Initial welcome message prompt
welcomeMessage();

// Function to display welcome message
function welcomeMessage() {
    let userResponse = prompt("Welcome to Our Website! Input your name:");

    if (userResponse === null || userResponse.trim() === "") {
        userResponse = "Guest";
    }

    if (userResponse.toLowerCase() === "saya") {
        userResponse = "Moch. Iqbal Purnama";
    }

    const welcomeElement = document.getElementById("welcome-speech");
    if (welcomeElement) {
        welcomeElement.innerHTML =
            "Hello, <span>" + userResponse + "</span>! Welcome to My Website";
    }
}


// Form validation function (still empty)
function validateForm() { }

