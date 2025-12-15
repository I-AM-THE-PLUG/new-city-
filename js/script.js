// Banner Slider Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Banner Slider
    const bannerSlides = document.querySelectorAll('.banner-slide');
    const bannerDots = document.querySelectorAll('.dot');
    const bannerPrevBtn = document.querySelector('.banner-prev');
    const bannerNextBtn = document.querySelector('.banner-next');
    let currentBannerSlide = 0;
    let bannerInterval;

    // Function to show a specific banner slide
    function showBannerSlide(n) {
        // Hide all slides
        bannerSlides.forEach(slide => {
            slide.classList.remove('active');
        });
        
        // Remove active class from all dots
        bannerDots.forEach(dot => {
            dot.classList.remove('active');
        });
        
        // Calculate current slide index
        currentBannerSlide = (n + bannerSlides.length) % bannerSlides.length;
        
        // Show current slide and activate corresponding dot
        bannerSlides[currentBannerSlide].classList.add('active');
        bannerDots[currentBannerSlide].classList.add('active');
    }

    // Next banner slide function
    function nextBannerSlide() {
        showBannerSlide(currentBannerSlide + 1);
    }

    // Previous banner slide function
    function prevBannerSlide() {
        showBannerSlide(currentBannerSlide - 1);
    }

    // Start auto-sliding
    function startBannerAutoSlide() {
        bannerInterval = setInterval(nextBannerSlide, 5000);
    }

    // Stop auto-sliding
    function stopBannerAutoSlide() {
        clearInterval(bannerInterval);
    }

    // Event listeners for dots
    bannerDots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            stopBannerAutoSlide();
            showBannerSlide(index);
            startBannerAutoSlide();
        });
    });

    // Event listeners for arrows
    if (bannerPrevBtn) {
        bannerPrevBtn.addEventListener('click', () => {
            stopBannerAutoSlide();
            prevBannerSlide();
            startBannerAutoSlide();
        });
    }

    if (bannerNextBtn) {
        bannerNextBtn.addEventListener('click', () => {
            stopBannerAutoSlide();
            nextBannerSlide();
            startBannerAutoSlide();
        });
    }

    // Pause auto-slide on hover
    const banner = document.querySelector('.hero-banner');
    if (banner) {
        banner.addEventListener('mouseenter', stopBannerAutoSlide);
        banner.addEventListener('mouseleave', startBannerAutoSlide);
    }

    // Initialize banner
    if (bannerSlides.length > 0) {
        showBannerSlide(0);
        startBannerAutoSlide();
    }

    // Mobile menu functionality
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    
    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            // Change icon
            const icon = this.querySelector('i');
            if (icon.classList.contains('fa-bars')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });

        // Close menu when clicking on a link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                const icon = mobileMenuBtn.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            });
        });
    }

    // Language toggle functionality
    const langButtons = document.querySelectorAll('.lang-btn-float');
    
    function setActiveLanguage(lang) {
        // Update button states
        langButtons.forEach(btn => {
            if (btn.dataset.lang === lang) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
        
        // Update page content based on language
        updatePageContent(lang);
    }

    function updatePageContent(lang) {
        // Update page title
        const titles = {
            en: 'City Institute of Higher Learning',
            fr: 'Institut Supérieur de la Ville',
            zh: '城市高等学习学院',
            es: 'Instituto Superior de la Ciudad'
        };
        
        if (titles[lang]) {
            document.title = titles[lang];
        }
        
        // Update floating toggle tooltip
        const tooltips = {
            en: 'Language',
            fr: 'Langue',
            zh: '语言',
            es: 'Idioma'
        };
        
        const floatingToggle = document.getElementById('floatingLangToggle');
        if (floatingToggle && tooltips[lang]) {
            floatingToggle.setAttribute('data-label', tooltips[lang]);
        }
    }

    // Add click events to language buttons
    langButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.dataset.lang;
            setActiveLanguage(lang);
            
            // Store language preference
            localStorage.setItem('preferredLanguage', lang);
        });
    });

    // Load saved language preference
    const savedLang = localStorage.getItem('preferredLanguage') || 'en';
    setActiveLanguage(savedLang);

    // Image loading optimization
    function optimizeImageLoading() {
        const images = document.querySelectorAll('img');
        
        images.forEach(img => {
            // Add loading="lazy" for better performance
            if (!img.loading) {
                img.loading = 'lazy';
            }
            
            // Add error handling
            img.onerror = function() {
                console.warn('Image failed to load:', this.src);
                this.style.backgroundColor = '#f0f0f0';
                this.style.padding = '20px';
                this.style.textAlign = 'center';
                
                // Create fallback text
                const fallbackText = document.createElement('div');
                fallbackText.textContent = 'Image: ' + this.alt;
                fallbackText.style.color = '#666';
                fallbackText.style.fontSize = '14px';
                fallbackText.style.padding = '10px';
                
                this.parentNode.insertBefore(fallbackText, this.nextSibling);
            };
        });
    }

    // Run image optimization
    optimizeImageLoading();
    
    // Preload banner images for smoother transitions
    function preloadBannerImages() {
        const bannerImages = [
            'welcome-img.jpg',
            'explore-img.jpg', 
            'research-img.jpg',
            'join-community-img.jpg'
        ];
        
        bannerImages.forEach(src => {
            const img = new Image();
            img.src = src;
        });
    }
    
    // Preload images after page loads
    window.addEventListener('load', preloadBannerImages);
});