(() => {
  'use strict';

  // Nav: transparent over the hero, solid once the page is scrolled
  const header = document.querySelector('.site-header');
  const updateHeader = () => header.classList.toggle('over-hero', window.scrollY < 40);
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  // Footer year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Fade project images in when they scroll into view and have loaded
  if (!('IntersectionObserver' in window)) return;

  const images = document.querySelectorAll('.frame img');
  document.documentElement.classList.add('js');

  const reveal = (img) => {
    const show = () => img.classList.add('is-visible');
    if (img.complete) return show();
    img.addEventListener('load', show, { once: true });
    img.addEventListener('error', show, { once: true }); // keep alt text visible
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      reveal(entry.target);
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -5% 0px' });

  images.forEach((img) => observer.observe(img));
})();
