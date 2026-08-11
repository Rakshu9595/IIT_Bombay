 // Initialize AOS
        AOS.init({
            duration: 1200,
            once: false,
            mirror: true,
            offset: 100
        });
        
        document.addEventListener('DOMContentLoaded', function() {
            // Navbar scroll effect
            const navbar = document.querySelector('.navbar');
            window.addEventListener('scroll', function() {
                if (window.scrollY > 50) {
                    navbar.classList.add('scrolled');
                } else {
                    navbar.classList.remove('scrolled');
                }
            });
            
            // Smooth scrolling for anchor links
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function(e) {
                    e.preventDefault();
                    
                    const targetId = this.getAttribute('href');
                    if (targetId === '#') return;
                    
                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        window.scrollTo({
                            top: targetElement.offsetTop - 80,
                            behavior: 'smooth'
                        });
                        
                        // Update active nav link
                        document.querySelectorAll('.nav-link').forEach(link => {
                            link.classList.remove('active');
                        });
                        this.classList.add('active');
                    }
                });
            });
            
            // Set active nav link based on scroll position
            const sections = document.querySelectorAll('section');
            const navLinks = document.querySelectorAll('.nav-link');
            
            window.addEventListener('scroll', function() {
                let current = '';
                sections.forEach(section => {
                    const sectionTop = section.offsetTop;
                    const sectionHeight = section.clientHeight;
                    if (scrollY >= (sectionTop - 100)) {
                        current = section.getAttribute('id');
                    }
                });
                
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${current}`) {
                        link.classList.add('active');
                    }
                });
            });
            
            // Animated statistics counters
            const statElements = {
                trafficReduction: { target: 40, current: 0, suffix: '%', interval: null },
                responseTime: { target: 2, current: 0, suffix: 's', prefix: '≤', interval: null },
                aiAccuracy: { target: 98.5, current: 0, suffix: '%', interval: null },
                safetyIncrease: { target: 65, current: 0, suffix: '%', interval: null }
            };
            
            const animateCounters = () => {
                Object.keys(statElements).forEach(key => {
                    const element = document.getElementById(key);
                    if (element) {
                        const config = statElements[key];
                        const increment = config.target / 80;
                        
                        config.interval = setInterval(() => {
                            config.current += increment;
                            if (config.current >= config.target) {
                                element.textContent = (config.prefix || '') + config.target + config.suffix;
                                clearInterval(config.interval);
                            } else {
                                element.textContent = (config.prefix || '') + config.current.toFixed(1) + config.suffix;
                            }
                        }, 25);
                    }
                });
            };
            
            // Trigger counter animation when stats section is in view
            const statsSection = document.querySelector('.stats-counter');
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        animateCounters();
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.5 });
            
            if (statsSection) {
                observer.observe(statsSection);
            }
            
            // Module card hover animations
            const moduleCards = document.querySelectorAll('.module-card');
            moduleCards.forEach(card => {
                card.addEventListener('mouseenter', function() {
                    this.style.transform = 'translateY(-20px) rotateX(8deg) scale(1.02)';
                });
                
                card.addEventListener('mouseleave', function() {
                    this.style.transform = 'translateY(0) rotateX(0) scale(1)';
                });
            });
            
            // Login button functionality
            const loginButtons = document.querySelectorAll('.login-btn, .navbar-login-btn');
            loginButtons.forEach(button => {
                button.addEventListener('click', function() {
                    if (this.classList.contains('navbar-login-btn')) {
                        // Scroll to login section for navbar login button
                        document.getElementById('login').scrollIntoView({ behavior: 'smooth' });
                        return;
                    }
                    
                    const role = this.textContent.trim();
                    const roleMap = {
                        'Admin HQ Dashboard': 'Transport Headquarters Administrator',
                        'Zonal Manager Portal': 'Zonal Operations Manager',
                        'Traffic Police Interface': 'Traffic Police Officer',
                        'Ambulance Driver Portal': 'Emergency Vehicle Driver',
                        'Bus Driver System': 'Public Transport Driver/Conductor',
                        'Passenger Safety App': 'Public Transport Passenger'
                    };
                    
                    const roleName = roleMap[role] || role;
                    
                    alert(`Loading ${roleName} Login Portal...\n\nSystem Features:\n- Secure JWT Authentication\n- Role-Specific Dashboard\n- Real-Time Data Access\n- Multi-Device Compatibility\n- Encrypted Data Transmission\n\nYou will be redirected to the secure login page for ${roleName} access.`);
                });
            });
            
            // Create floating particles for stats section
            const createParticles = () => {
                const particlesContainer = document.createElement('div');
                particlesContainer.className = 'particles';
                document.querySelector('.stats-counter').appendChild(particlesContainer);
                
                for (let i = 0; i < 40; i++) {
                    const particle = document.createElement('div');
                    particle.className = 'particle';
                    particle.style.width = Math.random() * 6 + 2 + 'px';
                    particle.style.height = particle.style.width;
                    particle.style.left = Math.random() * 100 + '%';
                    particle.style.animationDuration = Math.random() * 15 + 10 + 's';
                    particle.style.animationDelay = Math.random() * 8 + 's';
                    particle.style.backgroundColor = `rgba(255, 255, 255, ${Math.random() * 0.3 + 0.2})`;
                    particlesContainer.appendChild(particle);
                }
            };
            
            createParticles();
            
            // Initialize with active home link
            document.querySelector('.nav-link[href="#home"]').classList.add('active');
            
            // Add scroll progress indicator
            const progressBar = document.createElement('div');
            progressBar.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                height: 4px;
                background: var(--gradient-primary);
                width: 0%;
                z-index: 1001;
                transition: width 0.3s ease;
            `;
            document.body.appendChild(progressBar);
            
            window.addEventListener('scroll', function() {
                const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
                const scrolled = (window.scrollY / windowHeight) * 100;
                progressBar.style.width = scrolled + '%';
            });
        });