// ====================================
// NAVIGATION
// ====================================
const navbar = document.getElementById('navbar');
const navMenu = document.getElementById('navMenu');
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelectorAll('.nav-menu a');

// Sticky navbar on scroll
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });
}

// Close mobile menu when clicking a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// Active menu on scroll
const sections = document.querySelectorAll('section[id]');

function activeMenu() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const menuLink = document.querySelector(`.nav-menu a[href="#${sectionId}"]`);

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            menuLink?.classList.add('active');
        } else {
            menuLink?.classList.remove('active');
        }
    });
}

window.addEventListener('scroll', activeMenu);

// ====================================
// COUNTER ANIMATION
// ====================================
function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;

    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.floor(current);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target.toLocaleString();
        }
    };

    updateCounter();
}

// Intersection Observer for counters
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counter = entry.target;
            if (parseInt(counter.textContent) === 0) {
                animateCounter(counter);
            }
            counterObserver.unobserve(counter);
        }
    });
}, {
    threshold: 0.5
});

// Observe all counters
document.addEventListener('DOMContentLoaded', () => {
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => counterObserver.observe(counter));
});

// ====================================
// SCROLL TO TOP BUTTON
// ====================================
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ====================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ====================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ====================================
// CONTACT FORM HANDLER
// ====================================
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const data = Object.fromEntries(formData);
        
        // Show notification (you can replace this with actual form submission)
        showNotification('Pesan Anda berhasil dikirim! Kami akan segera menghubungi Anda.', 'success');
        
        // Reset form
        this.reset();
    });
}

// ====================================
// NEWSLETTER FORM
// ====================================
const newsletterForms = document.querySelectorAll('.newsletter-form');

newsletterForms.forEach(form => {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = this.querySelector('input[type="email"]').value;
        
        showNotification(`Terima kasih! Anda telah berlangganan newsletter dengan email: ${email}`, 'success');
        
        this.reset();
    });
});

// ====================================
// NOTIFICATION SYSTEM
// ====================================
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    const icon = type === 'success' ? 'check-circle-fill' : 
                 type === 'error' ? 'x-circle-fill' : 
                 'info-circle-fill';
    
    notification.innerHTML = `
        <div class="notification-content">
            <i class="bi bi-${icon}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close">
            <i class="bi bi-x"></i>
        </button>
    `;

    document.body.appendChild(notification);

    // Add styles if not already added
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            .notification {
                position: fixed;
                top: 2rem;
                right: 2rem;
                background: white;
                padding: 1rem 1.5rem;
                border-radius: 12px;
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
                display: flex;
                align-items: center;
                gap: 1rem;
                z-index: 9999;
                animation: slideInRight 0.3s ease;
                max-width: 400px;
            }

            .notification-content {
                display: flex;
                align-items: center;
                gap: 0.8rem;
                flex: 1;
            }

            .notification-content i {
                font-size: 1.5rem;
            }

            .notification-success {
                border-left: 4px solid #10b981;
            }

            .notification-success .notification-content i {
                color: #10b981;
            }

            .notification-error {
                border-left: 4px solid #ef4444;
            }

            .notification-error .notification-content i {
                color: #ef4444;
            }

            .notification-info {
                border-left: 4px solid #3b82f6;
            }

            .notification-info .notification-content i {
                color: #3b82f6;
            }

            .notification-close {
                border: none;
                background: none;
                font-size: 1.2rem;
                cursor: pointer;
                color: #64748b;
                transition: color 0.3s;
                padding: 0;
                width: 24px;
                height: 24px;
                display: flex;
                align-items: center;
                justify-content: center;
            }

            .notification-close:hover {
                color: #0f172a;
            }

            @keyframes slideInRight {
                from {
                    transform: translateX(400px);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }

            @keyframes slideOutRight {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(400px);
                    opacity: 0;
                }
            }

            @media (max-width: 768px) {
                .notification {
                    top: 1rem;
                    right: 1rem;
                    left: 1rem;
                    max-width: none;
                }
            }
        `;
        document.head.appendChild(style);
    }

    // Close button handler
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    });

    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// ====================================
// SCROLL ANIMATIONS
// ====================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
            fadeObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

// Add fade-in animation styles
const fadeInStyle = document.createElement('style');
fadeInStyle.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    .fade-in-element {
        opacity: 0;
    }
`;
document.head.appendChild(fadeInStyle);

// Apply fade-in to elements
document.addEventListener('DOMContentLoaded', () => {
    const fadeElements = document.querySelectorAll('.feature-card, .room-card, .contact-card, .about-feature-item');
    fadeElements.forEach((element, index) => {
        element.classList.add('fade-in-element');
        element.style.animationDelay = `${index * 0.1}s`;
        fadeObserver.observe(element);
    });
});

// ====================================
// BOOKING BUTTON HANDLER
// ====================================
document.addEventListener('DOMContentLoaded', () => {
    const bookButtons = document.querySelectorAll('.btn-book:not(.disabled)');
    
    bookButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            // If it's a link to booking page, let it proceed
            if (this.getAttribute('href') && this.getAttribute('href').includes('booking')) {
                return;
            }
            
            e.preventDefault();
            const roomCard = this.closest('.room-card');
            const roomName = roomCard.querySelector('h3').textContent;
            
            showNotification(`Membuka form booking untuk ${roomName}...`, 'info');
            
            // Redirect to booking page after short delay
            setTimeout(() => {
                const href = this.getAttribute('href');
                if (href && href !== '#') {
                    window.location.href = href;
                }
            }, 1000);
        });
    });
});

// ====================================
// LOADING STATE
// ====================================
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// ====================================
// PREVENT FORM RESUBMISSION
// ====================================
if (window.history.replaceState) {
    window.history.replaceState(null, null, window.location.href);
}

// ====================================
// CONSOLE MESSAGE
// ====================================
console.log('%c🚀 Room Booking System', 'font-size: 20px; font-weight: bold; color: #6366f1;');
console.log('%cWelcome to our platform!', 'font-size: 14px; color: #64748b;');

// ====================================
// RIPPLE EFFECT FOR BUTTONS
// ====================================
function createRipple(event) {
    const button = event.currentTarget;
    const circle = document.createElement('span');
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;

    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${event.clientX - button.offsetLeft - radius}px`;
    circle.style.top = `${event.clientY - button.offsetTop - radius}px`;
    circle.classList.add('ripple');

    const ripple = button.getElementsByClassName('ripple')[0];
    if (ripple) {
        ripple.remove();
    }

    button.appendChild(circle);
}

// Add ripple effect styles
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    .btn-primary, .btn-secondary, .btn-submit, .btn-book {
        position: relative;
        overflow: hidden;
    }

    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }

    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// Apply ripple to all buttons
const buttons = document.querySelectorAll('.btn-primary, .btn-secondary, .btn-submit, .btn-book:not(.disabled)');
buttons.forEach(button => {
    button.addEventListener('click', createRipple);
});

// ====================================
// LAZY LOADING IMAGES (if you add real images later)
// ====================================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });

    const lazyImages = document.querySelectorAll('img.lazy');
    lazyImages.forEach(img => imageObserver.observe(img));
}
