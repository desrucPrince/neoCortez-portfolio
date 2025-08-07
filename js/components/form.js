class FormHandler {
    constructor() {
        this.form = document.getElementById('contact-form');
        this.formGroups = document.querySelectorAll('.form-group');
        this.submitButton = document.querySelector('.btn-submit');
        
        if (this.form) {
            this.init();
        }
    }

    init() {
        this.setupFormValidation();
        this.setupFormSubmit();
        this.setupInputAnimations();
    }

    setupFormValidation() {
        // Real-time validation
        this.form.addEventListener('input', (e) => {
            const field = e.target;
            this.validateField(field);
        });

        // Validation on blur
        this.formGroups.forEach(group => {
            const input = group.querySelector('input, textarea');
            if (input) {
                input.addEventListener('blur', () => {
                    this.validateField(input);
                });
            }
        });
    }

    validateField(field) {
        const formGroup = field.closest('.form-group');
        let isValid = true;
        let errorMessage = '';

        // Remove existing error message
        const existingError = formGroup.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }

        // Check if field is required and empty
        if (field.hasAttribute('required') && !field.value.trim()) {
            isValid = false;
            errorMessage = 'This field is required';
        }

        // Email validation
        if (field.type === 'email' && field.value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(field.value)) {
                isValid = false;
                errorMessage = 'Please enter a valid email address';
            }
        }

        // Name validation (minimum length)
        if (field.name === 'name' && field.value && field.value.length < 2) {
            isValid = false;
            errorMessage = 'Name must be at least 2 characters long';
        }

        // Message validation (minimum length)
        if (field.name === 'message' && field.value && field.value.length < 10) {
            isValid = false;
            errorMessage = 'Message must be at least 10 characters long';
        }

        // Apply validation styling
        if (!isValid) {
            formGroup.classList.add('error');
            formGroup.classList.remove('success');
            
            // Add error message
            const errorElement = document.createElement('span');
            errorElement.className = 'error-message';
            errorElement.textContent = errorMessage;
            errorElement.style.cssText = `
                color: #ef4444;
                font-size: 0.75rem;
                margin-top: 0.25rem;
                display: block;
                animation: fadeIn 0.3s ease;
            `;
            formGroup.appendChild(errorElement);
        } else if (field.value) {
            formGroup.classList.add('success');
            formGroup.classList.remove('error');
        }

        return isValid;
    }

    setupFormSubmit() {
        this.form.addEventListener('submit', async (e) => {
            e.preventDefault();

            // Validate all fields
            let isFormValid = true;
            const formData = {};

            this.formGroups.forEach(group => {
                const input = group.querySelector('input, textarea');
                if (input) {
                    const isValid = this.validateField(input);
                    if (!isValid) {
                        isFormValid = false;
                    } else {
                        formData[input.name] = input.value;
                    }
                }
            });

            if (!isFormValid) {
                this.showNotification('Please fill in all required fields correctly', 'error');
                return;
            }

            // Show loading state
            this.setLoadingState(true);

            // Simulate form submission (replace with actual API call)
            try {
                await this.submitForm(formData);
                this.showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
                this.form.reset();
                this.resetFormStyles();
            } catch (error) {
                this.showNotification('Something went wrong. Please try again later.', 'error');
            } finally {
                this.setLoadingState(false);
            }
        });
    }

    async submitForm(formData) {
        // Simulate API call
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Randomly succeed or fail for demo purposes
                if (Math.random() > 0.2) {
                    console.log('Form submitted:', formData);
                    resolve();
                } else {
                    reject(new Error('Submission failed'));
                }
            }, 2000);
        });

        // In production, replace with actual API call:
        // const response = await fetch('/api/contact', {
        //     method: 'POST',
        //     headers: { 'Content-Type': 'application/json' },
        //     body: JSON.stringify(formData)
        // });
        // if (!response.ok) throw new Error('Submission failed');
    }

    setupInputAnimations() {
        this.formGroups.forEach(group => {
            const input = group.querySelector('input, textarea');
            const label = group.querySelector('label');

            if (input && label) {
                // Focus animation
                input.addEventListener('focus', () => {
                    gsap.to(label, {
                        color: '#6366f1',
                        scale: 0.9,
                        duration: 0.3
                    });
                });

                // Blur animation
                input.addEventListener('blur', () => {
                    if (!input.value) {
                        gsap.to(label, {
                            color: '#71717a',
                            scale: 1,
                            duration: 0.3
                        });
                    }
                });
            }
        });
    }

    setLoadingState(isLoading) {
        if (isLoading) {
            this.submitButton.disabled = true;
            this.submitButton.innerHTML = `
                <span class="spinner"></span>
                Sending...
            `;
            
            // Add spinner styles
            const style = document.createElement('style');
            style.textContent = `
                .spinner {
                    display: inline-block;
                    width: 16px;
                    height: 16px;
                    border: 2px solid rgba(255, 255, 255, 0.3);
                    border-top-color: white;
                    border-radius: 50%;
                    animation: spin 0.6s linear infinite;
                }
                @keyframes spin {
                    to { transform: rotate(360deg); }
                }
            `;
            document.head.appendChild(style);
        } else {
            this.submitButton.disabled = false;
            this.submitButton.innerHTML = `
                Send Message
                <i class="fas fa-paper-plane"></i>
            `;
        }
    }

    showNotification(message, type) {
        // Remove existing notification
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }

        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            padding: 1rem 1.5rem;
            background: ${type === 'success' ? '#10b981' : '#ef4444'};
            color: white;
            border-radius: 8px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
            z-index: 10000;
            animation: slideInRight 0.5s ease;
            max-width: 400px;
        `;
        notification.textContent = message;

        // Add animation styles
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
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
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);

        document.body.appendChild(notification);

        // Auto remove after 5 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.5s ease';
            setTimeout(() => {
                notification.remove();
            }, 500);
        }, 5000);
    }

    resetFormStyles() {
        this.formGroups.forEach(group => {
            group.classList.remove('error', 'success');
            const errorMessage = group.querySelector('.error-message');
            if (errorMessage) {
                errorMessage.remove();
            }
        });
    }
}

// Newsletter subscription
class NewsletterForm {
    constructor() {
        this.createNewsletterSection();
    }

    createNewsletterSection() {
        // This could be added to the footer or as a separate section
        const newsletterHTML = `
            <div class="newsletter-section" style="
                background: linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(34, 211, 238, 0.1));
                padding: 3rem 0;
                margin-top: 5rem;
                border-radius: 16px;
            ">
                <div class="container">
                    <div style="text-align: center; max-width: 600px; margin: 0 auto;">
                        <h3 style="font-size: 2rem; margin-bottom: 1rem;">Stay Updated</h3>
                        <p style="color: var(--text-secondary); margin-bottom: 2rem;">
                            Subscribe to my newsletter for the latest projects and tech insights
                        </p>
                        <form id="newsletter-form" style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
                            <input 
                                type="email" 
                                placeholder="Enter your email" 
                                required
                                style="
                                    padding: 0.875rem 1.5rem;
                                    border-radius: 8px;
                                    border: 1px solid var(--border-color);
                                    background: var(--bg-secondary);
                                    color: var(--text-primary);
                                    min-width: 300px;
                                "
                            >
                            <button type="submit" class="btn btn-primary">
                                Subscribe
                                <i class="fas fa-bell"></i>
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        `;

        // Add before footer if it exists
        const footer = document.getElementById('footer');
        if (footer) {
            const newsletterDiv = document.createElement('div');
            newsletterDiv.innerHTML = newsletterHTML;
            footer.parentNode.insertBefore(newsletterDiv.firstElementChild, footer);

            // Handle newsletter form submission
            const newsletterForm = document.getElementById('newsletter-form');
            if (newsletterForm) {
                newsletterForm.addEventListener('submit', (e) => {
                    e.preventDefault();
                    const email = newsletterForm.querySelector('input[type="email"]').value;
                    console.log('Newsletter subscription:', email);
                    
                    // Show success message
                    const formHandler = new FormHandler();
                    formHandler.showNotification('Successfully subscribed to the newsletter!', 'success');
                    newsletterForm.reset();
                });
            }
        }
    }
}

// Initialize forms when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new FormHandler();
    // Optionally enable newsletter form
    // new NewsletterForm();
});