// ====================================
// DOM Elements
// ====================================
const navbar = document.querySelector('.navbar');
const heroImage = document.querySelector('.hero-image');
const logoBanner = document.querySelector('.logo-banner');
const newTitle = document.querySelector('.new-section .section-title');
const newImageWrapper = document.querySelector('.new-section .section-image-wrapper');
const newOverlay = document.querySelector('.new-section .section-overlay');
const bestsellerTitle = document.querySelector('.bestseller-section .section-title');
const bestsellerImageWrapper = document.querySelector('.bestseller-section .section-image-wrapper');
const bestsellerOverlay = document.querySelector('.bestseller-section .section-overlay');

// ====================================
// Dropdown Overlay & Menu
// ====================================
const dropdownItem = document.querySelector('.nav-item-dropdown');
const dropdownOverlay = document.querySelector('.dropdown-overlay');
const dropdownMenu = document.querySelector('.dropdown-menu');

if (dropdownItem && dropdownOverlay && dropdownMenu) {
    const positionDropdown = () => {
        const rect = dropdownItem.getBoundingClientRect();
        dropdownMenu.style.left = rect.left + 'px';
        dropdownMenu.style.top = (rect.bottom + 10) + 'px';
    };

    dropdownItem.addEventListener('mouseenter', () => {
        positionDropdown();
        dropdownOverlay.classList.add('active');
        dropdownMenu.classList.add('active');
    });

    dropdownItem.addEventListener('mouseleave', (e) => {
        if (!dropdownMenu.contains(e.relatedTarget)) {
            dropdownOverlay.classList.remove('active');
            dropdownMenu.classList.remove('active');
        }
    });

    dropdownMenu.addEventListener('mouseleave', (e) => {
        if (!dropdownItem.contains(e.relatedTarget)) {
            dropdownOverlay.classList.remove('active');
            dropdownMenu.classList.remove('active');
        }
    });

    window.addEventListener('resize', () => {
        if (dropdownMenu.classList.contains('active')) {
            positionDropdown();
        }
    });
}

// ====================================
// Unified Scroll Handler
// ====================================
if (logoBanner) {
    if (newOverlay) newOverlay.style.zIndex = '998';
    if (bestsellerOverlay) bestsellerOverlay.style.zIndex = '998';
}

let lastNewPush = 0;
let lastBestsellerPush = 0;
const titleBottomGap = 16;

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;

    // Navbar scroll effect
    if (scrolled > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Hero image parallax effect
    if (heroImage && scrolled < window.innerHeight) {
        heroImage.style.transform = `translateY(${scrolled * 0.05}px)`;
    }

    // Logo push effect
    if (logoBanner) {
        const logoRect = logoBanner.getBoundingClientRect();
        const logoBottom = logoRect.bottom;

        // Push NEW title
        if (newTitle && newImageWrapper) {
            const imageRect = newImageWrapper.getBoundingClientRect();
            const imageTop = imageRect.top;
            const imageHeight = imageRect.height;
            const titleHeight = newTitle.getBoundingClientRect().height;
            const titleTopBase = imageTop + ((imageHeight - titleHeight) / 2);

            if (logoBottom > titleTopBase && imageTop < window.innerHeight) {
                const pushAmount = Math.max(0, logoBottom - titleTopBase);
                const maxPush = Math.max(0, ((imageHeight - titleHeight) / 2) - titleBottomGap);
                const actualPush = Math.min(pushAmount, maxPush);

                lastNewPush = actualPush;
                newTitle.style.transform = `translateY(${actualPush}px)`;
                newTitle.style.transition = 'none';
            } else if (lastNewPush > 0) {
                newTitle.style.transform = 'translateY(0)';
                newTitle.style.transition = 'transform 0.3s ease-out';
                lastNewPush = 0;
            }
        }

        // Push BESTSELLER title
        if (bestsellerTitle && bestsellerImageWrapper) {
            const imageRect = bestsellerImageWrapper.getBoundingClientRect();
            const imageTop = imageRect.top;
            const imageHeight = imageRect.height;
            const titleHeight = bestsellerTitle.getBoundingClientRect().height;
            const titleTopBase = imageTop + ((imageHeight - titleHeight) / 2);

            if (logoBottom > titleTopBase && imageTop < window.innerHeight) {
                const pushAmount = Math.max(0, logoBottom - titleTopBase);
                const maxPush = Math.max(0, ((imageHeight - titleHeight) / 2) - titleBottomGap);
                const actualPush = Math.min(pushAmount, maxPush);

                lastBestsellerPush = actualPush;
                bestsellerTitle.style.transform = `translateY(${actualPush}px)`;
                bestsellerTitle.style.transition = 'none';
            } else if (lastBestsellerPush > 0) {
                bestsellerTitle.style.transform = 'translateY(0)';
                bestsellerTitle.style.transition = 'transform 0.3s ease-out';
                lastBestsellerPush = 0;
            }
        }
    }
});

// ====================================
// FAQ Accordion
// ====================================
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');

    question.addEventListener('click', () => {
        faqItems.forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.classList.remove('active');
            }
        });
        item.classList.toggle('active');
    });
});

// ====================================
// FAQ Tabs
// ====================================
const faqTabs = document.querySelectorAll('.faq-tab');

faqTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        faqTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
    });
});

// ====================================
// Scroll Animations
// ====================================
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
});

const collectionItems = document.querySelectorAll('.collection-item');
collectionItems.forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(30px)';
    item.style.transition = `all 0.6s ease ${index * 0.1}s`;
    observer.observe(item);
});

// ====================================
// Form Validation
// ====================================
const inquiryForm = document.querySelector('.inquiry-form');

if (inquiryForm) {
    inquiryForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(inquiryForm);
        console.log('Form submitted:', Object.fromEntries(formData));
        alert('Thank you for your inquiry! We will get back to you soon.');
        inquiryForm.reset();
    });
}
