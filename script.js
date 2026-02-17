// ====== LANGUAGE SYSTEM ======
let currentLanguage = localStorage.getItem('language') || 'en';

const translations = {
    en: {
        'Home': 'Home',
        'Our Story': 'Our Story',
        'Services': 'Services',
        'Gallery': 'Gallery',
        'Contact': 'Contact',
        'Build Your Vision': 'Build Your Vision',
        'Professional Construction & Renovation Services': 'Professional Construction & Renovation Services',
        'Get a Quote': 'Get a Quote',
        'Our Story': 'Our Story',
        'Projects Completed': 'Projects Completed',
        'Years Experience': 'Years Experience',
        'Client Satisfaction': 'Client Satisfaction',
        'Our Services': 'Our Services',
        'Construction': 'Construction',
        'Renovations': 'Renovations',
        'Design': 'Design',
        'Maintenance': 'Maintenance',
        'Our Work Gallery': 'Our Work Gallery',
        'All': 'All',
        'Residential': 'Residential',
        'Commercial': 'Commercial',
        'Renovation': 'Renovation',
        'Get In Touch': 'Get In Touch',
        'Phone': 'Phone',
        'Email': 'Email',
        'Location': 'Location',
        'Send Message': 'Send Message'
    },
    es: {
        'Home': 'Inicio',
        'Our Story': 'Nuestra Historia',
        'Services': 'Servicios',
        'Gallery': 'Galería',
        'Contact': 'Contacto',
        'Build Your Vision': 'Construye Tu Visión',
        'Professional Construction & Renovation Services': 'Servicios Profesionales de Construcción y Renovación',
        'Get a Quote': 'Solicita Presupuesto',
        'Our Story': 'Nuestra Historia',
        'Projects Completed': 'Proyectos Completados',
        'Years Experience': 'Años de Experiencia',
        'Client Satisfaction': 'Satisfacción del Cliente',
        'Our Services': 'Nuestros Servicios',
        'Construction': 'Construcción',
        'Renovations': 'Renovaciones',
        'Design': 'Diseño',
        'Maintenance': 'Mantenimiento',
        'Our Work Gallery': 'Galería de Nuestro Trabajo',
        'All': 'Todo',
        'Residential': 'Residencial',
        'Commercial': 'Comercial',
        'Renovation': 'Renovación',
        'Get In Touch': 'Ponte en Contacto',
        'Phone': 'Teléfono',
        'Email': 'Email',
        'Location': 'Ubicación',
        'Send Message': 'Enviar Mensaje'
    }
};

function updateLanguage() {
    const elements = document.querySelectorAll('[data-en][data-es]');
    elements.forEach(el => {
        const text = el.getAttribute(`data-${currentLanguage}`);
        if (text && !el.hasAttribute('data-placeholder-en')) {
            el.textContent = text;
        }
    });

    const inputElements = document.querySelectorAll('[data-placeholder-en][data-placeholder-es]');
    inputElements.forEach(el => {
        const placeholder = el.getAttribute(`data-placeholder-${currentLanguage}`);
        if (placeholder) {
            el.placeholder = placeholder;
        }
    });

    document.documentElement.lang = currentLanguage;
    localStorage.setItem('language', currentLanguage);
}

const languageBtn = document.getElementById('languageBtn');
if (languageBtn) {
    languageBtn.addEventListener('click', () => {
        currentLanguage = currentLanguage === 'en' ? 'es' : 'en';
        const langText = document.getElementById('langText');
        langText.textContent = currentLanguage === 'en' ? 'ES' : 'EN';
        updateLanguage();
    });

    document.getElementById('langText').textContent = currentLanguage === 'en' ? 'ES' : 'EN';
    updateLanguage();
}

// ====== MOBILE MENU ======
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (menuToggle) {
            menuToggle.classList.remove('active');
        }
        if (navMenu) {
            navMenu.classList.remove('active');
        }
    });
});

// ====== ACTIVE NAV LINK ON SCROLL ======
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section[id]');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ====== GALLERY FILTERING ======
const filterButtons = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const filterValue = button.getAttribute('data-filter');

        galleryItems.forEach(item => {
            if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                item.classList.remove('hidden');
                setTimeout(() => {
                    item.style.opacity = '1';
                }, 10);
            } else {
                item.classList.add('hidden');
                item.style.opacity = '0';
            }
        });
    });
});

// ====== CONTACT FORM ======
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = contactForm.querySelector('input[type="text"]').value;
        const message = currentLanguage === 'en' 
            ? `Thank you ${name}, your message has been sent successfully. We will contact you soon.`
            : `Gracias ${name}, tu mensaje ha sido enviado correctamente. Nos pondremos en contacto pronto.`;

        alert(message);
        contactForm.reset();
    });
}

// ====== GSAP INITIALIZATION ======
gsap.registerPlugin(ScrollTrigger);

// Hero animation
gsap.timeline()
    .from('.hero-content h1', {
        duration: 0.8,
        opacity: 0,
        y: 50,
        ease: 'power3.out'
    })
    .from('.hero-content p', {
        duration: 0.8,
        opacity: 0,
        y: 30,
        ease: 'power3.out'
    }, '-=0.4')
    .from('.cta-button', {
        duration: 0.8,
        opacity: 0,
        y: 30,
        ease: 'power3.out'
    }, '-=0.4');

// Section titles animation on scroll
gsap.utils.toArray('.section-title').forEach(title => {
    gsap.from(title, {
        scrollTrigger: {
            trigger: title,
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        duration: 0.8,
        opacity: 0,
        y: 30,
        ease: 'power3.out'
    });
});

// Cards stagger animation
gsap.utils.toArray('.why-us-card, .service-card, .stat-item, .gallery-item').forEach((card, index) => {
    gsap.from(card, {
        scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none none'
        },
        duration: 0.6,
        opacity: 0,
        y: 30,
        delay: index * 0.1,
        ease: 'power3.out'
    });
});

// Coverage map shapes hover animation
document.querySelectorAll('.coverage-shape').forEach(shape => {
    shape.addEventListener('mouseenter', function() {
        gsap.to(this, {
            duration: 0.3,
            transform: 'scale(1.1)',
            ease: 'power2.out'
        });
    });
    
    shape.addEventListener('mouseleave', function() {
        gsap.to(this, {
            duration: 0.3,
            transform: 'scale(1)',
            ease: 'power2.out'
        });
    });
});

// ====== SWIPER CAROUSEL ======
const testimonialsSwiper = new Swiper('.testimonials-carousel', {
    loop: true,
    slidesPerView: 1,
    spaceBetween: 30,
    autoplay: {
        delay: 5000,
        disableOnInteraction: false
    },
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
        dynamicBullets: true
    },
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev'
    },
    effect: 'fade',
    fadeEffect: {
        crossFade: true
    }
});

// ====== SMOOTH SCROLL ======
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && document.querySelector(href)) {
                e.preventDefault();
                const target = document.querySelector(href);
                gsap.to(window, {
                    duration: 0.6,
                    scrollTo: target,
                    ease: 'power2.inOut'
                });
            }
        });
    });
});

// ====== PARALLAX EFFECT ON SCROLL ======
gsap.to('.hero::before', {
    scrollTrigger: {
        trigger: '.hero',
        scrub: true
    },
    opacity: 0.5,
    duration: 1
});
