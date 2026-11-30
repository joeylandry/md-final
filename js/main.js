// Mobile Navigation
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            const open = navMenu.classList.toggle('active');
            hamburger.classList.toggle('active', open);
            hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
    }

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (!hamburger || !navMenu) return;
            hamburger.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
            navMenu.classList.remove('active');
        });
    });

    // Video Filtering
    const filterButtons = document.querySelectorAll('.filter-btn');
    const videoCards = document.querySelectorAll('.video-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            const filter = this.getAttribute('data-filter');
            
            videoCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-category') === filter) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // Event Tabs
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // Remove active class from all buttons and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked button and corresponding content
            this.classList.add('active');
            document.getElementById(tabId).classList.add('active');
        });
    });
    
    // Dates remain optional; free-text field requires no extra handling

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Simple rotating gallery
    const belovedImages = [
        'beloved_images/20210626_145041_Original.JPG',
        'beloved_images/IMG_0463_Original.JPG',
        'beloved_images/IMG_20251101_183118712_MP~2_Original.JPG',
        'beloved_images/IMG_20251101_193739712_HDR_Original.JPG',
        'beloved_images/IMG_2920.jpeg',
        'beloved_images/IMG_2934.jpeg',
        'beloved_images/IMG_2941.jpeg',
        'beloved_images/IMG_2962.jpeg',
        'beloved_images/IMG_3010.jpeg',
        'beloved_images/IMG_3061.jpeg',
        'beloved_images/IMG_3120.jpeg',
        'beloved_images/IMG_3525.JPG',
        'beloved_images/IMG_3532.JPG',
        'beloved_images/IMG_4107.JPG',
        'beloved_images/IMG_7102_Original.JPG',
        'beloved_images/IMG_8797.jpeg',
        'beloved_images/PXL_20210626_035123431.MP~2_Original.jpg',
        'beloved_images/PXL_20210626_232008537.MP_Original.jpg',
        'beloved_images/PXL_20210626_232139665.MP_Original.JPG',
        'beloved_images/PXL_20210627_162842977_Original.JPG',
        'beloved_images/PXL_20210627_172225718.MP_Original.jpg',
        'beloved_images/PXL_20251101_233804099_Original.JPG',
        'beloved_images/PXL_20251101_234110411_Original.JPG',
        'beloved_images/PXL_20251102_014109026_Original.JPG'
    ];

    const belovedTeenImages = [
        'beloved_teen/IMG_0640.JPG',
        'beloved_teen/IMG_0693.JPG',
        'beloved_teen/IMG_0703.JPG',
        'beloved_teen/IMG_0706.JPG',
        'beloved_teen/IMG_3458.JPG',
        'beloved_teen/IMG_3512.JPG',
        'beloved_teen/IMG_3525.JPG',
        'beloved_teen/IMG_3532.JPG',
        'beloved_teen/IMG_3563.JPG',
        'beloved_teen/IMG_4107.JPG',
        'beloved_teen/IMG_4608.JPG',
        'beloved_teen/IMG_7347.jpeg',
        'beloved_teen/IMG_7351.jpeg',
        'beloved_teen/IMG_7571.jpeg',
        'beloved_teen/IMG_7572.jpeg',
        'beloved_teen/IMG_7573.jpeg',
        'beloved_teen/IMG_7576.jpeg',
        'beloved_teen/IMG_7600.jpeg',
        'beloved_teen/IMG_7612.jpg',
        'beloved_teen/IMG_8791.jpeg',
        'beloved_teen/IMG_8797.jpeg',
        'beloved_teen/IMG_9715.JPG'
    ];

    const belovedAdultImages = [
        'beloved_adult/20210625_202330_Original 2.JPG',
        'beloved_adult/20210625_202330_Original 3.JPG',
        'beloved_adult/20210625_202330_Original.JPG',
        'beloved_adult/20210626_145041_Original 2.JPG',
        'beloved_adult/20210626_145041_Original.JPG',
        'beloved_adult/IMG_0386.jpeg',
        'beloved_adult/IMG_0463_Original.JPG',
        'beloved_adult/IMG_20251101_193739712_HDR_Original.JPG',
        'beloved_adult/IMG_2923.jpeg',
        'beloved_adult/IMG_2934.jpeg',
        'beloved_adult/IMG_2941.jpeg',
        'beloved_adult/IMG_3027.jpeg',
        'beloved_adult/IMG_3112.jpeg',
        'beloved_adult/IMG_3121.jpeg',
        'beloved_adult/IMG_5416_Original.jpeg',
        'beloved_adult/PXL_20210626_232008537.MP_Original 2.jpg',
        'beloved_adult/PXL_20210626_232008537.MP_Original.jpg',
        'beloved_adult/PXL_20210626_232139665.MP_Original 2.JPG',
        'beloved_adult/PXL_20210626_232139665.MP_Original.JPG',
        'beloved_adult/PXL_20210627_162842977_Original.JPG',
        'beloved_adult/PXL_20210627_172225718.MP_Original.jpg',
        'beloved_adult/PXL_20251101_233804099_Original.JPG',
        'beloved_adult/PXL_20251101_234110411_Original.JPG'
    ];

    const galleryImageSets = {
        beloved_images: belovedImages,
        beloved_teen: belovedTeenImages,
        beloved_adult: belovedAdultImages
    };

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const galleries = document.querySelectorAll('[data-gallery-images], [data-gallery-folder]');
    galleries.forEach(gallery => {
        const baseImg = gallery.querySelector('img');
        let sources = [];

        if (gallery.dataset.galleryFolder && galleryImageSets[gallery.dataset.galleryFolder]) {
            sources = galleryImageSets[gallery.dataset.galleryFolder];
        } else if (gallery.dataset.galleryImages) {
            sources = gallery.dataset.galleryImages
                .split(',')
                .map(src => src.trim())
                .filter(Boolean);
        }

        if (!baseImg || sources.length < 1) return;

        const alt = baseImg.alt;
        const cssUrl = src => 'url("' + encodeURI(src).replace(/"/g, '%22') + '")';

        // Build two stacked slides (blurred backdrop + full photo) and crossfade between them
        const makeSlide = () => {
            const slide = document.createElement('div');
            slide.className = 'gallery-slide';
            const bg = document.createElement('div');
            bg.className = 'gallery-slide__bg';
            const img = document.createElement('img');
            img.alt = alt;
            img.decoding = 'async';
            slide.append(bg, img);
            gallery.appendChild(slide);
            return { slide, bg, img };
        };

        const slides = [makeSlide(), makeSlide()];
        let current = 0;
        let index = 0;

        const show = (slideObj, src, done) => {
            const { slide, bg, img } = slideObj;
            const onReady = () => {
                img.classList.toggle('is-portrait', img.naturalHeight > img.naturalWidth * 1.15);
                bg.style.backgroundImage = cssUrl(src);
                slide.classList.add('is-active');
                if (done) done();
            };
            img.onload = onReady;
            img.onerror = () => { if (done) done(); };
            img.src = src;
            if (img.complete && img.naturalWidth) {
                img.onload = null;
                onReady();
            }
        };

        show(slides[0], sources[0], () => baseImg.remove());

        if (sources.length < 2) return;

        // Preload helper
        const preload = src => { const i = new Image(); i.src = src; };
        preload(sources[1]);

        setInterval(() => {
            index = (index + 1) % sources.length;
            const next = slides[1 - current];
            const prev = slides[current];
            show(next, sources[index], () => {
                prev.slide.classList.remove('is-active');
            });
            current = 1 - current;
            preload(sources[(index + 1) % sources.length]);
        }, prefersReducedMotion ? 8000 : 5000);
    });

    // Highlight the current page in the navigation
    const currentPage = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
    document.querySelectorAll('.nav-link').forEach(link => {
        const target = (link.getAttribute('href') || '').toLowerCase();
        if (target === currentPage) {
            link.classList.add('active');
            link.setAttribute('aria-current', 'page');
        }
    });

    // Navbar style once the page is scrolled
    const navbar = document.querySelector('.navbar');
    const onScroll = () => {
        if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    // Close mobile menu with Escape
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && navMenu && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            if (hamburger) {
                hamburger.classList.remove('active');
                hamburger.setAttribute('aria-expanded', 'false');
            }
        }
    });

    // Gentle reveal-on-scroll
    const revealSelectors = [
        '.about-text', '.about-image', '.topics h2', '.topics-intro', '.topic-item',
        '.quotes h2', '.quote-card', '.section-quotes h3', '.beloved-intro h2',
        '.beloved-copy p', '.beloved-topics-card', '.beloved-intro > .container > p',
        '.video-card'
    ];
    const revealEls = document.querySelectorAll(revealSelectors.join(','));

    if ('IntersectionObserver' in window && !prefersReducedMotion) {
        const groups = new Map();
        revealEls.forEach(el => {
            el.classList.add('reveal');
            const parent = el.parentElement;
            const n = groups.get(parent) || 0;
            el.style.setProperty('--reveal-delay', Math.min(n * 0.08, 0.4) + 's');
            groups.set(parent, n + 1);
        });

        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

        revealEls.forEach(el => observer.observe(el));
    }
});
