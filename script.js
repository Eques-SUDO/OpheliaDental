// Ophelia Dental - Main JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize AOS (Animate on Scroll)
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: false,
        mirror: true,
        offset: 50
    });
    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const primaryMenu = document.querySelector('.primary-menu');
    
    if (menuToggle && primaryMenu) {
        menuToggle.addEventListener('click', function() {
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            primaryMenu.classList.toggle('active');
            this.classList.toggle('active');
            this.setAttribute('aria-expanded', !isExpanded);
        });
    }
    
    // Sticky Header
    const header = document.querySelector('.site-header');
    const scrollThreshold = 100;
    
    function handleScroll() {
        if (window.scrollY > scrollThreshold) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }
        
        // Update scroll progress bar
        updateScrollProgress();
    }
    
    window.addEventListener('scroll', handleScroll);
    
    // Mobile Submenu Toggle
    const menuItemsWithChildren = document.querySelectorAll('.menu-item-has-children');
    
    if (window.innerWidth <= 768) {
        menuItemsWithChildren.forEach(item => {
            const link = item.querySelector('a');
            const subMenu = item.querySelector('.sub-menu');
            
            link.addEventListener('click', function(e) {
                if (window.innerWidth <= 768) {
                    e.preventDefault();
                    subMenu.style.display = subMenu.style.display === 'block' ? 'none' : 'block';
                }
            });
        });
    }
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.main-navigation') && primaryMenu.classList.contains('active')) {
            primaryMenu.classList.remove('active');
            menuToggle.setAttribute('aria-expanded', 'false');
        }
    });
    
    // Dark Mode Toggle
    const darkModeToggle = document.getElementById('darkModeToggle');
    
    // Check for saved theme preference or respect OS preference
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
    const savedTheme = localStorage.getItem('theme');
    
    // Function to set theme
    function setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        
        // Update aria-label for accessibility
        if (darkModeToggle) {
            darkModeToggle.setAttribute('aria-label', 
                theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            );
        }
    }
    
    // Initialize theme based on saved preference or OS preference
    if (savedTheme === 'dark' || (!savedTheme && prefersDarkScheme.matches)) {
        setTheme('dark');
    } else {
        setTheme('light');
    }
    
    // Toggle dark mode
    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', () => {
            let currentTheme = document.documentElement.getAttribute('data-theme');
            let newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            // Add animation class
            document.documentElement.classList.add('theme-transition');
            
            // Set the new theme
            setTheme(newTheme);
            
            // Remove animation class after transition completes
            setTimeout(() => {
                document.documentElement.classList.remove('theme-transition');
            }, 500);
        });
    }
    
    // Listen for OS theme changes
    prefersDarkScheme.addEventListener('change', (e) => {
        if (!localStorage.getItem('theme')) {
            setTheme(e.matches ? 'dark' : 'light');
        }
    });
    
    // Scroll Progress Indicator
    const progressBar = document.getElementById('scrollProgressBar');
    
    function updateScrollProgress() {
        const windowScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (windowScroll / height) * 100;
        
        if (progressBar) {
            progressBar.style.width = scrolled + '%';
        }
    }
    
    // Initialize AOS animation library if included
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-in-out',
            once: true
        });
    }
    
    // Hero Section Animations
    // Animate count-up numbers
    const countElements = document.querySelectorAll('.count-up');
    
    if (countElements.length > 0) {
        const animateCount = (el) => {
            const target = parseInt(el.getAttribute('data-count'));
            const duration = 2000;
            const start = 0;
            const increment = target / (duration / 16);
            
            let current = start;
            const updateCount = () => {
                current += increment;
                if (current < target) {
                    if (Number.isInteger(target)) {
                        el.textContent = Math.ceil(current).toLocaleString();
                    } else {
                        el.textContent = current.toFixed(1);
                    }
                    requestAnimationFrame(updateCount);
                } else {
                    el.textContent = target.toLocaleString();
                    el.classList.add('animated');
                }
            };
            
            updateCount();
        };
        
        // Use Intersection Observer to trigger animations when elements are in view
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCount(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        countElements.forEach(el => {
            observer.observe(el);
        });
    }
    
    // Add parallax effect to hero elements
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        const mediaContainer = document.querySelector('.media-container');
        const floatingElements = document.querySelectorAll('.floating-element, .floating-badge, .floating-card');
        
        window.addEventListener('mousemove', (e) => {
            const x = e.clientX / window.innerWidth;
            const y = e.clientY / window.innerHeight;
            
            if (mediaContainer) {
                mediaContainer.style.transform = `perspective(1000px) rotateY(${(x - 0.5) * 5}deg) rotateX(${(y - 0.5) * -5}deg)`;
            }
            
            floatingElements.forEach(el => {
                const speed = el.classList.contains('floating-badge') ? 15 : 10;
                el.style.transform = `translateX(${(x - 0.5) * speed}px) translateY(${(y - 0.5) * speed}px) translateZ(30px)`;
            });
        });
    }
});