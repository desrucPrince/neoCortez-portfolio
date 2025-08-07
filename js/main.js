// Main Application Controller
class Portfolio {
    constructor() {
        this.initialized = false;
        this.components = {};
        
        this.init();
    }

    init() {
        // Wait for DOM to be fully loaded
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.initialize());
        } else {
            this.initialize();
        }
    }

    initialize() {
        if (this.initialized) return;
        
        console.log('Initializing Portfolio...');
        
        // Initialize components
        this.initializeComponents();
        
        // Setup global event listeners
        this.setupEventListeners();
        
        // Initialize utilities
        this.initializeUtilities();
        
        this.initialized = true;
        console.log('Portfolio initialized successfully!');
    }

    initializeComponents() {
        // Components are initialized in their respective files
        // This method can be used to store references if needed
        
        // Example: Store component references
        // this.components.threeScene = new ThreeScene();
        // this.components.navigation = new Navigation();
    }

    setupEventListeners() {
        // Prevent right-click context menu (optional)
        // document.addEventListener('contextmenu', (e) => e.preventDefault());
        
        // Handle visibility change
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                this.onPageHidden();
            } else {
                this.onPageVisible();
            }
        });
        
        // Handle window focus/blur
        window.addEventListener('blur', () => this.onWindowBlur());
        window.addEventListener('focus', () => this.onWindowFocus());
        
        // Optimize scroll performance
        let scrollTimeout;
        window.addEventListener('scroll', () => {
            if (!document.body.classList.contains('scrolling')) {
                document.body.classList.add('scrolling');
            }
            
            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(() => {
                document.body.classList.remove('scrolling');
            }, 150);
        }, { passive: true });
    }

    initializeUtilities() {
        // Initialize smooth scroll polyfill for older browsers
        this.polyfillSmoothScroll();
        
        // Setup print styles
        this.setupPrintStyles();
        
        // Initialize service worker (if applicable)
        // this.initServiceWorker();
    }

    onPageHidden() {
        // Pause animations when page is hidden
        if (typeof gsap !== 'undefined') {
            gsap.globalTimeline.pause();
        }
    }

    onPageVisible() {
        // Resume animations when page is visible
        if (typeof gsap !== 'undefined') {
            gsap.globalTimeline.resume();
        }
    }

    onWindowBlur() {
        // Reduce resource usage when window loses focus
        document.body.classList.add('window-inactive');
    }

    onWindowFocus() {
        // Resume full functionality when window gains focus
        document.body.classList.remove('window-inactive');
    }

    polyfillSmoothScroll() {
        // Simple smooth scroll polyfill for browsers that don't support it
        if (!('scrollBehavior' in document.documentElement.style)) {
            const originalScrollTo = window.scrollTo;
            
            window.scrollTo = function(options) {
                if (options && typeof options === 'object' && options.behavior === 'smooth') {
                    const start = window.pageYOffset;
                    const distance = options.top - start;
                    const duration = 500;
                    let startTime = null;
                    
                    function animation(currentTime) {
                        if (startTime === null) startTime = currentTime;
                        const timeElapsed = currentTime - startTime;
                        const progress = Math.min(timeElapsed / duration, 1);
                        
                        window.scrollTo(0, start + distance * easeInOutCubic(progress));
                        
                        if (timeElapsed < duration) {
                            requestAnimationFrame(animation);
                        }
                    }
                    
                    function easeInOutCubic(t) {
                        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
                    }
                    
                    requestAnimationFrame(animation);
                } else {
                    originalScrollTo.apply(window, arguments);
                }
            };
        }
    }

    setupPrintStyles() {
        // Add print-specific styles
        const printStyles = document.createElement('style');
        printStyles.media = 'print';
        printStyles.textContent = `
            #canvas-container,
            .loader,
            .social-link,
            .scroll-indicator,
            .cursor-outer,
            .cursor-inner,
            #performance-monitor {
                display: none !important;
            }
            
            body {
                background: white !important;
                color: black !important;
            }
            
            .section {
                page-break-inside: avoid;
            }
        `;
        document.head.appendChild(printStyles);
    }

    initServiceWorker() {
        // Register service worker for offline functionality
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.register('/sw.js')
                .then(registration => console.log('ServiceWorker registered'))
                .catch(error => console.log('ServiceWorker registration failed:', error));
        }
    }
}

// Utility functions
const Utils = {
    // Debounce function for performance optimization
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    // Throttle function for performance optimization
    throttle(func, limit) {
        let inThrottle;
        return function(...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    },

    // Check if element is in viewport
    isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    },

    // Get scroll percentage
    getScrollPercentage() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        return (scrollTop / scrollHeight) * 100;
    },

    // Copy to clipboard
    copyToClipboard(text) {
        if (navigator.clipboard) {
            return navigator.clipboard.writeText(text);
        } else {
            // Fallback for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = text;
            textArea.style.position = 'fixed';
            textArea.style.opacity = '0';
            document.body.appendChild(textArea);
            textArea.select();
            
            try {
                document.execCommand('copy');
                document.body.removeChild(textArea);
                return Promise.resolve();
            } catch (err) {
                document.body.removeChild(textArea);
                return Promise.reject(err);
            }
        }
    }
};

// Easter eggs and fun interactions
class EasterEggs {
    constructor() {
        this.konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
        this.konamiIndex = 0;
        
        this.init();
    }

    init() {
        // Konami code easter egg
        document.addEventListener('keydown', (e) => {
            if (e.key === this.konamiCode[this.konamiIndex]) {
                this.konamiIndex++;
                
                if (this.konamiIndex === this.konamiCode.length) {
                    this.activateEasterEgg();
                    this.konamiIndex = 0;
                }
            } else {
                this.konamiIndex = 0;
            }
        });

        // Console message
        this.setupConsoleMessage();
    }

    activateEasterEgg() {
        console.log('🎉 Konami Code Activated!');
        
        // Add rainbow animation to the page
        document.body.style.animation = 'rainbow 3s ease-in-out';
        
        // Create confetti effect
        this.createConfetti();
        
        // Reset after animation
        setTimeout(() => {
            document.body.style.animation = '';
        }, 3000);
    }

    createConfetti() {
        const confettiCount = 50;
        const colors = ['#6366f1', '#22d3ee', '#f59e0b', '#10b981', '#ef4444'];
        
        for (let i = 0; i < confettiCount; i++) {
            const confetti = document.createElement('div');
            confetti.style.cssText = `
                position: fixed;
                width: 10px;
                height: 10px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                left: ${Math.random() * 100}%;
                top: -10px;
                z-index: 9999;
                animation: confettiFall 3s ease-out forwards;
            `;
            document.body.appendChild(confetti);
            
            setTimeout(() => confetti.remove(), 3000);
        }
        
        // Add confetti animation
        if (!document.getElementById('confetti-styles')) {
            const style = document.createElement('style');
            style.id = 'confetti-styles';
            style.textContent = `
                @keyframes confettiFall {
                    to {
                        transform: translateY(100vh) rotate(360deg);
                        opacity: 0;
                    }
                }
                @keyframes rainbow {
                    0% { filter: hue-rotate(0deg); }
                    100% { filter: hue-rotate(360deg); }
                }
            `;
            document.head.appendChild(style);
        }
    }

    setupConsoleMessage() {
        const styles = [
            'color: #6366f1',
            'font-size: 20px',
            'font-weight: bold',
            'text-shadow: 2px 2px 4px rgba(0,0,0,0.5)'
        ].join(';');
        
        console.log('%c🚀 Welcome to neoCortez Portfolio!', styles);
        console.log('%cBuilt with ❤️ using Three.js and modern web technologies', 'color: #22d3ee; font-size: 14px;');
        console.log('%cLooking for the source code? Check out: https://github.com/neocortez', 'color: #10b981; font-size: 12px;');
        console.log('%c💡 Try the Konami Code for a surprise!', 'color: #f59e0b; font-size: 12px;');
    }
}

// Initialize the portfolio application
const portfolio = new Portfolio();

// Initialize easter eggs (optional fun features)
new EasterEggs();

// Export utilities for use in other modules
window.PortfolioUtils = Utils;