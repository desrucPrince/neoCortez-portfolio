class LoadingManager {
    constructor() {
        this.loadingScreen = document.getElementById('loading-screen');
        this.progress = 0;
        this.assets = [];
        this.loadedAssets = 0;
        
        this.init();
    }

    init() {
        // Track all assets that need to be loaded
        this.trackAssets();
        
        // Start loading process
        this.startLoading();
    }

    trackAssets() {
        // Track images
        const images = document.querySelectorAll('img');
        images.forEach(img => {
            if (!img.complete) {
                this.assets.push({
                    type: 'image',
                    element: img,
                    loaded: false
                });
                
                img.addEventListener('load', () => this.assetLoaded());
                img.addEventListener('error', () => this.assetLoaded());
            }
        });

        // Track scripts
        const scripts = document.querySelectorAll('script[src]');
        scripts.forEach(script => {
            if (!script.loaded) {
                this.assets.push({
                    type: 'script',
                    element: script,
                    loaded: false
                });
            }
        });

        // Track stylesheets
        const stylesheets = document.querySelectorAll('link[rel="stylesheet"]');
        stylesheets.forEach(stylesheet => {
            this.assets.push({
                type: 'stylesheet',
                element: stylesheet,
                loaded: false
            });
        });

        // If no assets to load, complete immediately
        if (this.assets.length === 0) {
            setTimeout(() => this.completeLoading(), 1000);
        }
    }

    startLoading() {
        // Simulate loading progress
        const minLoadTime = 1500; // Minimum loading time for better UX
        const startTime = Date.now();
        
        const checkComplete = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min((elapsed / minLoadTime) * 100, 100);
            
            this.updateProgress(progress);
            
            if (elapsed < minLoadTime) {
                requestAnimationFrame(checkComplete);
            } else {
                this.completeLoading();
            }
        };
        
        requestAnimationFrame(checkComplete);
    }

    assetLoaded() {
        this.loadedAssets++;
        const progress = (this.loadedAssets / this.assets.length) * 100;
        this.updateProgress(progress);
        
        if (this.loadedAssets === this.assets.length) {
            setTimeout(() => this.completeLoading(), 500);
        }
    }

    updateProgress(progress) {
        this.progress = Math.min(progress, 100);
        
        // Update loading text
        const loaderText = document.querySelector('.loader-text');
        if (loaderText) {
            if (this.progress < 30) {
                loaderText.textContent = 'Loading Experience...';
            } else if (this.progress < 60) {
                loaderText.textContent = 'Loading 3D Assets...';
            } else if (this.progress < 90) {
                loaderText.textContent = 'Almost Ready...';
            } else {
                loaderText.textContent = 'Welcome!';
            }
        }
    }

    completeLoading() {
        // Add fade out class
        this.loadingScreen.classList.add('fade-out');
        
        // Remove loading screen after animation
        setTimeout(() => {
            this.loadingScreen.style.display = 'none';
            document.body.classList.add('loaded');
            
            // Trigger entrance animations
            this.triggerEntranceAnimations();
        }, 500);
    }

    triggerEntranceAnimations() {
        // Animate hero elements
        if (typeof gsap !== 'undefined') {
            const tl = gsap.timeline();
            
            tl.fromTo('.hero-badge',
                { opacity: 0, y: -20 },
                { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
            )
            .fromTo('.hero-title',
                { opacity: 0, y: 30 },
                { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
                '-=0.3'
            )
            .fromTo('.hero-subtitle',
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
                '-=0.4'
            )
            .fromTo('.hero-description',
                { opacity: 0 },
                { opacity: 1, duration: 0.6 },
                '-=0.3'
            )
            .fromTo('.hero-buttons .btn',
                { opacity: 0, scale: 0.9 },
                { opacity: 1, scale: 1, duration: 0.5, stagger: 0.1, ease: 'back.out(1.7)' },
                '-=0.2'
            )
            .fromTo('.hero-social .social-link',
                { opacity: 0, scale: 0 },
                { opacity: 1, scale: 1, duration: 0.4, stagger: 0.05, ease: 'back.out(1.7)' },
                '-=0.3'
            );
        }
    }
}

// Performance monitoring
class PerformanceMonitor {
    constructor() {
        this.fps = 0;
        this.frameCount = 0;
        this.lastTime = performance.now();
        
        if (this.shouldMonitor()) {
            this.init();
        }
    }

    shouldMonitor() {
        // Only monitor in development or if debug mode is enabled
        const urlParams = new URLSearchParams(window.location.search);
        return urlParams.get('debug') === 'true' || window.location.hostname === 'localhost';
    }

    init() {
        this.createMonitor();
        this.startMonitoring();
    }

    createMonitor() {
        const monitor = document.createElement('div');
        monitor.id = 'performance-monitor';
        monitor.style.cssText = `
            position: fixed;
            top: 80px;
            right: 20px;
            background: rgba(0, 0, 0, 0.8);
            color: #00ff00;
            padding: 10px;
            font-family: monospace;
            font-size: 12px;
            z-index: 10000;
            border-radius: 4px;
            display: none;
        `;
        document.body.appendChild(monitor);
        
        // Toggle with keyboard shortcut (Ctrl+Shift+P)
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.shiftKey && e.key === 'P') {
                monitor.style.display = monitor.style.display === 'none' ? 'block' : 'none';
            }
        });
    }

    startMonitoring() {
        const monitor = () => {
            this.frameCount++;
            const currentTime = performance.now();
            
            if (currentTime >= this.lastTime + 1000) {
                this.fps = Math.round((this.frameCount * 1000) / (currentTime - this.lastTime));
                this.frameCount = 0;
                this.lastTime = currentTime;
                
                this.updateMonitor();
            }
            
            requestAnimationFrame(monitor);
        };
        
        requestAnimationFrame(monitor);
    }

    updateMonitor() {
        const monitor = document.getElementById('performance-monitor');
        if (monitor && monitor.style.display !== 'none') {
            const memory = performance.memory ? 
                `Memory: ${Math.round(performance.memory.usedJSHeapSize / 1048576)}MB` : '';
            
            monitor.innerHTML = `
                FPS: ${this.fps}<br>
                ${memory}<br>
                Elements: ${document.querySelectorAll('*').length}
            `;
        }
    }
}

// Lazy loading for images
class LazyLoader {
    constructor() {
        this.images = document.querySelectorAll('img[data-src]');
        this.imageObserver = null;
        
        if ('IntersectionObserver' in window) {
            this.init();
        } else {
            this.loadAllImages();
        }
    }

    init() {
        const options = {
            root: null,
            rootMargin: '50px',
            threshold: 0.01
        };

        this.imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.loadImage(entry.target);
                }
            });
        }, options);

        this.images.forEach(img => {
            this.imageObserver.observe(img);
        });
    }

    loadImage(img) {
        const src = img.getAttribute('data-src');
        if (src) {
            img.src = src;
            img.removeAttribute('data-src');
            
            img.addEventListener('load', () => {
                img.classList.add('loaded');
            });
            
            if (this.imageObserver) {
                this.imageObserver.unobserve(img);
            }
        }
    }

    loadAllImages() {
        this.images.forEach(img => {
            this.loadImage(img);
        });
    }
}

// Initialize loaders when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new LoadingManager();
    new PerformanceMonitor();
    new LazyLoader();
});