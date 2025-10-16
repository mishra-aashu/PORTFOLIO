/**
 * Modern Portfolio Website - JavaScript
 * =====================================
 *
 * This file contains all the interactive functionality for the portfolio website.
 * Features include theme switching, project filtering, contact form handling,
 * GitHub API integration, and smooth animations.
 *
 * SETUP INSTRUCTIONS:
 * ===================
 * 1. Replace YOUR_NAME, SHORT_TAGLINE, BIO_PARAGRAPH in index.html
 * 2. Update social media links in the header section
 * 3. Add your profile image to assets/profile.jpg
 * 4. Customize your information in the HTML and CSS files
 * 5. For contact form: Set up Formspree (https://formspree.io) and replace the form action URL
 * 6. For GitHub integration: Replace 'yourusername' in GITHUB_API_URL
 *
 * DEPLOYMENT:
 * ===========
 * GitHub Pages: Push to a GitHub repository and enable Pages in repository settings
 * Other hosts: Upload all files to your web server, ensuring assets/ folder is included
 *
 * PERFORMANCE CHECKLIST:
 * ======================
 * ✅ Lazy loading for images
 * ✅ CSS and JS minification ready
 * ✅ Optimized animations with transform/opacity
 * ✅ Debounced scroll and resize handlers
 * ✅ Efficient DOM queries with caching
 * ✅ GitHub API with fallback to static data
 *
 * ACCESSIBILITY CHECKLIST:
 * ========================
 * ✅ Semantic HTML structure
 * ✅ ARIA labels and roles
 * ✅ Keyboard navigation support
 * ✅ Focus management for modals
 * ✅ High contrast color support
 * ✅ Reduced motion preferences
 * ✅ Screen reader friendly content
 */

(function() {
    'use strict';

    // ==============================================
    // UTILITIES & CONFIGURATION
    // ==============================================

    const CONFIG = {
        // Personal information - REPLACE THESE
        name: 'Aashutosh Kumar Mishra',
        taglines: [
            'Full-Stack Developer',
            'Cinematic Editor',
            'Creative Storyteller',
            'Tech Innovator'
        ],
        githubUsername: 'aashutoshmishra',
        formspreeEndpoint: '', // Using mailto fallback for independent operation

        // Animation settings
        animationDuration: 600,
        debounceDelay: 100,
        githubCacheTime: 3600000, // 1 hour in milliseconds

        // Breakpoints
        breakpoints: {
            mobile: 768,
            tablet: 1024
        }
    };

    // Utility functions
    const utils = {
        // Debounce function for performance
        debounce: (func, wait) => {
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

        // Throttle function for scroll events
        throttle: (func, limit) => {
            let inThrottle;
            return function() {
                const args = arguments;
                const context = this;
                if (!inThrottle) {
                    func.apply(context, args);
                    inThrottle = true;
                    setTimeout(() => inThrottle = false, limit);
                }
            };
        },

        // Show toast notification
        showToast: (message, type = 'success') => {
            const toast = document.createElement('div');
            toast.className = `toast ${type}`;
            toast.textContent = message;

            document.getElementById('toast-container').appendChild(toast);

            // Trigger animation
            setTimeout(() => toast.classList.add('show'), 100);

            // Remove after 4 seconds
            setTimeout(() => {
                toast.classList.remove('show');
                setTimeout(() => toast.remove(), 300);
            }, 4000);
        },

        // Copy text to clipboard
        copyToClipboard: async (text) => {
            try {
                await navigator.clipboard.writeText(text);
                utils.showToast('Copied to clipboard!', 'success');
            } catch (err) {
                // Fallback for older browsers
                const textArea = document.createElement('textarea');
                textArea.value = text;
                document.body.appendChild(textArea);
                textArea.select();
                document.execCommand('copy');
                document.body.removeChild(textArea);
                utils.showToast('Copied to clipboard!', 'success');
            }
        },

        // Smooth scroll to element
        scrollToElement: (element, offset = 80) => {
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - offset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        },

        // Check if element is in viewport
        isInViewport: (element) => {
            const rect = element.getBoundingClientRect();
            return (
                rect.top >= 0 &&
                rect.left >= 0 &&
                rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
                rect.right <= (window.innerWidth || document.documentElement.clientWidth)
            );
        },

        // Format date for projects
        formatDate: (dateString) => {
            return new Date(dateString).getFullYear().toString();
        }
    };

    // ==============================================
    // THEME MANAGEMENT
    // ==============================================

    class ThemeManager {
        constructor() {
            // Default to dark mode for new users, but respect existing user preference
            this.theme = localStorage.getItem('theme') || 'dark';
            this.themeToggle = document.getElementById('theme-toggle');
            this.themeIcon = this.themeToggle?.querySelector('.theme-icon');

            this.init();
        }

        init() {
            this.applyTheme();
            this.bindEvents();
        }

        applyTheme() {
            document.documentElement.setAttribute('data-theme', this.theme);
            this.updateThemeIcon();

            // Store preference
            localStorage.setItem('theme', this.theme);
        }

        toggleTheme() {
            this.theme = this.theme === 'light' ? 'dark' : 'light';
            this.applyTheme();
            utils.showToast(`Switched to ${this.theme} theme`, 'success');
        }

        updateThemeIcon() {
            if (this.themeIcon) {
                this.themeIcon.textContent = this.theme === 'light' ? '🌙' : '☀️';
            }
        }

        bindEvents() {
            this.themeToggle?.addEventListener('click', () => this.toggleTheme());
        }
    }

    // ==============================================
    // NAVIGATION MANAGEMENT
    // ==============================================

    class NavigationManager {
        constructor() {
            this.header = document.querySelector('.header');
            this.navbar = document.querySelector('.navbar');
            this.navLinks = document.querySelectorAll('.nav-link');
            this.mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
            this.mobileNavMenu = document.querySelector('.mobile-nav-menu');
            this.backToTopBtn = document.getElementById('back-to-top');
            this.isMenuOpen = false;

            this.init();
        }

        init() {
            this.bindEvents();
            this.setupSmoothScrolling();
            this.setupScrollSpy();
            this.setupBackToTop();
        }

        bindEvents() {
            // Mobile menu toggle
            this.mobileMenuToggle?.addEventListener('click', () => this.toggleMobileMenu());

            // Close mobile menu when clicking outside
            document.addEventListener('click', (e) => {
                if (this.isMenuOpen && !this.navbar.contains(e.target)) {
                    this.closeMobileMenu();
                }
            });

            // Close mobile menu on escape key
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && this.isMenuOpen) {
                    this.closeMobileMenu();
                }
            });

            // Handle resize
            window.addEventListener('resize', utils.debounce(() => {
                if (window.innerWidth > CONFIG.breakpoints.mobile && this.isMenuOpen) {
                    this.closeMobileMenu();
                }
            }, CONFIG.debounceDelay));
        }

        toggleMobileMenu() {
            this.isMenuOpen = !this.isMenuOpen;
            this.mobileNavMenu?.classList.toggle('show', this.isMenuOpen);
            this.mobileMenuToggle?.setAttribute('aria-expanded', this.isMenuOpen.toString());

            // Animate hamburger lines
            const lines = this.mobileMenuToggle?.querySelectorAll('.hamburger-line');
            lines?.forEach((line, index) => {
                if (this.isMenuOpen) {
                    line.style.transform = index === 0 ? 'rotate(45deg) translate(5px, 5px)' :
                                         index === 1 ? 'opacity(0)' :
                                         'rotate(-45deg) translate(7px, -6px)';
                } else {
                    line.style.transform = 'none';
                    line.style.opacity = '1';
                }
            });

            // Prevent body scroll when menu is open
            document.body.style.overflow = this.isMenuOpen ? 'hidden' : '';
        }

        closeMobileMenu() {
            this.isMenuOpen = false;
            this.mobileNavMenu?.classList.remove('show');
            this.mobileMenuToggle?.setAttribute('aria-expanded', 'false');

            // Reset hamburger lines
            const lines = this.mobileMenuToggle?.querySelectorAll('.hamburger-line');
            lines?.forEach(line => {
                line.style.transform = 'none';
                line.style.opacity = '1';
            });

            document.body.style.overflow = '';
        }

        setupSmoothScrolling() {
            // Handle navigation clicks
            this.navLinks.forEach(link => {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    const targetId = link.getAttribute('href');
                    const targetElement = document.querySelector(targetId);

                    if (targetElement) {
                        utils.scrollToElement(targetElement);

                        // Close mobile menu if open
                        if (this.isMenuOpen) {
                            this.closeMobileMenu();
                        }

                        // Update active state
                        this.updateActiveNavLink(link);
                    }
                });
            });
        }

        updateActiveNavLink(activeLink) {
            this.navLinks.forEach(link => link.classList.remove('active'));
            activeLink.classList.add('active');
        }

        setupScrollSpy() {
            const sections = ['hero', 'about', 'contact'];
            const navMap = new Map();

            // Create map of sections to nav links
            sections.forEach(sectionId => {
                const section = document.getElementById(sectionId);
                const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
                if (section && navLink) {
                    navMap.set(section, navLink);
                }
            });

            // Throttled scroll handler for performance
            const handleScroll = utils.throttle(() => {
                let current = '';

                // Find current section in viewport
                for (const [section, navLink] of navMap.entries()) {
                    const rect = section.getBoundingClientRect();
                    if (rect.top <= 100 && rect.bottom >= 100) {
                        current = navLink;
                        break;
                    }
                }

                // Update active nav link only if changed
                if (current && !current.classList.contains('active')) {
                    this.updateActiveNavLink(current);
                }
            }, 150);

            window.addEventListener('scroll', handleScroll, { passive: true });
        }

        setupBackToTop() {
            if (!this.backToTopBtn) return;

            let isVisible = false;
            const toggleBackToTop = utils.throttle(() => {
                const shouldShow = window.pageYOffset > 300;
                if (shouldShow !== isVisible) {
                    isVisible = shouldShow;
                    if (shouldShow) {
                        this.backToTopBtn.classList.add('visible');
                    } else {
                        this.backToTopBtn.classList.remove('visible');
                    }
                }
            }, 150);

            window.addEventListener('scroll', toggleBackToTop, { passive: true });

            this.backToTopBtn.addEventListener('click', () => {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });
        }
    }

    // ==============================================
    // TYPED TEXT ANIMATION
    // ==============================================

    class TypedTextManager {
        constructor() {
            this.typedText = document.getElementById('typed-text');
            this.cursor = document.querySelector('.cursor');
            this.currentTextIndex = 0;
            this.currentCharIndex = 0;
            this.isDeleting = false;
            this.typingSpeed = 100;
            this.deletingSpeed = 50;
            this.pauseTime = 2000;

            if (this.typedText) {
                this.init();
            }
        }

        init() {
            this.typeText();
        }

        typeText() {
            const currentText = CONFIG.taglines[this.currentTextIndex];

            if (this.isDeleting) {
                // Deleting text
                this.typedText.textContent = currentText.substring(0, this.currentCharIndex - 1);
                this.currentCharIndex--;

                if (this.currentCharIndex === 0) {
                    this.isDeleting = false;
                    this.currentTextIndex = (this.currentTextIndex + 1) % CONFIG.taglines.length;

                    setTimeout(() => this.typeText(), 500);
                } else {
                    setTimeout(() => this.typeText(), this.deletingSpeed);
                }
            } else {
                // Typing text
                this.typedText.textContent = currentText.substring(0, this.currentCharIndex + 1);
                this.currentCharIndex++;

                if (this.currentCharIndex === currentText.length) {
                    // Text completed
                    setTimeout(() => {
                        this.isDeleting = true;
                        this.typeText();
                    }, this.pauseTime);
                } else {
                    setTimeout(() => this.typeText(), this.typingSpeed);
                }
            }
        }
    }



    // ==============================================
    // CONTACT FORM MANAGER
    // ==============================================

    class ContactFormManager {
        constructor() {
            this.form = document.getElementById('contact-form');
            this.submitBtn = this.form?.querySelector('button[type="submit"]');
            this.originalBtnText = this.submitBtn?.textContent || 'Send Message';

            this.init();
        }

        init() {
            if (!this.form) return;

            this.bindEvents();
            this.setupFallback();
        }

        bindEvents() {
            this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        }

        async handleSubmit(e) {
            e.preventDefault();

            const formData = new FormData(this.form);
            const data = Object.fromEntries(formData);

            // Basic validation
            if (!this.validateForm(data)) return;

            this.setSubmitting(true);

            try {
                // Try to submit to Formspree
                if (this.isFormspreeConfigured()) {
                    await this.submitToFormspree(data);
                } else {
                    // Fallback to mailto
                    this.fallbackToMailto(data);
                }
            } catch (error) {
                console.error('Form submission error:', error);
                utils.showToast('Failed to send message. Please try again.', 'error');
            } finally {
                this.setSubmitting(false);
            }
        }

        validateForm(data) {
            const { name, email, subject, message } = data;

            if (!name.trim()) {
                utils.showToast('Please enter your name', 'error');
                return false;
            }

            if (!email.trim() || !this.isValidEmail(email)) {
                utils.showToast('Please enter a valid email address', 'error');
                return false;
            }

            if (!subject.trim()) {
                utils.showToast('Please enter a subject', 'error');
                return false;
            }

            if (!message.trim()) {
                utils.showToast('Please enter your message', 'error');
                return false;
            }

            return true;
        }

        isValidEmail(email) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return emailRegex.test(email);
        }

        isFormspreeConfigured() {
            return CONFIG.formspreeEndpoint &&
                   CONFIG.formspreeEndpoint !== 'https://formspree.io/f/your-form-id';
        }

        async submitToFormspree(data) {
            const response = await fetch(CONFIG.formspreeEndpoint, {
                method: 'POST',
                body: new FormData(this.form),
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                utils.showToast('Message sent successfully!', 'success');
                this.form.reset();
            } else {
                throw new Error('Formspree submission failed');
            }
        }

        fallbackToMailto(data) {
            const subject = encodeURIComponent(data.subject);
            const body = encodeURIComponent(
                `Name: ${data.name}\n` +
                `Email: ${data.email}\n\n` +
                `Message:\n${data.message}`
            );

            const mailtoLink = `mailto:contact@aashutoshmishra.dev?subject=${subject}&body=${body}`;

            // Show success message
            utils.showToast('Opening email client...', 'success');

            // Open email client after a short delay
            setTimeout(() => {
                window.location.href = mailtoLink;
                this.form.reset();
            }, 1000);
        }

        setSubmitting(isSubmitting) {
            if (!this.submitBtn) return;

            if (isSubmitting) {
                this.submitBtn.disabled = true;
                this.submitBtn.innerHTML = `
                    <svg class="spinner" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="12" cy="12" r="10"/>
                        <path d="M12 2a10 10 0 0 1 10 10"/>
                    </svg>
                    Sending...
                `;
            } else {
                this.submitBtn.disabled = false;
                this.submitBtn.textContent = this.originalBtnText;
            }
        }

        setupFallback() {
            // If Formspree is not configured, show a note to users
            if (!this.isFormspreeConfigured()) {
                const note = document.createElement('p');
                note.className = 'form-note';
                note.textContent = 'Note: Contact form will open your email client since external service is not configured.';
                note.style.fontSize = '0.875rem';
                note.style.color = 'var(--text-muted)';
                note.style.marginTop = '1rem';

                this.form.appendChild(note);
            }
        }
    }


    // ==============================================
    // ANIMATIONS & EFFECTS
    // ==============================================

    class AnimationManager {
        constructor() {
            this.animatedElements = {
                counters: document.querySelectorAll('.stat-number'),
                skillBars: document.querySelectorAll('.skill-progress'),
                cards: document.querySelectorAll('.project-card, .repo-card, .skill-item')
            };


            this.init();
        }


        init() {
            this.setupScrollAnimations();
            this.setupCounterAnimations();
            this.setupSkillBarAnimations();
            this.setupLoadAnimations();
        }

        setupScrollAnimations() {
            const observerOptions = {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            };

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animate-in');
                    }
                });
            }, observerOptions);

            // Observe elements for scroll animations
            Object.values(this.animatedElements).flat().forEach(element => {
                // Ensure element is a valid DOM element before observing
                if (element && element.nodeType === Node.ELEMENT_NODE) {
                    observer.observe(element);
                }
            });
        }

        setupCounterAnimations() {
            const counterObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting && !entry.target.hasAttribute('data-animated')) {
                        this.animateCounter(entry.target);
                        entry.target.setAttribute('data-animated', 'true');
                    }
                });
            }, { threshold: 0.5 });

            this.animatedElements.counters.forEach(counter => {
                if (counter && counter.nodeType === Node.ELEMENT_NODE) {
                    counterObserver.observe(counter);
                }
            });
        }

        animateCounter(element) {
            const target = parseInt(element.getAttribute('data-target'));
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;

            const timer = setInterval(() => {
                current += step;
                element.textContent = Math.floor(current);

                if (current >= target) {
                    element.textContent = target;
                    clearInterval(timer);
                }
            }, 16);
        }

        setupSkillBarAnimations() {
            const skillObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting && !entry.target.hasAttribute('data-animated')) {
                        const width = entry.target.getAttribute('data-width');
                        entry.target.style.width = width;
                        entry.target.setAttribute('data-animated', 'true');
                    }
                });
            }, { threshold: 0.3 });

            this.animatedElements.skillBars.forEach(bar => {
                if (bar && bar.nodeType === Node.ELEMENT_NODE) {
                    skillObserver.observe(bar);
                }
            });
        }

        setupLoadAnimations() {
            // Add CSS for animations
            const style = document.createElement('style');
            style.textContent = `
                .animate-in {
                    animation: fadeInUp 0.6s ease-out forwards;
                }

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

                .project-card, .repo-card, .skill-item {
                    opacity: 0;
                    transform: translateY(30px);
                    transition: opacity 0.6s ease, transform 0.6s ease;
                }

                .stat-number {
                    font-weight: 800;
                    color: var(--primary-color);
                }
            `;
            document.head.appendChild(style);
        }
    }

    // ==============================================
    // CLIPBOARD FUNCTIONALITY
    // ==============================================

    class ClipboardManager {
        constructor() {
            this.init();
        }

        init() {
            this.setupContactCopy();
        }

        setupContactCopy() {
            // Email copy
            const emailLinks = document.querySelectorAll('a[href^="mailto:"]');
            emailLinks.forEach(link => {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    const email = link.getAttribute('href').replace('mailto:', '');
                    utils.copyToClipboard(email);
                });
            });

            // Phone copy
            const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
            phoneLinks.forEach(link => {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    const phone = link.getAttribute('href').replace('tel:', '');
                    utils.copyToClipboard(phone);
                });
            });
        }
    }

    // ==============================================
    // INITIALIZATION
    // ==============================================

    class App {
        constructor() {
            this.components = [];
            this.init();
        }

        init() {
            // Wait for DOM to be ready
            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', () => this.initializeComponents());
            } else {
                this.initializeComponents();
            }
        }

        initializeComponents() {
            try {
                // Initialize all components
                this.components = [
                    new ThemeManager(),
                    new NavigationManager(),
                    new TypedTextManager(),
                    new ContactFormManager(),
                    new AnimationManager(),
                    new ClipboardManager()
                ];

                console.log('Portfolio initialized successfully');
            } catch (error) {
                console.error('Error initializing portfolio:', error);
            }
        }
    }

    // Start the application
    new App();

})();