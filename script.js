/* ============================================
   Turkish Kebab Halal - Main JavaScript
   ============================================ */

'use strict';

document.addEventListener('DOMContentLoaded', () => {

  /* --- Mobile Nav Toggle --- */
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');
  const navbar = document.getElementById('navbar');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navToggle.classList.toggle('active');
      navMenu.classList.toggle('active');
      navToggle.setAttribute('aria-expanded', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  /* --- Navbar scroll effect --- */
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;
    if (currentScroll > 100) {
      navbar.style.background = currentScroll > lastScroll
        ? 'rgba(27, 27, 27, 0.97)'
        : 'rgba(27, 27, 27, 0.95)';
      navbar.style.borderBottom = currentScroll > lastScroll
        ? '1px solid rgba(255, 255, 255, 0.05)'
        : '1px solid rgba(255, 255, 255, 0.1)';
    } else {
      navbar.style.background = 'rgba(27, 27, 27, 0.95)';
    }
    lastScroll = currentScroll;
  });

  /* --- Scroll Animations (Intersection Observer) --- */
  const animateElements = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right');

  const observerOptions = {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  animateElements.forEach(el => observer.observe(el));

  /* --- Menu Tabs --- */
  const menuTabs = document.querySelectorAll('.menu-tab');
  const menuCategories = document.querySelectorAll('.menu-category');

  if (menuTabs.length && menuCategories.length) {
    menuTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const category = tab.dataset.category;

        menuTabs.forEach(t => {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
          t.tabIndex = -1;
        });

        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');
        tab.tabIndex = 0;

        menuCategories.forEach(cat => {
          cat.classList.remove('active');
          cat.hidden = true;
        });

        const target = document.getElementById(`menu-${category}`);
        if (target) {
          target.classList.add('active');
          target.hidden = false;
        }
      });

      tab.addEventListener('keydown', (e) => {
        const tabsArray = Array.from(menuTabs);
        const currentIndex = tabsArray.indexOf(tab);
        let newIndex = currentIndex;

        if (e.key === 'ArrowRight') {
          newIndex = (currentIndex + 1) % tabsArray.length;
        } else if (e.key === 'ArrowLeft') {
          newIndex = (currentIndex - 1 + tabsArray.length) % tabsArray.length;
        }

        if (newIndex !== currentIndex) {
          e.preventDefault();
          tabsArray[newIndex].click();
          tabsArray[newIndex].focus();
        }
      });
    });
  }

  /* --- Smooth Scroll for nav links --- */
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId && targetId.startsWith('#') && targetId.length > 1) {
        e.preventDefault();
        const target = document.querySelector(targetId);
        if (target) {
          const offset = 80;
          const top = target.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }
    });
  });

  /* --- Lightbox Gallery --- */
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lightboxClose = document.querySelector('.lightbox-close');
  const lightboxLabel = document.getElementById('lightboxLabel');

  if (galleryItems.length && lightbox) {
    galleryItems.forEach(item => {
      item.addEventListener('click', () => {
        const label = item.querySelector('span')?.textContent || 'Imagen';
        if (lightboxLabel) {
          lightboxLabel.textContent = label;
        }
        lightbox.removeAttribute('hidden');
        document.body.style.overflow = 'hidden';
      });

      item.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          item.click();
        }
      });
    });

    const closeLightbox = () => {
      lightbox.setAttribute('hidden', '');
      document.body.style.overflow = '';
    };

    if (lightboxClose) {
      lightboxClose.addEventListener('click', closeLightbox);
    }

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !lightbox.hidden) {
        closeLightbox();
      }
    });
  }

  /* --- Contact Form Validation --- */
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    const formName = document.getElementById('formName');
    const formEmail = document.getElementById('formEmail');
    const formMessage = document.getElementById('formMessage');

    const showError = (input, message) => {
      const error = input.parentElement.querySelector('.form-error');
      input.classList.add('error');
      if (error) error.textContent = message;
    };

    const clearError = (input) => {
      const error = input.parentElement.querySelector('.form-error');
      input.classList.remove('error');
      if (error) error.textContent = '';
    };

    const validateName = (value) => {
      return value.trim().length >= 2 ? '' : 'El nombre debe tener al menos 2 caracteres';
    };

    const validateEmail = (value) => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailRegex.test(value) ? '' : 'Introduce un email válido';
    };

    const validateMessage = (value) => {
      return value.trim().length >= 10 ? '' : 'El mensaje debe tener al menos 10 caracteres';
    };

    const validateField = (input) => {
      clearError(input);
      let error = '';
      if (input.id === 'formName') error = validateName(input.value);
      if (input.id === 'formEmail') error = validateEmail(input.value);
      if (input.id === 'formMessage') error = validateMessage(input.value);
      if (error) showError(input, error);
      return !error;
    };

    formName.addEventListener('blur', () => validateField(formName));
    formEmail.addEventListener('blur', () => validateField(formEmail));
    formMessage.addEventListener('blur', () => validateField(formMessage));

    formName.addEventListener('input', () => {
      if (formName.classList.contains('error')) validateField(formName);
    });
    formEmail.addEventListener('input', () => {
      if (formEmail.classList.contains('error')) validateField(formEmail);
    });
    formMessage.addEventListener('input', () => {
      if (formMessage.classList.contains('error')) validateField(formMessage);
    });

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const isNameValid = validateField(formName);
      const isEmailValid = validateField(formEmail);
      const isMessageValid = validateField(formMessage);

      if (isNameValid && isEmailValid && isMessageValid) {
        const submitBtn = contactForm.querySelector('.btn-submit');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
        submitBtn.disabled = true;

        setTimeout(() => {
          submitBtn.innerHTML = '<i class="fas fa-check"></i> Mensaje enviado ✓';
          submitBtn.style.background = 'var(--accent)';
          submitBtn.style.color = 'var(--dark-bg)';

          contactForm.reset();

          setTimeout(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.style.background = '';
            submitBtn.style.color = '';
            submitBtn.disabled = false;
          }, 3000);
        }, 1500);
      } else {
        const firstError = contactForm.querySelector('.form-input.error');
        if (firstError) firstError.focus();
      }
    });
  }

  /* --- Active nav link on scroll --- */
  const sections = document.querySelectorAll('section[id]');

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.removeAttribute('aria-current');
          if (link.getAttribute('href') === `#${entry.target.id}`) {
            link.setAttribute('aria-current', 'page');
          }
        });
      }
    });
  }, { threshold: 0.3, rootMargin: '-80px 0px 0px 0px' });

  sections.forEach(section => navObserver.observe(section));

  console.log('Turkish Kebab Halal — Sitio web cargado correctamente.');
});
