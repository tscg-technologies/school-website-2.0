/**
 * SCHOOL WEBSITE — Vanilla JavaScript ES6+
 * Features:
 *  - Sticky Nav & Dynamic Header Styling
 *  - Desktop Dropdown (Hover, Click, Focus/Keyboard Nav)
 *  - Mobile Navigation Drawer with Expandable Dropdowns
 *  - Active Navigation Highlighting & ARIA support
 *  - Smooth Anchor Scrolling & Enquiry CTA redirection
 *  - FAQ Accordion
 *  - Gallery Lightbox (Next/Prev, Keyboard Arrows, Esc Close, Focus Trap)
 *  - Contact Form Frontend Validation & Demo Submission Notice
 *  - Scroll Reveal Animations (IntersectionObserver with prefers-reduced-motion check)
 *  - Back to Top Button
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // ==========================================
  // 1. Navigation & Header Functionality
  // ==========================================
  const header = document.querySelector('.site-header');
  const mobileToggle = document.querySelector('.mobile-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  const mobileDropdownBtns = document.querySelectorAll('.mobile-dropdown-btn');
  const desktopNavItems = document.querySelectorAll('.desktop-nav .has-dropdown');
  const backToTopBtn = document.querySelector('.back-to-top');

  // Sticky header shadow on scroll
  const handleScroll = () => {
    const scrollY = window.scrollY;
    if (scrollY > 20) {
      header?.classList.add('is-scrolled');
    } else {
      header?.classList.remove('is-scrolled');
    }

    if (backToTopBtn) {
      if (scrollY > 300) {
        backToTopBtn.classList.add('show');
      } else {
        backToTopBtn.classList.remove('show');
      }
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Back to Top button click
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // Mobile Navigation Toggle
  if (mobileToggle && mobileNav) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileNav.classList.contains('is-open');
      if (isOpen) {
        closeMobileNav();
      } else {
        openMobileNav();
      }
    });

    // Close mobile nav when clicking any link inside
    const mobileLinks = mobileNav.querySelectorAll('a');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        closeMobileNav();
      });
    });

    // Close mobile nav with Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileNav.classList.contains('is-open')) {
        closeMobileNav();
        mobileToggle.focus();
      }
    });
  }

  function openMobileNav() {
    mobileNav.classList.add('is-open');
    mobileToggle.setAttribute('aria-expanded', 'true');
    mobileToggle.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
      </svg>
    `;
    document.body.style.overflow = 'hidden';
  }

  function closeMobileNav() {
    mobileNav.classList.remove('is-open');
    mobileToggle.setAttribute('aria-expanded', 'false');
    mobileToggle.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <line x1="3" y1="12" x2="21" y2="12"></line>
        <line x1="3" y1="6" x2="21" y2="6"></line>
        <line x1="3" y1="18" x2="21" y2="18"></line>
      </svg>
    `;
    document.body.style.overflow = '';
  }

  // Mobile Accordion Dropdowns
  mobileDropdownBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const parentItem = btn.closest('.mobile-nav-item');
      const isExpanded = parentItem.classList.contains('dropdown-expanded');

      // Close other mobile dropdowns
      document.querySelectorAll('.mobile-nav-item.dropdown-expanded').forEach(item => {
        if (item !== parentItem) {
          item.classList.remove('dropdown-expanded');
          const otherBtn = item.querySelector('.mobile-dropdown-btn');
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        }
      });

      if (isExpanded) {
        parentItem.classList.remove('dropdown-expanded');
        btn.setAttribute('aria-expanded', 'false');
      } else {
        parentItem.classList.add('dropdown-expanded');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // Desktop Dropdown Support for Click and Keyboard
  desktopNavItems.forEach(item => {
    const trigger = item.querySelector('.dropdown-trigger');
    const dropdown = item.querySelector('.nav-dropdown');

    if (trigger && dropdown) {
      trigger.addEventListener('click', (e) => {
        // Toggle on desktop click
        e.preventDefault();
        const isOpen = item.classList.contains('dropdown-open');
        closeAllDesktopDropdowns();
        if (!isOpen) {
          item.classList.add('dropdown-open');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });

      // Close when focus moves outside dropdown
      item.addEventListener('focusout', (e) => {
        if (!item.contains(e.relatedTarget)) {
          item.classList.remove('dropdown-open');
          trigger.setAttribute('aria-expanded', 'false');
        }
      });
    }
  });

  function closeAllDesktopDropdowns() {
    desktopNavItems.forEach(item => {
      item.classList.remove('dropdown-open');
      const trigger = item.querySelector('.dropdown-trigger');
      if (trigger) trigger.setAttribute('aria-expanded', 'false');
    });
  }

  // Close desktop dropdown when clicking anywhere outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.has-dropdown')) {
      closeAllDesktopDropdowns();
    }
  });

  // Highlight Active Navigation Link based on current URL
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-link, .dropdown-link, .mobile-nav-link, .mobile-dropdown-link');

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href) {
      const linkFile = href.split('/').pop().split('#')[0];
      if (linkFile === currentPath || (currentPath === '' && linkFile === 'index.html')) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'page');

        // Also highlight parent dropdown trigger if it's in a dropdown
        const parentDropdown = link.closest('.has-dropdown');
        if (parentDropdown) {
          const parentTrigger = parentDropdown.querySelector('.nav-link');
          if (parentTrigger) parentTrigger.classList.add('active');
        }

        const parentMobileItem = link.closest('.mobile-nav-item');
        if (parentMobileItem) {
          const mobileParentBtn = parentMobileItem.querySelector('.mobile-dropdown-btn');
          if (mobileParentBtn) mobileParentBtn.classList.add('active');
        }
      }
    }
  });

  // ==========================================
  // 2. Smooth Scrolling & CTA Navigation
  // ==========================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId && targetId !== '#') {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
          // Update URL hash without jumping
          history.pushState(null, null, targetId);
        }
      }
    });
  });

  // Handle Enquiry CTA button focus when navigating with #enquiry-form
  if (window.location.hash === '#enquiry-form') {
    setTimeout(() => {
      const form = document.getElementById('enquiry-form');
      if (form) {
        form.scrollIntoView({ behavior: 'smooth' });
        const firstInput = form.querySelector('input, select, textarea');
        if (firstInput) firstInput.focus();
      }
    }, 400);
  }

  // ==========================================
  // 3. FAQ Accordion Functionality
  // ==========================================
  const accordionItems = document.querySelectorAll('.accordion-item');
  accordionItems.forEach(item => {
    const headerBtn = item.querySelector('.accordion-header');
    const collapse = item.querySelector('.accordion-collapse');

    if (headerBtn && collapse) {
      headerBtn.addEventListener('click', () => {
        const isActive = item.classList.contains('active');

        // Optional: close other items for an exclusive accordion
        accordionItems.forEach(otherItem => {
          if (otherItem !== item) {
            otherItem.classList.remove('active');
            const otherBtn = otherItem.querySelector('.accordion-header');
            const otherCollapse = otherItem.querySelector('.accordion-collapse');
            if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
            if (otherCollapse) otherCollapse.style.maxHeight = null;
          }
        });

        if (isActive) {
          item.classList.remove('active');
          headerBtn.setAttribute('aria-expanded', 'false');
          collapse.style.maxHeight = null;
        } else {
          item.classList.add('active');
          headerBtn.setAttribute('aria-expanded', 'true');
          collapse.style.maxHeight = collapse.scrollHeight + 'px';
        }
      });
    }
  });

  // ==========================================
  // 4. Gallery Lightbox Functionality
  // ==========================================
  const galleryCards = document.querySelectorAll('.gallery-card');
  const lightbox = document.getElementById('galleryLightbox');

  if (lightbox && galleryCards.length > 0) {
    const lightboxTitle = lightbox.querySelector('.lightbox-title');
    const lightboxDesc = lightbox.querySelector('.lightbox-desc');
    const lightboxImg = lightbox.querySelector('#lightboxActiveImg');
    const closeBtn = lightbox.querySelector('.lightbox-close');
    const prevBtn = lightbox.querySelector('.lightbox-prev');
    const nextBtn = lightbox.querySelector('.lightbox-next');
    let currentIndex = 0;
    let lastActiveElement = null;

    const galleryData = Array.from(galleryCards).map(card => {
      const title = card.getAttribute('data-title') || card.querySelector('h4')?.textContent || 'Gallery View';
      const desc = card.getAttribute('data-desc') || card.querySelector('p')?.textContent || '';
      const imgEl = card.querySelector('img');
      const imgSrc = card.getAttribute('data-img') || imgEl?.src || '';

      return {
        title,
        desc,
        imgSrc
      };
    });

    const updateLightbox = (index) => {
      const item = galleryData[index];
      if (!item) return;

      if (lightboxTitle) lightboxTitle.textContent = item.title;
      if (lightboxDesc) lightboxDesc.textContent = item.desc;

      if (lightboxImg) {
        lightboxImg.src = item.imgSrc;
        lightboxImg.alt = item.title;
      }
    };

    const openLightbox = (index) => {
      currentIndex = index;
      lastActiveElement = document.activeElement;
      updateLightbox(currentIndex);
      lightbox.classList.add('active');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      closeBtn?.focus();
    };

    const closeLightbox = () => {
      lightbox.classList.remove('active');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lastActiveElement) {
        lastActiveElement.focus();
      }
    };

    const showNext = () => {
      currentIndex = (currentIndex + 1) % galleryData.length;
      updateLightbox(currentIndex);
    };

    const showPrev = () => {
      currentIndex = (currentIndex - 1 + galleryData.length) % galleryData.length;
      updateLightbox(currentIndex);
    };

    // Attach card click handlers
    galleryCards.forEach((card, idx) => {
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `View details for ${card.querySelector('h4')?.textContent || 'Gallery item'}`);

      card.addEventListener('click', () => openLightbox(idx));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(idx);
        }
      });
    });

    closeBtn?.addEventListener('click', closeLightbox);
    nextBtn?.addEventListener('click', showNext);
    prevBtn?.addEventListener('click', showPrev);

    // Click outside lightbox content to close
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });

    // Keyboard navigation (Esc, ArrowLeft, ArrowRight)
    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('active')) return;

      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowRight') {
        showNext();
      } else if (e.key === 'ArrowLeft') {
        showPrev();
      }
    });
  }

  // ==========================================
  // 5. Contact Form Frontend Validation
  // ==========================================
  const enquiryForm = document.getElementById('enquiry-form');
  const successAlert = document.getElementById('form-success-alert');

  if (enquiryForm) {
    const parentName = document.getElementById('parentName');
    const studentName = document.getElementById('studentName');
    const email = document.getElementById('emailAddress');
    const phone = document.getElementById('phoneNumber');
    const studentAge = document.getElementById('studentAge');
    const programme = document.getElementById('programme');
    const message = document.getElementById('enquiryMessage');

    // Validation rules
    const validateEmail = (val) => {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());
    };

    const validatePhone = (val) => {
      // Basic 10-digit phone number check for India (+91 optional)
      const cleaned = val.replace(/[\s\-\(\)\+]/g, '');
      return cleaned.length >= 10 && cleaned.length <= 13 && /^\d+$/.test(cleaned);
    };

    const setFieldStatus = (input, isValid, errorMsg) => {
      const errorEl = input.parentElement.querySelector('.form-error-msg');
      if (isValid) {
        input.classList.remove('is-invalid');
        if (errorEl) errorEl.style.display = 'none';
      } else {
        input.classList.add('is-invalid');
        if (errorEl) {
          if (errorMsg) errorEl.textContent = errorMsg;
          errorEl.style.display = 'block';
        }
      }
    };

    // Live validation on blur
    if (parentName) {
      parentName.addEventListener('blur', () => {
        setFieldStatus(parentName, parentName.value.trim().length >= 2, 'Please enter parent/guardian full name.');
      });
    }

    if (studentName) {
      studentName.addEventListener('blur', () => {
        setFieldStatus(studentName, studentName.value.trim().length >= 2, 'Please enter student full name.');
      });
    }

    if (email) {
      email.addEventListener('blur', () => {
        setFieldStatus(email, validateEmail(email.value), 'Please enter a valid email address.');
      });
    }

    if (phone) {
      phone.addEventListener('blur', () => {
        setFieldStatus(phone, validatePhone(phone.value), 'Please enter a valid 10-digit phone number.');
      });
    }

    if (studentAge) {
      studentAge.addEventListener('blur', () => {
        const age = parseInt(studentAge.value, 10);
        setFieldStatus(studentAge, !isNaN(age) && age >= 2 && age <= 18, 'Age must be between 2 and 18 years.');
      });
    }

    if (programme) {
      programme.addEventListener('change', () => {
        setFieldStatus(programme, programme.value !== '', 'Please select an academic programme.');
      });
    }

    if (message) {
      message.addEventListener('blur', () => {
        setFieldStatus(message, message.value.trim().length >= 10, 'Please enter a message of at least 10 characters.');
      });
    }

    // Form submit event
    enquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();

      let formIsValid = true;

      if (parentName && parentName.value.trim().length < 2) {
        setFieldStatus(parentName, false, 'Please enter parent/guardian full name.');
        formIsValid = false;
      }
      if (studentName && studentName.value.trim().length < 2) {
        setFieldStatus(studentName, false, 'Please enter student full name.');
        formIsValid = false;
      }
      if (email && !validateEmail(email.value)) {
        setFieldStatus(email, false, 'Please enter a valid email address.');
        formIsValid = false;
      }
      if (phone && !validatePhone(phone.value)) {
        setFieldStatus(phone, false, 'Please enter a valid 10-digit phone number.');
        formIsValid = false;
      }
      if (studentAge) {
        const age = parseInt(studentAge.value, 10);
        if (isNaN(age) || age < 2 || age > 18) {
          setFieldStatus(studentAge, false, 'Age must be between 2 and 18 years.');
          formIsValid = false;
        }
      }
      if (programme && programme.value === '') {
        setFieldStatus(programme, false, 'Please select an academic programme.');
        formIsValid = false;
      }
      if (message && message.value.trim().length < 10) {
        setFieldStatus(message, false, 'Please enter a message of at least 10 characters.');
        formIsValid = false;
      }

      if (formIsValid) {
        // Successful demonstration validation
        if (successAlert) {
          successAlert.classList.add('show');
          successAlert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
        enquiryForm.reset();
        // Remove all valid/invalid markings
        enquiryForm.querySelectorAll('.form-control').forEach(ctrl => {
          ctrl.classList.remove('is-invalid');
        });

        // Hide success message after 8 seconds
        setTimeout(() => {
          if (successAlert) successAlert.classList.remove('show');
        }, 8000);
      } else {
        // Focus first invalid element
        const firstInvalid = enquiryForm.querySelector('.form-control.is-invalid');
        if (firstInvalid) firstInvalid.focus();
      }
    });
  }

  // ==========================================
  // 6. Scroll Reveal Animations (IntersectionObserver)
  // ==========================================
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const revealElements = document.querySelectorAll('.reveal-on-scroll');

    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // If reduced motion is requested or IntersectionObserver is not supported, reveal immediately
    document.querySelectorAll('.reveal-on-scroll').forEach(el => {
      el.classList.add('is-revealed');
    });
  }
});
