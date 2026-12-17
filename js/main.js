'use strict';

const CONFIG = {
  whatsapp: '',
  mensaje: 'Hola, quiero solicitar un presupuesto.',
  telefono: '',
  email: '',
  instagram: '',
};

document.addEventListener('DOMContentLoaded', () => {
  const waUrl = text =>
    `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;

  const year = document.getElementById('year');

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  if (CONFIG.whatsapp) {
    document.querySelectorAll('[data-wa]').forEach(link => {
      link.href = waUrl(CONFIG.mensaje);
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    });
  }

  document.querySelectorAll('[data-contact]').forEach(item => {
    const value = CONFIG[item.dataset.contact];

    if (!value) return;

    item.hidden = false;

    const link = item.matches('[data-contact-link]')
      ? item
      : item.querySelector('[data-contact-link]');

    if (!link) return;

    const type = link.dataset.contactLink;

    if (type === 'tel') {
      link.href = 'tel:+' + value.replace(/\D/g, '');
      link.textContent = value;
    }

    if (type === 'mailto') {
      link.href = 'mailto:' + value;
      link.textContent = value;
    }

    if (type === 'instagram') {
      link.href = 'https://instagram.com/' + value.replace('@', '');
    }
  });

  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.navigation');

  if (toggle && nav) {
    const setOpen = open => {
      nav.classList.toggle('active', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute(
        'aria-label',
        open ? 'Cerrar menú' : 'Abrir menú'
      );
    };

    toggle.addEventListener('click', () => {
      setOpen(!nav.classList.contains('active'));
    });

    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && nav.classList.contains('active')) {
        setOpen(false);
        toggle.focus();
      }
    });

    document.addEventListener('click', event => {
      if (
        nav.classList.contains('active') &&
        !nav.contains(event.target) &&
        !toggle.contains(event.target)
      ) {
        setOpen(false);
      }
    });
  }

  const links = [
    ...document.querySelectorAll('.navigation a[href^="#"]:not(.nav-cta-mobile)')
  ];

  const sections = links
    .map(link => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        links.forEach(link => {
          const active =
            link.getAttribute('href') === `#${entry.target.id}`;

          link.classList.toggle('is-active', active);
        });
      });
    }, {
      rootMargin: '-35% 0px -55% 0px'
    });

    sections.forEach(section => observer.observe(section));
  }

  const compare = document.getElementById('compare');

  if (compare) {
    const range = compare.querySelector('.compare-range');

    if (range) {
      const update = () => {
        compare.style.setProperty('--pos', `${range.value}%`);
      };

      range.addEventListener('input', update);
      update();
    }
  }

  const galleries = document.querySelectorAll('.project-gallery');

  galleries.forEach(gallery => {
    const track = gallery.querySelector('.project-track');

    if (!track) return;

    gallery.addEventListener('mouseenter', () => {
      track.style.animationPlayState = 'paused';
    });

    gallery.addEventListener('mouseleave', () => {
      track.style.animationPlayState = '';
    });

    gallery.addEventListener('focusin', () => {
      track.style.animationPlayState = 'paused';
    });

    gallery.addEventListener('focusout', () => {
      track.style.animationPlayState = '';
    });
  });

  const form = document.getElementById('contact-form');

  if (form) {
    form.addEventListener('submit', event => {
      event.preventDefault();

      if (!form.reportValidity()) return;

      if (!CONFIG.whatsapp) {
        alert('El número de WhatsApp todavía no está configurado.');
        return;
      }

      const data = new FormData(form);

      const message = [
        'Hola, quiero solicitar un presupuesto.',
        '',
        `Nombre: ${data.get('name')}`,
        `Teléfono: ${data.get('phone')}`,
        `Servicio: ${data.get('service')}`,
        `Tipo de espacio: ${data.get('type')}`,
        `Localidad: ${data.get('location')}`,
        `Superficie: ${data.get('m2') || 'Sin especificar'}`,
        `Detalle: ${data.get('message') || 'Sin especificar'}`
      ].join('\n');

      window.open(
        waUrl(message),
        '_blank',
        'noopener,noreferrer'
      );
    });
  }
});
