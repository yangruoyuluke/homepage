// ===========================
// Marsmind - Main JavaScript
// ===========================

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all modules
    initNavigation();
    initSmoothScroll();
    initAnimations();
    initFormHandlers();
    initContactForm();
    initScrollEffects();
    initAccordion();
    initCTAButtons(); // Add CTA button handlers
    initMobileMenuButtons(); // Add mobile menu button handlers
    initLangDropdown(); // Initialize language dropdown
    
    // Initialize Why Marsmind if the function exists
    if (typeof initWhyMarsmind === 'function') {
        initWhyMarsmind();
    }

    // Initialize Language dropdown toggle handler
    function initLangDropdown(){
        const desktopMenu = document.querySelector('.nav-end .lang-menu');
        const mobileMenu = document.querySelector('.mobile-lang-menu');
        const allMenus = [desktopMenu, mobileMenu].filter(Boolean);
        if (allMenus.length === 0) return;

        function closeAll(){
            allMenus.forEach(m => m.classList.remove('open'));
            allMenus.forEach(m => {
                const btn = m.querySelector('.lang-toggle');
                if (btn) btn.setAttribute('aria-expanded', 'false');
            });
        }

        // Mark current language link as active
        const currentFile = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
        allMenus.forEach(menu => {
            const links = menu.querySelectorAll('.lang-dropdown a[href]');
            links.forEach(a => {
                const href = a.getAttribute('href').toLowerCase();
                if (href === currentFile) a.classList.add('active');
            });
        });

        // Desktop menu: hover support
        if (desktopMenu) {
            let hoverTimeout;
            
            // Mouse enter - show dropdown
            desktopMenu.addEventListener('mouseenter', () => {
                clearTimeout(hoverTimeout);
                desktopMenu.classList.add('open');
                const btn = desktopMenu.querySelector('.lang-toggle');
                if (btn) btn.setAttribute('aria-expanded', 'true');
            });
            
            // Mouse leave - hide dropdown with small delay
            desktopMenu.addEventListener('mouseleave', () => {
                hoverTimeout = setTimeout(() => {
                    desktopMenu.classList.remove('open');
                    const btn = desktopMenu.querySelector('.lang-toggle');
                    if (btn) btn.setAttribute('aria-expanded', 'false');
                }, 200);
            });
            
            // Click for backup/accessibility
            const desktopBtn = desktopMenu.querySelector('.lang-toggle');
            if (desktopBtn) {
                desktopBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const isOpen = desktopMenu.classList.contains('open');
                    if (!isOpen) {
                        desktopMenu.classList.add('open');
                        desktopBtn.setAttribute('aria-expanded', 'true');
                    } else {
                        desktopMenu.classList.remove('open');
                        desktopBtn.setAttribute('aria-expanded', 'false');
                    }
                });
            }
        }

        // Mobile menu: click only (no hover)
        if (mobileMenu) {
            const btn = mobileMenu.querySelector('.lang-toggle');
            const dropdown = mobileMenu.querySelector('.lang-dropdown');
            if (btn && dropdown) {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const isOpen = mobileMenu.classList.contains('open');
                    closeAll();
                    if (!isOpen) {
                        mobileMenu.classList.add('open');
                        btn.setAttribute('aria-expanded', 'true');
                    }
                });
            }
        }

        // Click outside to close
        document.addEventListener('click', (e) => {
            const target = e.target;
            const within = !!target.closest('.lang-menu, .mobile-lang-menu');
            if (!within) closeAll();
        });

        // ESC to close
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeAll();
        });

        // Close on scroll & when mobile nav closes
        window.addEventListener('scroll', closeAll, { passive: true });
        const mobileMenuEl = document.getElementById('mobileMenu');
        const observer = new MutationObserver(() => closeAll());
        if (mobileMenuEl) observer.observe(mobileMenuEl, { attributes: true, attributeFilter: ['class'] });
    }

});

// ===========================
// Navigation Module
// ===========================
function initNavigation() {
    const mobileToggle = document.getElementById('mobileToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    const navbar = document.querySelector('.navbar');
    
    // Mobile menu toggle
    if (mobileToggle && mobileMenu) {
        mobileToggle.addEventListener('click', function() {
            const isActive = mobileMenu.classList.contains('active');
            
            if (isActive) {
                // Close menu
                mobileMenu.classList.remove('active');
                document.body.classList.remove('mobile-menu-open');
                document.body.style.overflow = '';
                document.body.style.position = '';
                document.body.style.width = '';
                
                // Reset hamburger icon
                if (mobileToggle.querySelector('span:first-child')) {
                    mobileToggle.querySelector('span:first-child').style.transform = 'rotate(0) translateY(0)';
                }
                if (mobileToggle.querySelector('span:last-child')) {
                    mobileToggle.querySelector('span:last-child').style.transform = 'rotate(0) translateY(0)';
                }
            } else {
                // Open menu
                mobileMenu.classList.add('active');
                document.body.classList.add('mobile-menu-open');
                document.body.style.overflow = 'hidden';
                document.body.style.position = 'fixed';
                document.body.style.width = '100%';
                
                // Animate hamburger to X
                if (mobileToggle.querySelector('span:first-child')) {
                    mobileToggle.querySelector('span:first-child').style.transform = 'rotate(45deg) translateY(6px)';
                }
                if (mobileToggle.querySelector('span:last-child')) {
                    mobileToggle.querySelector('span:last-child').style.transform = 'rotate(-45deg) translateY(-6px)';
                }
            }
        });
    }
    
    // Close mobile menu when clicking on a link
    mobileLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (mobileMenu && mobileToggle) {
                // Close menu
                mobileMenu.classList.remove('active');
                document.body.classList.remove('mobile-menu-open');
                document.body.style.overflow = '';
                document.body.style.position = '';
                document.body.style.width = '';
                
                // Reset hamburger icon
                if (mobileToggle.querySelector('span:first-child')) {
                    mobileToggle.querySelector('span:first-child').style.transform = 'rotate(0) translateY(0)';
                }
                if (mobileToggle.querySelector('span:last-child')) {
                    mobileToggle.querySelector('span:last-child').style.transform = 'rotate(0) translateY(0)';
                }
            }
        });
    });
    
    // Navbar scroll effects
    let lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', function() {
        const currentScrollY = window.scrollY;
        
        // Add/remove scrolled class
        if (currentScrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScrollY = currentScrollY;
    });
    
    // Active link highlighting based on scroll position
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
}

// ===========================
// Smooth Scrolling
// ===========================
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                const headerOffset = 80;
                const elementPosition = targetSection.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===========================
// Simple Visibility Check (No Animations)
// ===========================
function initAnimations() {
    // Removed all animations - keeping function for compatibility
}

// ===========================
// Form Handlers
// ===========================
function initFormHandlers() {
    // Demo button handlers
    const demoButtons = document.querySelectorAll('.btn-demo, .btn-nav-primary, [data-action="demo"]');
    demoButtons.forEach(button => {
        if (button && button.textContent.toLowerCase().includes('demo')) {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                showDemoModal();
            });
        }
    });
    
    // Start Free Trial buttons
    const trialButtons = document.querySelectorAll('.btn-primary, [data-action="trial"]');
    trialButtons.forEach(button => {
        if (button && button.textContent.toLowerCase().includes('trial')) {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                showTrialModal();
            });
        }
    });
    
    // Login button
    const loginButton = document.querySelector('.btn-login');
    if (loginButton) {
        loginButton.addEventListener('click', function(e) {
            e.preventDefault();
            // Redirect to login page or show login modal
            window.location.href = '#login';
        });
    }
}

// ===========================
// Contact Form (RESTful Table API)
// ===========================
function initContactForm() {
    const form = document.getElementById('contactForm');
    const statusEl = document.getElementById('contactStatus');
    const submitBtn = document.getElementById('contactSubmit');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (statusEl) statusEl.textContent = 'Sending...';
        if (submitBtn) submitBtn.disabled = true;
        try {
            const payload = {
                name: form.name.value.trim(),
                email: form.email.value.trim(),
                subject: form.subject.value.trim(),
                message: form.message.value.trim(),
                consent: true
            };
            if (!payload.name || !payload.email) {
                throw new Error('请填写姓名和邮箱');
            }
            const res = await fetch('tables/contact_messages', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            if (!res.ok) throw new Error('提交失败，请稍后再试');
            await res.json();
            if (statusEl) {
                statusEl.classList.remove('error');
                statusEl.classList.add('success');
                statusEl.textContent = '已发送，我们会尽快联系您！';
            }
            form.reset();
        } catch (err) {
            if (statusEl) {
                statusEl.classList.remove('success');
                statusEl.classList.add('error');
                statusEl.textContent = err.message || '发送失败，请稍后再试';
            }
        } finally {
            if (submitBtn) submitBtn.disabled = false;
        }
    });
}

// ===========================
// Scroll Effects
// ===========================
function initScrollEffects() {
    // Removed all scroll animations
    // Only keeping navbar scroll behavior
    const navbar = document.querySelector('.navbar');
    const backToTopBtn = document.getElementById('backToTop');
    
    window.addEventListener('scroll', function() {
        const currentScrollY = window.scrollY;
        
        // Add/remove scrolled class for navbar styling
        if (currentScrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Show/hide back to top button
        if (backToTopBtn) {
            if (currentScrollY > 300) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        }
    });
    
    // Back to top button click handler
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', function() {
            const heroSection = document.getElementById('home');
            if (heroSection) {
                heroSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            } else {
                // Fallback: scroll to top of page
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            }
        });
    }
}

// ===========================
// Modal Functions
// ===========================
function showDemoModal() {
    // Create modal HTML
    const modalHTML = `
        <div class="modal" id="demoModal">
            <div class="modal-content">
                <span class="modal-close">&times;</span>
                <h2>Schedule a Demo</h2>
                <p>See Marsmind in action with a personalized demo</p>
                <form id="demoForm">
                    <input type="text" placeholder="Your Name" required>
                    <input type="email" placeholder="Email Address" required>
                    <input type="text" placeholder="Company Name" required>
                    <input type="tel" placeholder="Phone Number">
                    <select required>
                        <option value="">Select Company Size</option>
                        <option value="1-10">1-10 employees</option>
                        <option value="11-50">11-50 employees</option>
                        <option value="51-200">51-200 employees</option>
                        <option value="201-500">201-500 employees</option>
                        <option value="500+">500+ employees</option>
                    </select>
                    <textarea placeholder="Tell us about your needs" rows="4"></textarea>
                    <button type="submit" class="btn-primary">Schedule Demo</button>
                </form>
            </div>
        </div>
    `;
    
    // Add modal to body
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    // Add modal styles
    addModalStyles();
    
    // Show modal
    const modal = document.getElementById('demoModal');
    setTimeout(() => modal.classList.add('show'), 10);
    
    // Handle close
    const closeBtn = modal.querySelector('.modal-close');
    closeBtn.addEventListener('click', () => closeModal(modal));
    
    // Handle form submission
    const form = document.getElementById('demoForm');
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Thank you! We\'ll contact you within 24 hours to schedule your demo.');
        closeModal(modal);
    });
}

function showTrialModal() {
    // Create modal HTML
    const modalHTML = `
        <div class="modal" id="trialModal">
            <div class="modal-content">
                <span class="modal-close">&times;</span>
                <h2>Start Your Free Trial</h2>
                <p>14 days free • No credit card required • Cancel anytime</p>
                <form id="trialForm">
                    <input type="text" placeholder="Your Name" required>
                    <input type="email" placeholder="Email Address" required>
                    <input type="password" placeholder="Create Password" required>
                    <input type="text" placeholder="Company Name" required>
                    <button type="submit" class="btn-primary">Start Free Trial</button>
                    <p class="form-note">
                        By signing up, you agree to our Terms of Service and Privacy Policy
                    </p>
                </form>
            </div>
        </div>
    `;
    
    // Add modal to body
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    // Add modal styles
    addModalStyles();
    
    // Show modal
    const modal = document.getElementById('trialModal');
    setTimeout(() => modal.classList.add('show'), 10);
    
    // Handle close
    const closeBtn = modal.querySelector('.modal-close');
    closeBtn.addEventListener('click', () => closeModal(modal));
    
    // Handle form submission
    const form = document.getElementById('trialForm');
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Welcome to Marsmind! Check your email to complete setup.');
        closeModal(modal);
    });
}

function closeModal(modal) {
    modal.classList.remove('show');
    setTimeout(() => modal.remove(), 300);
}

// ===========================
// CTA Button Handlers
// ===========================
function initCTAButtons() {
    // Hero section buttons, navigation "Get Started" buttons, and Call to Action pill button
    const ctaButtons = document.querySelectorAll('.btn-hero-primary, .btn-nav-primary, .btn-mobile-primary, .cta-pill-button');
    
    ctaButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            // Scroll to CTA section (Ready to Accelerate Your Business?)
            const ctaSection = document.getElementById('cta');
            if (ctaSection) {
                ctaSection.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

function addModalStyles() {
    if (document.getElementById('modalStyles')) return;
    
    const styles = `
        <style id="modalStyles">
            .modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.5);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 9999;
                opacity: 0;
                transition: opacity 0.3s ease;
            }
            
            .modal.show {
                opacity: 1;
            }
            
            .modal-content {
                background: white;
                border-radius: 16px;
                padding: 2rem;
                max-width: 500px;
                width: 90%;
                max-height: 90vh;
                overflow-y: auto;
                position: relative;
                transform: scale(0.9);
                transition: transform 0.3s ease;
            }
            
            .modal.show .modal-content {
                transform: scale(1);
            }
            
            .modal-close {
                position: absolute;
                top: 1rem;
                right: 1rem;
                font-size: 2rem;
                cursor: pointer;
                color: #6B7280;
                transition: color 0.3s ease;
            }
            
            .modal-close:hover {
                color: #1F2937;
            }
            
            .modal h2 {
                margin-bottom: 0.5rem;
                color: #1F2937;
            }
            
            .modal p {
                margin-bottom: 1.5rem;
                color: #6B7280;
            }
            
            .modal form {
                display: flex;
                flex-direction: column;
                gap: 1rem;
            }
            
            .modal input,
            .modal select,
            .modal textarea {
                padding: 0.75rem 1rem;
                border: 2px solid #E5E7EB;
                border-radius: 8px;
                font-size: 1rem;
                transition: border-color 0.3s ease;
            }
            
            .modal input:focus,
            .modal select:focus,
            .modal textarea:focus {
                outline: none;
                border-color: #2563EB;
            }
            
            .modal button {
                margin-top: 0.5rem;
            }
            
            .form-note {
                text-align: center;
                font-size: 0.875rem;
                color: #9CA3AF;
                margin-top: 1rem;
            }
        </style>
    `;
    
    document.head.insertAdjacentHTML('beforeend', styles);
}

// ===========================
// Helper function for button text matching
// ===========================
HTMLElement.prototype.contains = function(text) {
    return this.textContent.includes(text);
};

// ===========================
// Page Load Initialization (No Animations)
// ===========================
window.addEventListener('load', function() {
    // Page is loaded - no animations needed
});

// ===========================
// Add hover effects for interactive elements
// ===========================
document.addEventListener('DOMContentLoaded', function() {
    // Add ripple effect to buttons
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
});

// ===========================
// CTA Background Generator
// ===========================
function generateCTABackground() {
    const ctaBackground = document.getElementById('cta-background');
    if (!ctaBackground) return;
    
    // Clear existing content
    ctaBackground.innerHTML = '';
    
    // Set background to a neutral light color
    ctaBackground.style.backgroundColor = '#F8FAFC';
    
    // Define light blue colors for small circles
    const lightBlueColors = [
        '#FAFBFC',  // Almost white with hint of blue
        '#F9FAFC',  // Extremely light blue
        '#F8FAFC',  // Very light gray-blue
        '#F7F9FB',  // Light ice blue
        '#F6F8FA',  // Soft white-blue
        '#F5F7FA',  // Pale blue-white
        '#F3F6F9',  // Ultra light slate
        '#F1F5F9',  // Very light slate
        '#EFF4F8',  // Light sky white
        '#EDF3F8',  // Misty blue
        '#EBF1F7',  // Cloud blue
        '#E8EFF6',  // Fog blue
        '#E5ECF5',  // Winter sky
        '#E2E8F0',  // Light slate
        '#DEE6EF',  // Soft slate
        '#DAE3ED',  // Pale slate
        '#D6E0EB',  // Light steel
        '#D2DDE9',  // Mist gray-blue
        '#CBD5E1',  // Slate 300
        '#E0F2FE',  // Sky 100
        '#D8EDFD',  // Sky 125
        '#D1E7FD',  // Sky 150
        '#C9E2FC',  // Sky 175
        '#BAE6FD',  // Sky 200
        '#B2E1FC',  // Sky 225
        '#A8DEFC',  // Sky 250
        '#DBEAFE',  // Blue 100
        '#D3E5FE',  // Blue 125
        '#CCDFFE',  // Blue 150
        '#C4DAFE',  // Blue 175
        '#BFDBFE',  // Blue 200
        '#B8D6FD',  // Blue 225
        '#B0D4FD',  // Blue 250
        '#A5B4C4',  // Grayish blue
        '#9CADC2',  // Soft gray-blue
        '#94A3B8'   // Slate blue
    ];
    
    // Define deep blue colors for large circles
    const deepBlueColors = [
        '#1E3A8A',  // Navy blue
        '#1E40AF',  // Indigo blue
        '#1D4ED8',  // Royal blue
        '#2563EB',  // Bright blue
        '#3B82F6',  // Sky blue
        '#2C5282',  // Steel blue
        '#075985',  // Ocean blue
        '#0C4A6E',  // Deep ocean
        '#164E63',  // Teal blue
        '#0E4166',  // Midnight blue
        '#003366',  // Dark navy
        '#00264D',  // Deep navy
        '#001A33',  // Very dark blue
        '#1A365D',  // Slate navy
        '#153E75',  // Prussian blue
        '#0F3A5F',  // Deep sea
        '#0D3868',  // Sapphire
        '#1B4F72',  // Dark steel
        '#21618C',  // Lapis blue
        '#2874A6',  // Ocean depth
    ];
    
    const containerWidth = ctaBackground.offsetWidth;
    const containerHeight = ctaBackground.offsetHeight;
    
    // Generate 520 large circles FIRST (96px diameter) with deep blue colors - BOTTOM LAYER
    for (let i = 0; i < 520; i++) {
        const largeCircle = document.createElement('div');
        largeCircle.className = 'cta-circle-large';
        
        // Random position - allow circles to extend beyond edges
        const x = Math.random() * containerWidth - 48;  // Allow half circle (48px) to go outside
        const y = Math.random() * containerHeight - 48;  // Allow half circle to go outside
        largeCircle.style.left = x + 'px';
        largeCircle.style.top = y + 'px';
        
        // Random deep blue color
        const randomDeepBlue = deepBlueColors[Math.floor(Math.random() * deepBlueColors.length)];
        largeCircle.style.backgroundColor = randomDeepBlue;
        
        // Add some opacity for overlapping effect
        largeCircle.style.opacity = '0.7';
        
        ctaBackground.appendChild(largeCircle);
    }
    
    // Generate 360 small circles SECOND (36px diameter) with light blue colors - TOP LAYER
    for (let i = 0; i < 360; i++) {
        const smallCircle = document.createElement('div');
        smallCircle.className = 'cta-circle-small';
        
        // Random position - allow circles to extend beyond edges
        const x = Math.random() * containerWidth - 18;  // Allow half circle (18px) to go outside
        const y = Math.random() * containerHeight - 18;  // Allow half circle to go outside
        smallCircle.style.left = x + 'px';
        smallCircle.style.top = y + 'px';
        
        // Random light blue color
        const randomLightBlue = lightBlueColors[Math.floor(Math.random() * lightBlueColors.length)];
        smallCircle.style.backgroundColor = randomLightBlue;
        
        ctaBackground.appendChild(smallCircle);
    }
}

// Helper function to convert hex to RGB
function hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
    } : { r: 0, g: 0, b: 0 };
}

// Initialize CTA background on DOM load
document.addEventListener('DOMContentLoaded', function() {
    generateCTABackground();
    
    // Also regenerate when images are loaded
    const paintingImage = document.getElementById('painting-image');
    if (paintingImage) {
        paintingImage.addEventListener('load', generateCTABackground);
    }
});

// Regenerate on window resize (debounced)
let resizeTimeout;
window.addEventListener('resize', function() {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(generateCTABackground, 250);
});

// Add modern animation styles
const modernStyles = `
    <style>
        /* Navbar scroll effect */
        .navbar.scrolled {
            padding: var(--spacing-sm) 0;
            background: transparent;
        }
        
        /* No reveal animations */
        
        /* Button hover effects */
        button {
            position: relative;
            overflow: hidden;
        }
        
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.5);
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

        
        /* Smooth transitions */
        * {
            transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
        }
    </style>
`;

document.head.insertAdjacentHTML('beforeend', modernStyles);

// ===========================
// Mobile Menu Buttons
// ===========================
function initMobileMenuButtons() {
    const mobileButtons = document.querySelectorAll('.btn-mobile-ghost, .btn-mobile-primary');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileToggle = document.getElementById('mobileToggle');
    
    mobileButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Close mobile menu when any button is clicked
            if (mobileMenu && mobileToggle) {
                mobileMenu.classList.remove('active');
                document.body.classList.remove('mobile-menu-open');
                document.body.style.overflow = '';
                document.body.style.position = '';
                document.body.style.width = '';
                
                // Reset hamburger icon
                if (mobileToggle.querySelector('span:first-child')) {
                    mobileToggle.querySelector('span:first-child').style.transform = 'rotate(0) translateY(0)';
                }
                if (mobileToggle.querySelector('span:last-child')) {
                    mobileToggle.querySelector('span:last-child').style.transform = 'rotate(0) translateY(0)';
                }
            }
            
            // Handle button-specific actions
            if (button.classList.contains('btn-mobile-primary')) {
                // Navigate to CTA section for "Get Started" button
                const ctaSection = document.getElementById('cta');
                if (ctaSection) {
                    setTimeout(() => {
                        ctaSection.scrollIntoView({ 
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }, 300); // Small delay to let menu close first
                }
            }
        });
    });
}