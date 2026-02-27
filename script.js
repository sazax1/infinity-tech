/* ============================================
   INFINITY TECH E SOFTWARE — JavaScript
   Controla animações, menu mobile e interações
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. NAVBAR — Scroll e Estado Ativo
  // ==========================================
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  // Adiciona classe "scrolled" ao rolar a página
  const handleNavScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  // Destaca o link de navegação da seção atual
  const highlightActiveNav = () => {
    const scrollPos = window.scrollY + 120;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  };

  window.addEventListener('scroll', () => {
    handleNavScroll();
    highlightActiveNav();
  });

  // ==========================================
  // 2. MENU MOBILE — Hamburger Toggle
  // ==========================================
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileOverlay = document.getElementById('mobile-menu-overlay');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  const toggleMobileMenu = () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('open');
    mobileOverlay.classList.toggle('open');
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
  };

  const closeMobileMenu = () => {
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('open');
    mobileOverlay.classList.remove('open');
    document.body.style.overflow = '';
  };

  hamburger.addEventListener('click', toggleMobileMenu);
  mobileOverlay.addEventListener('click', closeMobileMenu);

  // Fecha o menu ao clicar em um link
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  // ==========================================
  // 3. SCROLL SUAVE — Links de Navegação
  // ==========================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // ==========================================
  // 4. ANIMAÇÕES NO SCROLL — IntersectionObserver
  // ==========================================
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -80px 0px',
    threshold: 0.1
  };

  const observerCallback = (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  };

  const scrollObserver = new IntersectionObserver(observerCallback, observerOptions);

  document.querySelectorAll('.animate-on-scroll').forEach(el => {
    scrollObserver.observe(el);
  });

  // ==========================================
  // 5. CONTADORES ANIMADOS — Seção "Sobre"
  // ==========================================
  const counters = document.querySelectorAll('[data-counter]');
  let countersAnimated = false;

  const animateCounters = () => {
    counters.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-counter'));
      const suffix = counter.getAttribute('data-suffix') || '';
      const duration = 2000;
      const step = target / (duration / 16);
      let current = 0;

      const updateCounter = () => {
        current += step;
        if (current < target) {
          counter.textContent = Math.floor(current) + suffix;
          requestAnimationFrame(updateCounter);
        } else {
          counter.textContent = target + suffix;
        }
      };

      updateCounter();
    });
  };

  const counterSection = document.getElementById('sobre');
  if (counterSection) {
    const counterObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !countersAnimated) {
        countersAnimated = true;
        animateCounters();
      }
    }, { threshold: 0.3 });

    counterObserver.observe(counterSection);
  }

  // ==========================================
  // 6. FORMULÁRIO DE CONTATO — Validação
  // ==========================================
  const contactForm = document.getElementById('contact-form');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const name = document.getElementById('form-name').value.trim();
      const email = document.getElementById('form-email').value.trim();
      const message = document.getElementById('form-message').value.trim();

      // Validação simples
      if (!name || !email || !message) {
        showFormMessage('Por favor, preencha todos os campos.', 'error');
        return;
      }

      if (!isValidEmail(email)) {
        showFormMessage('Por favor, insira um e-mail válido.', 'error');
        return;
      }

      // ALTERE: Integre com seu backend ou serviço de email aqui
      // Exemplo: enviar dados via fetch para uma API
      // fetch('/api/contato', { method: 'POST', body: JSON.stringify({ name, email, message }) })

      showFormMessage('Mensagem enviada com sucesso! Entraremos em contato em breve.', 'success');
      contactForm.reset();
    });
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function showFormMessage(message, type) {
    // Remove mensagem anterior se existir
    const existing = document.querySelector('.form-message');
    if (existing) existing.remove();

    const msg = document.createElement('div');
    msg.className = `form-message mt-4 p-4 rounded-xl text-sm font-medium ${
      type === 'success'
        ? 'bg-green-900/30 text-green-400 border border-green-800/50'
        : 'bg-red-900/30 text-red-400 border border-red-800/50'
    }`;
    msg.textContent = message;
    contactForm.appendChild(msg);

    // Remove após 5 segundos
    setTimeout(() => {
      msg.style.transition = 'opacity 0.5s ease';
      msg.style.opacity = '0';
      setTimeout(() => msg.remove(), 500);
    }, 5000);
  }

  // ==========================================
  // 7. EFEITO PARALLAX LEVE no Hero
  // ==========================================
  const heroSection = document.getElementById('home');
  if (heroSection) {
    window.addEventListener('scroll', () => {
      const scrollPos = window.scrollY;
      const orbs = heroSection.querySelectorAll('.hero-gradient-orb');
      orbs.forEach((orb, index) => {
        const speed = 0.15 + (index * 0.05);
        orb.style.transform = `translateY(${scrollPos * speed}px)`;
      });
    });
  }

  // ==========================================
  // 8. TYPING EFFECT — Subtítulo do Hero
  // ==========================================
  const typingElement = document.getElementById('typing-text');
  if (typingElement) {
    const phrases = [
      'Automação Inteligente',
      'Inteligência Artificial',
      'Sistemas Personalizados',
      'Soluções Inovadoras'
    ];
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 80;

    const typeEffect = () => {
      const currentPhrase = phrases[phraseIndex];

      if (isDeleting) {
        typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 40;
      } else {
        typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 80;
      }

      if (!isDeleting && charIndex === currentPhrase.length) {
        typingSpeed = 2000; // Pausa no final
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typingSpeed = 400; // Pausa antes da próxima
      }

      setTimeout(typeEffect, typingSpeed);
    };

    setTimeout(typeEffect, 1000);
  }

  // ==========================================
  // 9. ANO ATUAL NO FOOTER
  // ==========================================
  const yearElement = document.getElementById('current-year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // Inicializa scroll state
  handleNavScroll();
  highlightActiveNav();
});
