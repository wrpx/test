const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

const elements = {
  navbar: $('.navbar'),
  heroImage: $('.hero-image'),
  logoBanner: $('.logo-banner'),
  newTitle: $('.new-section .section-title'),
  newImageWrapper: $('.new-section .section-image-wrapper'),
  newOverlay: $('.new-section .section-overlay'),
  bestsellerTitle: $('.bestseller-section .section-title'),
  bestsellerImageWrapper: $('.bestseller-section .section-image-wrapper'),
  bestsellerOverlay: $('.bestseller-section .section-overlay'),
  dropdownItem: $('.nav-item-dropdown'),
  dropdownOverlay: $('.dropdown-overlay'),
  dropdownMenu: $('.dropdown-menu'),
  inquiryForm: $('.inquiry-form'),
};

function setupDropdown() {
  const { dropdownItem, dropdownOverlay, dropdownMenu } = elements;
  if (!dropdownItem || !dropdownOverlay || !dropdownMenu) return;

  const positionDropdown = () => {
    const rect = dropdownItem.getBoundingClientRect();
    dropdownMenu.style.left = `${rect.left}px`;
    dropdownMenu.style.top = `${rect.bottom + 10}px`;
  };

  const openDropdown = () => {
    positionDropdown();
    dropdownOverlay.classList.add('active');
    dropdownMenu.classList.add('active');
  };

  const closeDropdown = () => {
    dropdownOverlay.classList.remove('active');
    dropdownMenu.classList.remove('active');
  };

  dropdownItem.addEventListener('mouseenter', openDropdown);

  dropdownItem.addEventListener('mouseleave', (event) => {
    if (!dropdownMenu.contains(event.relatedTarget)) {
      closeDropdown();
    }
  });

  dropdownMenu.addEventListener('mouseleave', (event) => {
    if (!dropdownItem.contains(event.relatedTarget)) {
      closeDropdown();
    }
  });

  window.addEventListener('resize', () => {
    if (dropdownMenu.classList.contains('active')) {
      positionDropdown();
    }
  });
}

function updateTitlePush(title, imageWrapper, logoBottom, state, titleBottomGap) {
  if (!title || !imageWrapper) return;

  const imageRect = imageWrapper.getBoundingClientRect();
  const imageTop = imageRect.top;
  const imageHeight = imageRect.height;
  const titleHeight = title.getBoundingClientRect().height;
  const titleTopBase = imageTop + (imageHeight - titleHeight) / 2;

  if (logoBottom > titleTopBase && imageTop < window.innerHeight) {
    const pushAmount = Math.max(0, logoBottom - titleTopBase);
    const maxPush = Math.max(0, (imageHeight - titleHeight) / 2 - titleBottomGap);
    const actualPush = Math.min(pushAmount, maxPush);

    state.lastPush = actualPush;
    title.style.transform = `translateY(${actualPush}px)`;
    title.style.transition = 'none';
    return;
  }

  if (state.lastPush > 0) {
    title.style.transform = 'translateY(0)';
    title.style.transition = 'transform 0.3s ease-out';
    state.lastPush = 0;
  }
}

function setupScrollEffects() {
  const {
    navbar,
    heroImage,
    logoBanner,
    newOverlay,
    bestsellerOverlay,
    newTitle,
    newImageWrapper,
    bestsellerTitle,
    bestsellerImageWrapper,
  } = elements;

  if (logoBanner) {
    if (newOverlay) newOverlay.style.zIndex = '998';
    if (bestsellerOverlay) bestsellerOverlay.style.zIndex = '998';
  }

  const titleBottomGap = 16;
  const newState = { lastPush: 0 };
  const bestsellerState = { lastPush: 0 };

  window.addEventListener(
    'scroll',
    () => {
      const scrolled = window.pageYOffset;

      if (navbar) {
        navbar.classList.toggle('scrolled', scrolled > 100);
      }

      if (heroImage && scrolled < window.innerHeight) {
        heroImage.style.transform = `translateY(${scrolled * 0.05}px)`;
      }

      if (!logoBanner) return;

      const logoBottom = logoBanner.getBoundingClientRect().bottom;

      updateTitlePush(newTitle, newImageWrapper, logoBottom, newState, titleBottomGap);
      updateTitlePush(
        bestsellerTitle,
        bestsellerImageWrapper,
        logoBottom,
        bestsellerState,
        titleBottomGap
      );
    },
    { passive: true }
  );
}

function setupFaqAccordion() {
  const faqItems = $$('.faq-item');
  if (!faqItems.length) return;

  faqItems.forEach((item) => {
    const question = $('.faq-question', item);
    if (!question) return;

    question.addEventListener('click', () => {
      faqItems.forEach((otherItem) => {
        if (otherItem !== item) {
          otherItem.classList.remove('active');
        }
      });
      item.classList.toggle('active');
    });
  });
}

function setupFaqTabs() {
  const faqTabs = $$('.faq-tab');
  if (!faqTabs.length) return;

  faqTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      faqTabs.forEach((otherTab) => otherTab.classList.remove('active'));
      tab.classList.add('active');
    });
  });
}

function setupCollectionReveal() {
  const collectionItems = $$('.collection-item');
  if (!collectionItems.length) return;

  const revealItem = (item) => {
    item.style.opacity = '1';
    item.style.transform = 'translateY(0)';
  };

  if (!('IntersectionObserver' in window)) {
    collectionItems.forEach(revealItem);
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          revealItem(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px',
    }
  );

  collectionItems.forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(30px)';
    item.style.transition = `all 0.6s ease ${index * 0.1}s`;
    observer.observe(item);
  });
}

function setupInquiryForm() {
  const { inquiryForm } = elements;
  if (!inquiryForm) return;

  inquiryForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(inquiryForm);
    console.log('Form submitted:', Object.fromEntries(formData));
    alert('Thank you for your inquiry! We will get back to you soon.');
    inquiryForm.reset();
  });
}

setupDropdown();
setupScrollEffects();
setupFaqAccordion();
setupFaqTabs();
setupCollectionReveal();
setupInquiryForm();
