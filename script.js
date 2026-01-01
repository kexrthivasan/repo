// DOM Elements
const navbar = document.querySelector('.navbar');
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const contactForm = document.getElementById('contactForm');
const fadeIns = document.querySelectorAll('.fade-in');
const reveals = document.querySelectorAll('.reveal');
const counters = document.querySelectorAll('.counter');

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.boxShadow = 'var(--shadow-md)';
        navbar.style.padding = '0.75rem 0';
    } else {
        navbar.style.boxShadow = 'var(--shadow-sm)';
        navbar.style.padding = '1rem 0';
    }
});

// Mobile Menu Toggle
hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('mobile-active');
    // Optional: Animate hamburger icon
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('mobile-active');
    });
});

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            
            // If the entry is the about section, trigger counters (simplified logic)
            if (entry.target.querySelector('.counter')) {
                startCounters();
            }
            
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

fadeIns.forEach(el => observer.observe(el));
reveals.forEach(el => observer.observe(el));

// Initialize Hero Animations immediately if in view (redundant fallback)
window.addEventListener('load', () => {
    fadeIns.forEach(el => {
        const rect = el.getBoundingClientRect();
        if(rect.top < window.innerHeight) {
            el.classList.add('active');
        }
    });
});

// Animated Counters
let countersStarted = false;
function startCounters() {
    if (countersStarted) return;
    countersStarted = true;

    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        const speed = 200; // The lower the slower
        
        const updateCount = () => {
            const count = +counter.innerText;
            const inc = target / speed;
            
            if (count < target) {
                counter.innerText = Math.ceil(count + inc);
                setTimeout(updateCount, 20); // ms
            } else {
                counter.innerText = target;
            }
        };
        
        updateCount();
    });
}

// Form Validation & Submission Mock
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Basic validation
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');
    
    if (name.value.trim() === '' || email.value.trim() === '' || message.value.trim() === '') {
        alert('Please fill in all fields.');
        return;
    }
    
    // Simulate submission
    const btn = contactForm.querySelector('button');
    const originalText = btn.innerText;
    
    btn.innerText = 'Sending...';
    btn.disabled = true;
    
    setTimeout(() => {
        btn.innerText = 'Message Sent!';
        btn.style.backgroundColor = 'var(--accent-color)';
        btn.style.borderColor = 'var(--accent-color)';
        
        contactForm.reset();
        
        setTimeout(() => {
            btn.innerText = originalText;
            btn.disabled = false;
            btn.style.backgroundColor = 'var(--primary-color)';
            btn.style.borderColor = 'var(--primary-color)';
        }, 3000);
    }, 1500);
});

// Smooth Scroll for Anchor Links (Backup for Safari/Older browsers)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});
