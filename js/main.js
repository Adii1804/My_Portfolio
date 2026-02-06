import { renderProjects } from './components/projects.js';

document.addEventListener('DOMContentLoaded', () => {
    // Check if we're on the projects page
    const projectsContainer = document.getElementById('projects-container');
    if (projectsContainer) {
        renderProjects();
    }

    // Make all sections visible immediately on page load
    document.querySelectorAll('.section').forEach(section => {
        section.classList.add('visible');
    });

    // Form handling for contact page
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
    }

    // Initialize advanced effects
    // initCursorTrail(); // Removed - user doesn't want cursor trail
    initScrollProgress();
    initParallax();
    initNavbarScroll();
    // initPageTransitions(); // Removed - user doesn't want glitchy transition
    initMagneticButtons();
});

function handleFormSubmit(e) {
    e.preventDefault();

    // Get form data
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        message: document.getElementById('message').value
    };

    // Here you would normally send to a backend
    console.log('Form submitted:', formData);

    // Show success message
    alert('Thank you for your message! I will get back to you soon.');

    // Reset form
    e.target.reset();
}

// Cursor Trail Effect
function initCursorTrail() {
    let trails = [];
    const maxTrails = 20;

    document.addEventListener('mousemove', (e) => {
        if (trails.length >= maxTrails) {
            const oldTrail = trails.shift();
            oldTrail.remove();
        }

        const trail = document.createElement('div');
        trail.className = 'cursor-trail';
        trail.style.left = e.clientX + 'px';
        trail.style.top = e.clientY + 'px';
        document.body.appendChild(trail);
        trails.push(trail);

        setTimeout(() => {
            trail.remove();
            trails = trails.filter(t => t !== trail);
        }, 1000);
    });
}

// Scroll Progress Bar
function initScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.scrollY / windowHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });
}

// Parallax Effect for Background Orbs
function initParallax() {
    const orbs = document.querySelectorAll('.bg-orb');

    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;

        orbs.forEach((orb, index) => {
            const speed = 0.5 + (index * 0.2);
            const yPos = -(scrolled * speed);
            orb.style.transform = `translateY(${yPos}px)`;
        });
    });
}

// Navbar Scroll Effect
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// Page Transition Effect
function initPageTransitions() {
    // Create transition overlay
    const overlay = document.createElement('div');
    overlay.className = 'page-transition';
    overlay.innerHTML = '<div class="page-transition-content">Loading...</div>';
    document.body.appendChild(overlay);

    // Handle all internal links
    document.querySelectorAll('a[href$=".html"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');

            // Don't intercept external links or #
            if (href.startsWith('http') || href === '#') return;

            e.preventDefault();
            overlay.classList.add('active');

            setTimeout(() => {
                window.location.href = href;
            }, 500);
        });
    });

    // Remove overlay on page load
    setTimeout(() => {
        overlay.classList.remove('active');
    }, 100);
}

// Magnetic Button Effect
function initMagneticButtons() {
    const buttons = document.querySelectorAll('.btn');

    buttons.forEach(button => {
        button.addEventListener('mousemove', (e) => {
            const rect = button.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            button.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
        });

        button.addEventListener('mouseleave', () => {
            button.style.transform = '';
        });
    });
}

// Intersection Observer for Staggered Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for scroll animations
document.querySelectorAll('.stat-card, .skill-category, .featured-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    observer.observe(el);
});
