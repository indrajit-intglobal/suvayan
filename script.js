document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');
  const navClose = document.getElementById('navClose');
  const menuBackdrop = document.getElementById('menuBackdrop');
  const navLinks = navMenu ? [...navMenu.querySelectorAll('a[href^="#"]')] : [];

  const setMenuState = (isOpen) => {
    if (!menuToggle || !navMenu) return;
    navMenu.classList.toggle('open', isOpen);
    menuBackdrop?.classList.toggle('open', isOpen);
    menuBackdrop?.setAttribute('aria-hidden', String(!isOpen));
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    document.body.classList.toggle('menu-open', isOpen);
  };

  const closeMenu = () => setMenuState(false);

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      setMenuState(!navMenu.classList.contains('open'));
    });

    navClose?.addEventListener('click', closeMenu);
    menuBackdrop?.addEventListener('click', closeMenu);
    navLinks.forEach((link) => link.addEventListener('click', closeMenu));

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navMenu.classList.contains('open')) closeMenu();
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 900) closeMenu();
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  const track = document.getElementById('carouselTrack');
  const previousButton = document.getElementById('leftArrow');
  const nextButton = document.getElementById('rightArrow');

  if (track && previousButton && nextButton) {
    const getScrollStep = () => {
      const firstItem = track.querySelector('.gallery-item');
      if (!firstItem) return track.clientWidth;
      const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0;
      return (firstItem.getBoundingClientRect().width + gap) * 5;
    };

    previousButton.addEventListener('click', () => {
      track.scrollBy({ left: -getScrollStep(), behavior: 'smooth' });
    });

    nextButton.addEventListener('click', () => {
      const atEnd = Math.ceil(track.scrollLeft + track.clientWidth) >= track.scrollWidth - 2;
      track.scrollTo({ left: atEnd ? 0 : track.scrollLeft + getScrollStep(), behavior: 'smooth' });
    });
  }

  const observedSections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && observedSections.length) {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (!visible) return;
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${visible.target.id}`);
      });
    }, { rootMargin: '-30% 0px -55%', threshold: [0, 0.15, 0.4] });

    observedSections.forEach((section) => observer.observe(section));
  }
});
