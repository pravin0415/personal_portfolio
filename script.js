
        // Global variables
        let isLoaded = false;
        
        // Initialize everything when DOM is loaded
        document.addEventListener('DOMContentLoaded', () => {
            setTimeout(() => {
                document.getElementById('loader').classList.add('hide');
                isLoaded = true;
                initializeEverything();
            }, 2000);
        });

        function initializeEverything() {
            initParticles();
            initScrollAnimations();
            initNavigation();
            initTypingAnimation();
            initSkillBars();
            initCounters();
            initContactForm();
            initScrollToTop();
            initThemeToggle();
        }

        // Particle.js initialization
        function initParticles() {
            if (window.particlesJS) {
                particlesJS('particles-js', {
                    particles: {
                        number: { value: 120, density: { enable: true, value_area: 800 } },
                        color: { value: "#4a90e2" },
                        shape: { type: "circle" },
                        opacity: { value: 0.6, random: true, anim: { enable: true, speed: 1, opacity_min: 0.1 } },
                        size: { value: 3, random: true, anim: { enable: true, speed: 2, size_min: 0.1 } },
                        line_linked: { enable: true, distance: 150, color: "#4a90e2", opacity: 0.3, width: 1 },
                        move: { enable: true, speed: 2, direction: "none", random: true, out_mode: "out" }
                    },
                    interactivity: {
                        detect_on: "canvas",
                        events: { onhover: { enable: true, mode: "grab" }, onclick: { enable: true, mode: "push" } },
                        modes: { grab: { distance: 140, line_linked: { opacity: 0.8 } }, push: { particles_nb: 4 } }
                    },
                    retina_detect: true
                });
            }
        }

        // Scroll animations
        function initScrollAnimations() {
            const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        
                        // Animate skills when they come into view
                        if (entry.target.id === 'skills') {
                            animateSkills();
                        }
                    }
                });
            }, observerOptions);

            document.querySelectorAll('section').forEach(section => {
                observer.observe(section);
            });

            // Header scroll effect
            window.addEventListener('scroll', () => {
                const header = document.getElementById('header');
                const scrollTop = document.getElementById('scrollTop');
                
                if (window.scrollY > 100) {
                    header.classList.add('scrolled');
                    scrollTop.classList.add('visible');
                } else {
                    header.classList.remove('scrolled');
                    scrollTop.classList.remove('visible');
                }

                // Update active nav link
                updateActiveNavLink();
            });
        }

        // Navigation functionality
        function initNavigation() {
            const burger = document.getElementById('burger');
            const navLinks = document.getElementById('navLinks');
            const navLinksAll = document.querySelectorAll('.nav-link');

            // Mobile menu toggle
            burger.addEventListener('click', () => {
                burger.classList.toggle('active');
                navLinks.classList.toggle('active');
            });

            // Smooth scrolling for nav links
            navLinksAll.forEach(link => {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    const targetId = link.getAttribute('href');
                    scrollToSection(targetId.substring(1));
                    
                    // Close mobile menu
                    burger.classList.remove('active');
                    navLinks.classList.remove('active');
                });
            });
        }

        // Smooth scroll to section
        function scrollToSection(sectionId) {
            const element = document.getElementById(sectionId);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }

        // Update active navigation link
        function updateActiveNavLink() {
            const sections = document.querySelectorAll('section');
            const navLinks = document.querySelectorAll('.nav-link');
            
            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                if (scrollY >= (sectionTop - 200)) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${current}`) {
                    link.classList.add('active');
                }
            });
        }

        // Typing animation
        function initTypingAnimation() {
            const roles = ['Web Developer', 'BTech Student', 'Problem Solver', 'Tech Enthusiast', 'UI/UX Designer'];
            let roleIndex = 0;
            let charIndex = 0;
            let isDeleting = false;
            const typedTextElement = document.getElementById('typedText');
            
            function typeEffect() {
                const currentRole = roles[roleIndex];
                
                if (isDeleting) {
                    typedTextElement.textContent = currentRole.substring(0, charIndex - 1);
                    charIndex--;
                } else {
                    typedTextElement.textContent = currentRole.substring(0, charIndex + 1);
                    charIndex++;
                }
                
                if (!isDeleting && charIndex === currentRole.length) {
                    setTimeout(() => { isDeleting = true; }, 2000);
                } else if (isDeleting && charIndex === 0) {
                    isDeleting = false;
                    roleIndex = (roleIndex + 1) % roles.length;
                }
                
                const typingSpeed = isDeleting ? 50 : 100;
                setTimeout(typeEffect, typingSpeed);
            }
            
            typeEffect();
        }

        // Animate skill bars
        function animateSkills() {
            const skills = document.querySelectorAll('.skill');
            skills.forEach((skill, index) => {
                setTimeout(() => {
                    skill.classList.add('animate');
                    const skillLevel = skill.querySelector('.skill-level');
                    const targetWidth = skillLevel.getAttribute('data-width');
                    
                    setTimeout(() => {
                        skillLevel.style.width = targetWidth;
                    }, 500);
                }, index * 100);
            });
        }

        // Initialize skill bars
        function initSkillBars() {
            const skillLevels = document.querySelectorAll('.skill-level');
            skillLevels.forEach(level => {
                level.style.width = '0%';
            });
        }

        // Counter animation
        function initCounters() {
            const counters = document.querySelectorAll('.stat-number');
            let started = false;

            const startCounting = () => {
                if (started) return;
                started = true;

                counters.forEach(counter => {
                    const target = parseInt(counter.getAttribute('data-target'));
                    let count = 0;
                    const increment = target / 100;
                    
                    const updateCounter = () => {
                        if (count < target) {
                            count += increment;
                            counter.textContent = Math.ceil(count);
                            requestAnimationFrame(updateCounter);
                        } else {
                            counter.textContent = target;
                        }
                    };
                    
                    updateCounter();
                });
            };

            // Start counting when about section is visible
            const aboutSection = document.getElementById('about');
            const counterObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        startCounting();
                    }
                });
            }, { threshold: 0.5 });

            counterObserver.observe(aboutSection);
        }

        // Contact form functionality
        function initContactForm() {
            const form = document.getElementById('contactForm');
            const successMessage = document.getElementById('successMessage');

            form.addEventListener('submit', (e) => {
                e.preventDefault();
                
                // Simulate form submission
                const submitBtn = form.querySelector('.submit-btn');
                const originalText = submitBtn.innerHTML;
                
                // Loading state
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
                submitBtn.disabled = true;
                
                setTimeout(() => {
                    // Success state
                    submitBtn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
                    submitBtn.style.background = 'var(--success-color)';
                    
                    // Show success message
                    successMessage.classList.add('show');
                    
                    // Reset form
                    form.reset();
                    
                    setTimeout(() => {
                        submitBtn.innerHTML = originalText;
                        submitBtn.style.background = '';
                        submitBtn.disabled = false;
                        successMessage.classList.remove('show');
                    }, 3000);
                }, 2000);
            });
        }

        // Scroll to top functionality
        function initScrollToTop() {
            const scrollTopBtn = document.getElementById('scrollTop');
            
            scrollTopBtn.addEventListener('click', () => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }

        // Theme toggle (placeholder for future implementation)
        function initThemeToggle() {
            const themeToggle = document.getElementById('themeToggle');
            
            themeToggle.addEventListener('click', () => {
                // Future: Implement light/dark theme toggle
                console.log('Theme toggle clicked - Feature coming soon!');
                
                // Add a small animation feedback
                themeToggle.style.transform = 'scale(0.9)';
                setTimeout(() => {
                    themeToggle.style.transform = 'scale(1)';
                }, 150);
            });
        }

        // // Add some interactive elements
        // document.addEventListener('mousemove', (e) => {
        //     const cursor = document.querySelector('.cursor');