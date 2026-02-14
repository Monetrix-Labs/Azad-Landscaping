// Navbar Scroll Effect
const navbar = document.getElementById('navbar');
const navLinks = document.querySelector('.nav-links');

// Create Mobile Toggle Button
const mobileToggle = document.createElement('div');
mobileToggle.className = 'mobile-toggle';
mobileToggle.innerHTML = '<i class="fas fa-bars"></i>';
mobileToggle.style.cssText = `
    display: none;
    color: white;
    font-size: 1.5rem;
    cursor: pointer;
`;
document.querySelector('nav .container').appendChild(mobileToggle);

// Show/Hide toggle based on screen size
window.addEventListener('resize', () => {
    if (window.innerWidth <= 600) {
        mobileToggle.style.display = 'block';
    } else {
        mobileToggle.style.display = 'none';
        navLinks.style.display = 'flex';
    }
});

// Initial check
if (window.innerWidth <= 600) mobileToggle.style.display = 'block';

mobileToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const icon = mobileToggle.querySelector('i');
    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-times');
});

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth Scroll for Nav Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 70,
                behavior: 'smooth'
            });
        }
    });
});

// Form Submission
const contactForm = document.getElementById('quote-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Basic animation for feedback
        const btn = contactForm.querySelector('button');
        const originalText = btn.innerText;
        btn.innerText = 'Sending...';
        btn.disabled = true;

        setTimeout(() => {
            alert('Thank you for reaching out! Our landscape experts will contact you shortly.');
            btn.innerText = originalText;
            btn.disabled = false;
            contactForm.reset();
        }, 1500);
    });
}

// Scroll Entrance Animations (Simple version)
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.service-card, .about-content').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease-out';
    observer.observe(el);
});
