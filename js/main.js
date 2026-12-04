// ============================================
// Main JavaScript for Portfolio Website
// ============================================

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // Update copyright year
    updateCopyrightYear();
    
    // Initialize smooth scroll
    initSmoothScroll();
    
    // Initialize mobile navigation
    initMobileNav();
    
    // Initialize active navigation highlighting
    initActiveNavLinks();
});

// ============================================
// Update Copyright Year
// ============================================
function updateCopyrightYear() {
    const yearElement = document.getElementById('year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

// ============================================
// Smooth Scroll for Anchor Links
// ============================================
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if href is just "#"
            if (href === '#') {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
                return;
            }
            
            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                
                // Close mobile menu if open
                const navMenu = document.querySelector('.nav-menu');
                if (navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                }
                
                // Get navbar height for offset
                const navbar = document.querySelector('.navbar');
                const navbarHeight = navbar ? navbar.offsetHeight : 0;
                
                // Scroll to target with offset
                const targetPosition = target.getBoundingClientRect().top + window.scrollY - navbarHeight - 16;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ============================================
// Mobile Navigation Toggle
// ============================================
function initMobileNav() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle && navMenu) {
        const spans = navToggle.querySelectorAll('span');

        // Open/close the menu, animate the hamburger and keep aria-expanded in sync
        function setMenuOpen(open) {
            navMenu.classList.toggle('active', open);
            navToggle.setAttribute('aria-expanded', String(open));
            spans[0].style.transform = open ? 'rotate(45deg) translateY(10px)' : 'none';
            spans[1].style.opacity = open ? '0' : '1';
            spans[2].style.transform = open ? 'rotate(-45deg) translateY(-10px)' : 'none';
        }

        navToggle.addEventListener('click', function() {
            setMenuOpen(!navMenu.classList.contains('active'));
        });

        // Close menu when a link is chosen or when clicking outside
        navMenu.addEventListener('click', function(e) {
            if (e.target.closest('a')) setMenuOpen(false);
        });
        document.addEventListener('click', function(e) {
            if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
                setMenuOpen(false);
            }
        });
    }
}

// ============================================
// Active Navigation Link Highlighting
// ============================================
function initActiveNavLinks() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    const navbar = document.querySelector('.navbar');
    
    if (sections.length === 0 || navLinks.length === 0) return;
    
    window.addEventListener('scroll', function() {
        let current = '';
        const navbarHeight = navbar ? navbar.offsetHeight : 0;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            // Check if section is in viewport
            if (window.pageYOffset >= sectionTop - navbarHeight - 100) {
                current = section.getAttribute('id');
            }
        });
        
        // Remove active class from all links
        navLinks.forEach(link => {
            link.classList.remove('active');
            
            // Add active class to current section link
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// ============================================
// Add navbar shadow on scroll
// ============================================
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    navbar.classList.toggle('navbar--scrolled', window.scrollY > 0);
});
