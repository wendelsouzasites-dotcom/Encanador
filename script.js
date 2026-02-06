/* ==========================================
   ENCANADOR PRO - JavaScript
   Mobile Menu & Smooth Scroll
   ========================================== */

document.addEventListener('DOMContentLoaded', function () {
  // ==========================================
  // Mobile Menu Toggle
  // ==========================================
  const menuToggle = document.querySelector('.enc-menu-toggle');
  const menu = document.querySelector('.enc-menu');

  if (menuToggle && menu) {
    menuToggle.addEventListener('click', function () {
      menu.classList.toggle('active');

      // Toggle icon between bars and X
      const icon = menuToggle.querySelector('i');
      if (icon.classList.contains('fa-bars')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-xmark');
      } else {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
      }
    });

    // Close menu when clicking on a link
    const menuLinks = menu.querySelectorAll('a');
    menuLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        menu.classList.remove('active');
        const icon = menuToggle.querySelector('i');
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function (event) {
      if (!menu.contains(event.target) && !menuToggle.contains(event.target)) {
        menu.classList.remove('active');
        const icon = menuToggle.querySelector('i');
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
      }
    });
  }

  // ==========================================
  // Smooth Scroll for Navigation Links
  // ==========================================
  const navLinks = document.querySelectorAll('.enc-menu a[href^="#"]');

  navLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();

      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        const headerHeight = document.querySelector('.enc-header').offsetHeight;
        const targetPosition = targetElement.offsetTop - headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // ==========================================
  // Header Background on Scroll
  // ==========================================
  const header = document.querySelector('.enc-header');

  if (header) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 50) {
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
      } else {
        header.style.boxShadow = '0 2px 15px rgba(0, 0, 0, 0.1)';
      }
    });
  }

  // ==========================================
  // Scroll Animations (Intersection Observer)
  // ==========================================
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('enc-animate-in');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Add animation classes to elements
  const animateElements = document.querySelectorAll(
    '.enc-service-card, .enc-contact-item, .enc-feature, .enc-footer-section'
  );

  animateElements.forEach(function (el) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });

  // Add CSS for animation class
  const style = document.createElement('style');
  style.textContent = `
        .enc-animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
  document.head.appendChild(style);

  // ==========================================
  // Form Submission Handler
  // ==========================================
  const contactForm = document.getElementById('enc-contact-form');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      // Get form data
      const formData = new FormData(this);
      const data = {};
      formData.forEach(function (value, key) {
        data[key] = value;
      });

      // Simple validation
      if (!data.nome || !data.telefone || !data.email || !data.servico || !data.mensagem) {
        showNotification('Por favor, preencha todos os campos obrigatórios.', 'error');
        return;
      }

      // Simulate form submission (replace with actual backend)
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'Enviando...';
      submitBtn.disabled = true;

      setTimeout(function () {
        showNotification('Mensagem enviada com sucesso! Em breve entraremos em contato.', 'success');
        contactForm.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
      }, 1500);
    });
  }

  // ==========================================
  // Notification System
  // ==========================================
  function showNotification(message, type) {
    // Remove existing notification
    const existingNotification = document.querySelector('.enc-notification');
    if (existingNotification) {
      existingNotification.remove();
    }

    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'enc-notification enc-notification-' + type;
    notification.innerHTML = `
            <span>${message}</span>
            <button class="enc-notification-close">&times;</button>
        `;

    // Add styles
    notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            padding: 1rem 1.5rem;
            border-radius: 10px;
            color: white;
            font-weight: 500;
            display: flex;
            align-items: center;
            gap: 1rem;
            z-index: 9999;
            animation: enc-slide-in 0.3s ease;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
            ${type === 'success' ? 'background: linear-gradient(135deg, #10b981, #059669);' : ''}
            ${type === 'error' ? 'background: linear-gradient(135deg, #ef4444, #dc2626);' : ''}
        `;

    // Add animation keyframes
    if (!document.querySelector('#enc-notification-styles')) {
      const keyframes = document.createElement('style');
      keyframes.id = 'enc-notification-styles';
      keyframes.textContent = `
                @keyframes enc-slide-in {
                    from {
                        opacity: 0;
                        transform: translateX(100px);
                    }
                    to {
                        opacity: 1;
                        transform: translateX(0);
                    }
                }
                @keyframes enc-slide-out {
                    from {
                        opacity: 1;
                        transform: translateX(0);
                    }
                    to {
                        opacity: 0;
                        transform: translateX(100px);
                    }
                }
            `;
      document.head.appendChild(keyframes);
    }

    // Add close button styles
    const closeBtn = notification.querySelector('.enc-notification-close');
    closeBtn.style.cssText = `
            background: none;
            border: none;
            color: white;
            font-size: 1.5rem;
            cursor: pointer;
            padding: 0;
            line-height: 1;
            opacity: 0.8;
            transition: opacity 0.2s;
        `;
    closeBtn.addEventListener('mouseenter', function () {
      this.style.opacity = '1';
    });
    closeBtn.addEventListener('mouseleave', function () {
      this.style.opacity = '0.8';
    });

    // Add to document
    document.body.appendChild(notification);

    // Close button functionality
    closeBtn.addEventListener('click', function () {
      notification.style.animation = 'enc-slide-out 0.3s ease';
      setTimeout(function () {
        notification.remove();
      }, 300);
    });

    // Auto remove after 5 seconds
    setTimeout(function () {
      if (notification.parentNode) {
        notification.style.animation = 'enc-slide-out 0.3s ease';
        setTimeout(function () {
          notification.remove();
        }, 300);
      }
    }, 5000);
  }

  // ==========================================
  // Phone Mask (Simple Implementation)
  // ==========================================
  const phoneInput = document.getElementById('enc-telefone');

  if (phoneInput) {
    phoneInput.addEventListener('input', function (e) {
      let value = e.target.value.replace(/\D/g, '');

      if (value.length > 0) {
        if (value.length <= 2) {
          value = '(' + value;
        } else if (value.length <= 6) {
          value = '(' + value.substring(0, 2) + ') ' + value.substring(2);
        } else if (value.length <= 10) {
          value = '(' + value.substring(0, 2) + ') ' + value.substring(2, 6) + '-' + value.substring(6);
        } else {
          value = '(' + value.substring(0, 2) + ') ' + value.substring(2, 7) + '-' + value.substring(7, 11);
        }
      }

      e.target.value = value;
    });
  }
});

