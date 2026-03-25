/* =========================================
   SH Negócios Imobiliários - Script.js
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {

    /* 1. Header Scroll Effect */
    const header = document.getElementById('header');
    
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Init call
    
    if (document.body.classList.contains('legal-page')) {
        header.classList.add('scrolled');
        window.removeEventListener('scroll', handleScroll);
    }

    /* 2. Mobile Menu Toggle */
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');
    
    if (mobileBtn && navMenu) {
        mobileBtn.addEventListener('click', () => {
            mobileBtn.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu on link click
        navMenu.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                mobileBtn.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    /* 3. Intersection Observer for Scroll Animations */
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const animateObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-on-scroll').forEach(element => {
        animateObserver.observe(element);
    });

    /* 4. Cookie Consent Logic (Meta / LGPD Requirement) */
    const cookieBanner = document.getElementById('cookieBanner');
    const acceptCookiesBtn = document.getElementById('acceptCookies');
    
    if (cookieBanner && acceptCookiesBtn) {
        // Check if user already accepted
        const consent = localStorage.getItem('sh_cookie_consent');
        
        if (!consent) {
            // Delay banner slightly for better UX
            setTimeout(() => {
                cookieBanner.classList.add('show');
            }, 2000);
        }

        acceptCookiesBtn.addEventListener('click', () => {
            // Store consent
            localStorage.setItem('sh_cookie_consent', 'accepted');
            cookieBanner.classList.remove('show');
        });
    }


});
