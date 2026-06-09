document.addEventListener('DOMContentLoaded', () => {
    // 1. Navigation Header Scroll Effect
    const header = document.getElementById('main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 2. Mobile Nav Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = mobileMenuBtn.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.className = 'fa-solid fa-xmark';
        } else {
            icon.className = 'fa-solid fa-bars-staggered';
        }
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            mobileMenuBtn.querySelector('i').className = 'fa-solid fa-bars-staggered';
        });
    });

    // 3. Dynamic Typing Effect
    const typedTextSpan = document.getElementById('typed-text');
    const roles = [
        "Operations Manager",
        "Full-Stack Developer",
        "3D Artist",
        "Creative Technologist"
    ];
    const typingSpeed = 100;
    const erasingSpeed = 60;
    const newRoleDelay = 2000;
    let roleIndex = 0;
    let charIndex = 0;

    function type() {
        if (charIndex < roles[roleIndex].length) {
            typedTextSpan.textContent += roles[roleIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, typingSpeed);
        } else {
            setTimeout(erase, newRoleDelay);
        }
    }

    function erase() {
        if (charIndex > 0) {
            typedTextSpan.textContent = roles[roleIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, erasingSpeed);
        } else {
            roleIndex = (roleIndex + 1) % roles.length;
            setTimeout(type, typingSpeed + 500);
        }
    }

    // Start typing loop
    if (roles.length) setTimeout(type, 1000);

    // 4. Project Filter Logic
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active from other buttons
            filterButtons.forEach(b => b.classList.remove('active'));
            // Add active to clicked button
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                // Add animate-out transitions
                card.style.transform = 'scale(0.8)';
                card.style.opacity = '0';
                
                setTimeout(() => {
                    if (filterValue === 'all' || category === filterValue) {
                        card.style.display = 'flex';
                        setTimeout(() => {
                            card.style.transform = 'scale(1)';
                            card.style.opacity = '1';
                        }, 50);
                    } else {
                        card.style.display = 'none';
                    }
                }, 300);
            });
        });
    });

    // Set initial project card styles for filter animation compatibility
    projectCards.forEach(card => {
        card.style.transition = 'opacity 0.3s ease, transform 0.3s ease, border-color 0.5s ease, box-shadow 0.5s ease';
    });

    // 5. Scroll Active Link Navigation Highlight
    const sections = document.querySelectorAll('section');
    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        const scrollPosition = window.scrollY + 150; // offset for nav bar

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });

    // 6. Intersection Observer for Scroll Reveal
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target); // trigger animation only once
            }
        });
    }, revealOptions);

    // Register elements for animation
    const elementsToReveal = [
        ...document.querySelectorAll('.section-header'),
        ...document.querySelectorAll('.about-grid'),
        ...document.querySelectorAll('.skill-category-card'),
        ...document.querySelectorAll('.project-card'),
        ...document.querySelectorAll('.timeline-item'),
        ...document.querySelectorAll('.contact-grid')
    ];

    // Inject CSS classes for reveal animation into the head dynamically
    const styleSheet = document.createElement("style");
    styleSheet.textContent = `
        .reveal-init {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.8s cubic-bezier(0.25, 1, 0.5, 1), transform 0.8s cubic-bezier(0.25, 1, 0.5, 1);
        }
        .revealed {
            opacity: 1;
            transform: translateY(0);
        }
        /* Cascade timing for sequential elements */
        .skills-wrapper .skill-category-card:nth-child(2) { transition-delay: 0.15s; }
        .skills-wrapper .skill-category-card:nth-child(3) { transition-delay: 0.3s; }
        .projects-grid .project-card:nth-child(2) { transition-delay: 0.15s; }
        .projects-grid .project-card:nth-child(3) { transition-delay: 0.3s; }
    `;
    document.head.appendChild(styleSheet);

    elementsToReveal.forEach(el => {
        el.classList.add('reveal-init');
        revealObserver.observe(el);
    });

    // 7. Contact Form Simulation
    const contactForm = document.getElementById('contact-form');
    const formFeedback = document.getElementById('form-feedback');
    const submitBtn = document.getElementById('form-submit-btn');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Disable button and show spinner style
            submitBtn.disabled = true;
            const originalBtnText = submitBtn.innerHTML;
            submitBtn.innerHTML = 'Sending... <i class="fa-solid fa-spinner fa-spin"></i>';

            const senderName = document.getElementById('form-name').value;

            // Simulate server response delay (1.5 seconds)
            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;

                // Display success alert
                formFeedback.textContent = `Thank you, ${senderName}! Your message has been sent successfully. Wimalasena will get back to you shortly.`;
                formFeedback.className = 'form-feedback success';
                
                // Clear input values
                contactForm.reset();

                // Hide feedback alert after 5 seconds
                setTimeout(() => {
                    formFeedback.className = 'form-feedback hidden';
                }, 5000);

            }, 1500);
        });
    }
});
