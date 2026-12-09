document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navbar = document.querySelector('.navbar');

  // Mobile navigation
  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('active');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      const bars = menuToggle.querySelectorAll('span');
      bars[0].style.transform = isOpen ? 'translateY(7px) rotate(45deg)' : '';
      bars[1].style.opacity = isOpen ? '0' : '1';
      bars[2].style.transform = isOpen ? 'translateY(-7px) rotate(-45deg)' : '';
    });

    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.querySelectorAll('span').forEach(bar => {
          bar.style.transform = '';
          bar.style.opacity = '1';
        });
      });
    });
  }

  // Navbar appearance and active section links
  const updateNavigation = () => {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 25);
    const sections = document.querySelectorAll('main section[id]');
    let current = 'home';
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 150) current = section.id;
    });
    document.querySelectorAll('.nav-menu a').forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  };
  window.addEventListener('scroll', updateNavigation, { passive: true });
  updateNavigation();

  // Reveal content as it enters the viewport
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealItems.forEach(item => revealObserver.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('visible'));
  }

  // Animated role text in the hero
  const typingElement = document.querySelector('.typing-text');
  if (typingElement) {
    const words = (typingElement.dataset.words || '').split(',').filter(Boolean);
    if (words.length > 1 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      let wordIndex = 0;
      let characterIndex = words[0].length;
      let deleting = true;
      typingElement.textContent = words[0];
      const type = () => {
        const word = words[wordIndex];
        if (deleting) {
          characterIndex--;
          typingElement.textContent = word.slice(0, Math.max(0, characterIndex));
          if (characterIndex <= 0) {
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            setTimeout(type, 350);
            return;
          }
        } else {
          const nextWord = words[wordIndex];
          characterIndex++;
          typingElement.textContent = nextWord.slice(0, characterIndex);
          if (characterIndex >= nextWord.length) {
            deleting = true;
            setTimeout(type, 1500);
            return;
          }
        }
        setTimeout(type, deleting ? 42 : 75);
      };
      setTimeout(type, 1500);
    }
  }

  // Current year in footer
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Demo-only contact form: this does not send an email to a server.
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', event => {
      event.preventDefault();
      alert('Thanks for your message! This is a demo form and is not connected to an email service yet.');
      contactForm.reset();
    });
  }
});
