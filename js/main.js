// Mobile Navigation
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    const navbarEl = document.querySelector('.navbar');

    if (hamburger && navMenu && navbarEl) {
        const backdrop = document.createElement('div');
        backdrop.className = 'nav-backdrop';
        navbarEl.appendChild(backdrop);

        const isMobile = () => window.getComputedStyle(hamburger).display !== 'none';
        const isOpen = () => navMenu.classList.contains('active');

        const setMenu = open => {
            navMenu.classList.toggle('active', open);
            hamburger.classList.toggle('active', open);
            hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
            document.documentElement.classList.toggle('menu-open', open);
        };

        hamburger.addEventListener('click', () => setMenu(!isOpen()));
        backdrop.addEventListener('click', () => setMenu(false));
        navMenu.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => setMenu(false));
        });
        document.addEventListener('keydown', e => {
            if (e.key === 'Escape' && isOpen()) setMenu(false);
        });
        window.addEventListener('resize', () => {
            if (isOpen() && !isMobile()) setMenu(false);
        });

        // Swipe in from the right edge to open, swipe right to close
        const EDGE = 60;
        let swipe = null;

        const endSwipe = commit => {
            if (!swipe) return;
            const { active, open, dx, time } = swipe;
            const width = navMenu.offsetWidth;
            swipe = null;
            if (!active) return;
            navbarEl.classList.remove('menu-dragging');
            navMenu.style.transform = '';
            backdrop.style.opacity = '';
            const travel = open ? dx : -dx;
            const flick = travel > 30 && performance.now() - time < 250;
            if (commit && (flick || travel > width * 0.35)) setMenu(!open);
        };

        document.addEventListener('touchstart', e => {
            if (e.touches.length > 1) { endSwipe(false); return; }
            if (!isMobile()) return;
            const t = e.touches[0];
            const open = isOpen();
            if (!open && (t.clientX < window.innerWidth - EDGE || e.target.closest('.about-gallery'))) return;
            swipe = { x: t.clientX, y: t.clientY, dx: 0, time: performance.now(), open, active: false };
        }, { passive: true });

        document.addEventListener('touchmove', e => {
            if (!swipe) return;
            const t = e.touches[0];
            const dx = t.clientX - swipe.x;
            const dy = t.clientY - swipe.y;
            if (!swipe.active) {
                if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
                const rightWay = swipe.open ? dx > 0 : dx < 0;
                if (!rightWay || Math.abs(dx) <= Math.abs(dy)) { swipe = null; return; }
                swipe.active = true;
                navbarEl.classList.add('menu-dragging');
            }
            if (e.cancelable) e.preventDefault();
            swipe.dx = dx;
            const width = navMenu.offsetWidth;
            const offset = Math.min(width, Math.max(0, swipe.open ? dx : width + dx));
            navMenu.style.transform = 'translateX(' + offset + 'px)';
            backdrop.style.opacity = 1 - offset / width;
        }, { passive: false });

        document.addEventListener('touchend', () => endSwipe(true));
        document.addEventListener('touchcancel', () => endSwipe(false));
    }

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

    // Anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ block: 'start' });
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

        // Build two stacked slides (blurred backdrop + full photo) to crossfade or swipe between
        const makeSlide = () => {
            const slide = document.createElement('div');
            slide.className = 'gallery-slide';
            const bg = document.createElement('div');
            bg.className = 'gallery-slide__bg';
            const img = document.createElement('img');
            img.alt = alt;
            img.decoding = 'async';
            img.draggable = false;
            slide.append(bg, img);
            gallery.appendChild(slide);
            return { slide, bg, img };
        };

        const slides = [makeSlide(), makeSlide()];
        const wrap = i => (i + sources.length) % sources.length;
        const preload = src => { const i = new Image(); i.src = src; };
        let current = 0;
        let index = 0;
        let changeId = 0; // bumped to cancel an automatic change that is still loading

        // Put a photo on a slide; calls done once it can be shown
        const load = (slideObj, src, done) => {
            const { bg, img } = slideObj;
            const onReady = () => {
                img.onload = img.onerror = null;
                img.classList.toggle('is-portrait', img.naturalHeight > img.naturalWidth * 1.15);
                if (done) done();
            };
            img.onload = onReady;
            img.onerror = onReady;
            if (slideObj.src !== src) {
                slideObj.src = src;
                bg.style.backgroundImage = cssUrl(src);
                img.src = src;
            }
            if (img.complete && img.naturalWidth) onReady();
        };

        const makeCurrent = newIndex => {
            slides[1 - current].slide.classList.add('is-active');
            slides[current].slide.classList.remove('is-active');
            current = 1 - current;
            index = newIndex;
            preload(sources[wrap(index + 1)]);
            preload(sources[wrap(index - 1)]);
        };

        load(slides[0], sources[0], () => {
            slides[0].slide.classList.add('is-active');
            baseImg.remove();
        });

        if (sources.length < 2) return;

        preload(sources[1]);
        preload(sources[wrap(-1)]);

        // Automatic crossfade, restarted after every swipe
        let timer;
        const stopTimer = () => clearInterval(timer);
        const startTimer = () => {
            stopTimer();
            timer = setInterval(() => {
                const id = ++changeId;
                const target = wrap(index + 1);
                load(slides[1 - current], sources[target], () => {
                    if (id === changeId) makeCurrent(target);
                });
            }, prefersReducedMotion ? 8000 : 5000);
        };
        startTimer();

        // Swipe (touch) or drag (mouse) between photos
        let drag = null;
        let settling = false;

        const place = (dx, dir) => {
            slides[current].slide.style.transform = 'translateX(' + dx + 'px)';
            slides[1 - current].slide.style.transform =
                'translateX(' + (dx + dir * gallery.clientWidth) + 'px)';
        };

        gallery.classList.add('is-swipeable');

        gallery.addEventListener('pointerdown', e => {
            if (drag || settling || !e.isPrimary || e.button !== 0) return;
            drag = { id: e.pointerId, x: e.clientX, y: e.clientY, time: e.timeStamp, dx: 0, dir: 0 };
        });

        gallery.addEventListener('pointermove', e => {
            if (!drag || e.pointerId !== drag.id) return;
            drag.dx = e.clientX - drag.x;
            if (!drag.dir) {
                const dy = Math.abs(e.clientY - drag.y);
                if (Math.abs(drag.dx) < 8 || Math.abs(drag.dx) < dy) return;
                changeId++;
                stopTimer();
                gallery.setPointerCapture(e.pointerId);
                gallery.classList.add('is-dragging');
            }
            const dir = drag.dx < 0 ? 1 : -1;
            if (dir !== drag.dir) {
                drag.dir = dir;
                load(slides[1 - current], sources[wrap(index + dir)]);
            }
            place(drag.dx, dir);
        });

        const endDrag = e => {
            if (!drag || e.pointerId !== drag.id) return;
            const { dx, dir, time } = drag;
            drag = null;
            if (!dir) return;

            const width = gallery.clientWidth;
            const flick = Math.abs(dx) > 24 && e.timeStamp - time < 250;
            const commit = e.type === 'pointerup' && (flick || Math.abs(dx) > width * 0.2);

            settling = true;
            gallery.classList.add('is-settling');
            place(commit ? -dir * width : 0, dir);

            setTimeout(() => {
                gallery.classList.remove('is-settling');
                if (commit) makeCurrent(wrap(index + dir));
                slides.forEach(s => { s.slide.style.transform = ''; });
                void gallery.offsetWidth; // apply without animating
                gallery.classList.remove('is-dragging');
                settling = false;
                startTimer();
            }, prefersReducedMotion ? 0 : 300);
        };
        gallery.addEventListener('pointerup', endDrag);
        gallery.addEventListener('pointercancel', endDrag);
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
});
