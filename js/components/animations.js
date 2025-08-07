class AnimationController {
    constructor() {
        this.init();
    }

    init() {
        // Register GSAP plugins
        gsap.registerPlugin(ScrollTrigger);
        
        // Initialize animations
        this.initScrollAnimations();
        this.initHoverEffects();
        this.initCounterAnimations();
        this.initParallaxEffects();
        this.initTextAnimations();
        this.initProjectCards();
    }

    initScrollAnimations() {
        // Fade in sections on scroll
        const sections = document.querySelectorAll('.section');
        
        sections.forEach((section, index) => {
            if (index === 0) return; // Skip hero section
            
            gsap.fromTo(section,
                {
                    opacity: 0,
                    y: 50
                },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    scrollTrigger: {
                        trigger: section,
                        start: 'top 80%',
                        end: 'top 50%',
                        scrub: 1
                    }
                }
            );
        });

        // Animate section headers
        gsap.utils.toArray('.section-header').forEach(header => {
            gsap.fromTo(header.querySelector('.section-title'),
                {
                    opacity: 0,
                    x: -50
                },
                {
                    opacity: 1,
                    x: 0,
                    duration: 1,
                    scrollTrigger: {
                        trigger: header,
                        start: 'top 80%'
                    }
                }
            );

            gsap.fromTo(header.querySelector('.section-line'),
                {
                    width: 0
                },
                {
                    width: 80,
                    duration: 1,
                    delay: 0.3,
                    scrollTrigger: {
                        trigger: header,
                        start: 'top 80%'
                    }
                }
            );
        });

        // Animate skill items
        gsap.utils.toArray('.skill-item').forEach((item, index) => {
            gsap.fromTo(item,
                {
                    opacity: 0,
                    y: 30,
                    scale: 0.8
                },
                {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 0.5,
                    delay: index * 0.05,
                    scrollTrigger: {
                        trigger: '.skills-section',
                        start: 'top 60%'
                    }
                }
            );
        });

        // Animate about details
        gsap.utils.toArray('.detail-item').forEach((item, index) => {
            gsap.fromTo(item,
                {
                    opacity: 0,
                    x: index % 2 === 0 ? -50 : 50
                },
                {
                    opacity: 1,
                    x: 0,
                    duration: 0.8,
                    delay: index * 0.1,
                    scrollTrigger: {
                        trigger: '.about-details',
                        start: 'top 70%'
                    }
                }
            );
        });
    }

    initHoverEffects() {
        // Social links hover effect
        const socialLinks = document.querySelectorAll('.social-link');
        socialLinks.forEach(link => {
            link.addEventListener('mouseenter', () => {
                gsap.to(link, {
                    scale: 1.2,
                    rotation: 360,
                    duration: 0.5,
                    ease: 'back.out(1.7)'
                });
            });

            link.addEventListener('mouseleave', () => {
                gsap.to(link, {
                    scale: 1,
                    rotation: 0,
                    duration: 0.5,
                    ease: 'back.out(1.7)'
                });
            });
        });

        // Button hover effects
        const buttons = document.querySelectorAll('.btn');
        buttons.forEach(btn => {
            btn.addEventListener('mouseenter', () => {
                gsap.to(btn, {
                    scale: 1.05,
                    duration: 0.3,
                    ease: 'power2.out'
                });
            });

            btn.addEventListener('mouseleave', () => {
                gsap.to(btn, {
                    scale: 1,
                    duration: 0.3,
                    ease: 'power2.out'
                });
            });
        });

        // Skill items hover
        const skillItems = document.querySelectorAll('.skill-item');
        skillItems.forEach(item => {
            item.addEventListener('mouseenter', () => {
                gsap.to(item.querySelector('i'), {
                    scale: 1.3,
                    rotation: 360,
                    duration: 0.5
                });
            });

            item.addEventListener('mouseleave', () => {
                gsap.to(item.querySelector('i'), {
                    scale: 1,
                    rotation: 0,
                    duration: 0.5
                });
            });
        });
    }

    initCounterAnimations() {
        const statNumbers = document.querySelectorAll('.stat-number');
        
        statNumbers.forEach(number => {
            const target = parseInt(number.getAttribute('data-target'));
            
            ScrollTrigger.create({
                trigger: number,
                start: 'top 80%',
                once: true,
                onEnter: () => {
                    gsap.to(number, {
                        textContent: target,
                        duration: 2,
                        ease: 'power1.inOut',
                        snap: { textContent: 1 },
                        onUpdate: function() {
                            number.textContent = Math.ceil(number.textContent);
                        }
                    });
                }
            });
        });
    }

    initParallaxEffects() {
        // Hero content parallax
        gsap.to('.hero-content', {
            yPercent: -50,
            ease: 'none',
            scrollTrigger: {
                trigger: '.hero-section',
                start: 'top top',
                end: 'bottom top',
                scrub: true
            }
        });

        // Background elements parallax
        const parallaxElements = document.querySelectorAll('[data-parallax]');
        parallaxElements.forEach(element => {
            const speed = element.getAttribute('data-parallax') || 0.5;
            
            gsap.to(element, {
                yPercent: -100 * speed,
                ease: 'none',
                scrollTrigger: {
                    trigger: element,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true
                }
            });
        });
    }

    initTextAnimations() {
        // Hero title animation
        const heroTitle = document.querySelector('.hero-title');
        if (heroTitle) {
            const text = heroTitle.textContent;
            heroTitle.innerHTML = text.split('').map(char => 
                char === ' ' ? ' ' : `<span class="char">${char}</span>`
            ).join('');

            gsap.fromTo('.hero-title .char',
                {
                    opacity: 0,
                    y: 50,
                    rotateX: -90
                },
                {
                    opacity: 1,
                    y: 0,
                    rotateX: 0,
                    duration: 0.8,
                    stagger: 0.02,
                    ease: 'back.out(1.7)',
                    delay: 0.5
                }
            );
        }

        // Hero subtitle animation
        gsap.fromTo('.hero-subtitle',
            {
                opacity: 0,
                y: 30
            },
            {
                opacity: 1,
                y: 0,
                duration: 1,
                delay: 1,
                ease: 'power3.out'
            }
        );

        // Hero description animation
        gsap.fromTo('.hero-description',
            {
                opacity: 0,
                y: 30
            },
            {
                opacity: 1,
                y: 0,
                duration: 1,
                delay: 1.2,
                ease: 'power3.out'
            }
        );

        // Hero buttons animation
        gsap.fromTo('.hero-buttons .btn',
            {
                opacity: 0,
                scale: 0.8
            },
            {
                opacity: 1,
                scale: 1,
                duration: 0.6,
                stagger: 0.1,
                delay: 1.4,
                ease: 'back.out(1.7)'
            }
        );
    }

    initProjectCards() {
        const projectCards = document.querySelectorAll('.project-card');
        
        projectCards.forEach((card, index) => {
            // Scroll animation
            gsap.fromTo(card,
                {
                    opacity: 0,
                    y: 50,
                    scale: 0.9
                },
                {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 0.8,
                    delay: index * 0.1,
                    scrollTrigger: {
                        trigger: card,
                        start: 'top 80%'
                    }
                }
            );

            // Tilt effect on hover
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 10;
                const rotateY = (centerX - x) / 10;
                
                gsap.to(card, {
                    rotationX: rotateX,
                    rotationY: rotateY,
                    transformPerspective: 1000,
                    duration: 0.3,
                    ease: 'power2.out'
                });
            });

            card.addEventListener('mouseleave', () => {
                gsap.to(card, {
                    rotationX: 0,
                    rotationY: 0,
                    duration: 0.5,
                    ease: 'power2.out'
                });
            });
        });
    }
}

// Mouse follower
class MouseFollower {
    constructor() {
        this.cursor = null;
        this.cursorInner = null;
        this.init();
    }

    init() {
        // Create cursor elements
        this.createCursor();
        this.addEventListeners();
    }

    createCursor() {
        // Create outer cursor
        this.cursor = document.createElement('div');
        this.cursor.className = 'cursor-outer';
        this.cursor.style.cssText = `
            position: fixed;
            width: 40px;
            height: 40px;
            border: 2px solid rgba(99, 102, 241, 0.5);
            border-radius: 50%;
            pointer-events: none;
            transform: translate(-50%, -50%);
            transition: all 0.15s ease-out;
            z-index: 9999;
            mix-blend-mode: difference;
        `;
        document.body.appendChild(this.cursor);

        // Create inner cursor
        this.cursorInner = document.createElement('div');
        this.cursorInner.className = 'cursor-inner';
        this.cursorInner.style.cssText = `
            position: fixed;
            width: 8px;
            height: 8px;
            background: rgba(99, 102, 241, 0.8);
            border-radius: 50%;
            pointer-events: none;
            transform: translate(-50%, -50%);
            transition: all 0.05s ease-out;
            z-index: 10000;
        `;
        document.body.appendChild(this.cursorInner);
    }

    addEventListeners() {
        document.addEventListener('mousemove', (e) => {
            this.cursor.style.left = e.clientX + 'px';
            this.cursor.style.top = e.clientY + 'px';
            
            this.cursorInner.style.left = e.clientX + 'px';
            this.cursorInner.style.top = e.clientY + 'px';
        });

        // Hover effects
        const hoverElements = document.querySelectorAll('a, button, .project-card, .skill-item, .social-link');
        
        hoverElements.forEach(element => {
            element.addEventListener('mouseenter', () => {
                this.cursor.style.width = '60px';
                this.cursor.style.height = '60px';
                this.cursor.style.borderColor = 'rgba(99, 102, 241, 0.8)';
                this.cursorInner.style.opacity = '0';
            });

            element.addEventListener('mouseleave', () => {
                this.cursor.style.width = '40px';
                this.cursor.style.height = '40px';
                this.cursor.style.borderColor = 'rgba(99, 102, 241, 0.5)';
                this.cursorInner.style.opacity = '1';
            });
        });

        // Hide cursor when leaving window
        document.addEventListener('mouseleave', () => {
            this.cursor.style.opacity = '0';
            this.cursorInner.style.opacity = '0';
        });

        document.addEventListener('mouseenter', () => {
            this.cursor.style.opacity = '1';
            this.cursorInner.style.opacity = '1';
        });
    }
}

// Initialize animations when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Check if GSAP is loaded
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        new AnimationController();
        
        // Initialize mouse follower only on desktop
        if (window.innerWidth > 768) {
            new MouseFollower();
        }
    }
});