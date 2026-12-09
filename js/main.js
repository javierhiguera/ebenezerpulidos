'use strict';

const CONFIG = {
  whatsapp: '', // Número con código de país, sin + ni espacios. Ej: '5491112345678'
  mensaje: 'Hola, quiero solicitar un presupuesto.',
};

document.addEventListener('DOMContentLoaded', () => {
  // Botones de WhatsApp
  if (CONFIG.whatsapp) {
    const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(CONFIG.mensaje)}`;
    document.querySelectorAll('[data-wa]').forEach(link => {
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    });
  }

  // Menú móvil
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.navigation');

  if (toggle && nav) {
    const setOpen = open => {
      nav.classList.toggle('active', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    };

    toggle.addEventListener('click', () => setOpen(!nav.classList.contains('active')));
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));
  }

  // Link activo del menú según la sección visible
  const links = [...document.querySelectorAll('.navigation a[href^="#"]')];
  const sections = links
    .map(a => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          links.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + e.target.id));
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    sections.forEach(s => io.observe(s));
  }
});
