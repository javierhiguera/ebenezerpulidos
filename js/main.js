'use strict';

const CONFIG = {
  whatsapp: '',   // Con código de país, sin + ni espacios. Ej: '5491112345678'
  mensaje: 'Hola, quiero solicitar un presupuesto.',
  telefono: '',   // Visible en la web. Ej: '11 1234 5678' (opcional)
  email: '',      // Ej: 'info@tudominio.com' (opcional)
  instagram: '',  // Usuario sin @. Ej: 'ebenezerpulidos' (opcional)
};

document.addEventListener('DOMContentLoaded', () => {
  const waUrl = text =>
    `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;

  // Año del footer
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Botones de WhatsApp
  if (CONFIG.whatsapp) {
    document.querySelectorAll('[data-wa]').forEach(link => {
      link.href = waUrl(CONFIG.mensaje);
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    });
  }

  // Datos de contacto opcionales (se muestran solo si están cargados)
  document.querySelectorAll('[data-contact]').forEach(item => {
    const value = CONFIG[item.dataset.contact];
    if (!value) return;

    item.hidden = false;
    const link = item.matches('[data-contact-link]') ? item : item.querySelector('[data-contact-link]');
    if (!link) return;

    const type = link.dataset.contactLink;
    if (type === 'tel') {
      link.href = 'tel:+' + value.replace(/\D/g, '');
      link.textContent = value;
    } else if (type === 'mailto') {
      link.href = 'mailto:' + value;
      link.textContent = value;
    } else if (type === 'instagram') {
      link.href = 'https://instagram.com/' + value.replace('@', '');
    }
  });


  // Carrusel de clientes: duplica los logos para que el movimiento sea continuo
  const marquee = document.querySelector('.clients-marquee');
  const track = marquee && marquee.querySelector('.clients-list');

  if (track) {
    const originals = [...track.children];

    const build = () => {
      [...track.children].slice(originals.length).forEach(n => n.remove());
      const setWidth = track.scrollWidth;
      const copies = Math.max(1, Math.ceil(marquee.clientWidth / setWidth)) + 1;

      for (let i = 0; i < copies; i++) {
        originals.forEach(li => {
          const clone = li.cloneNode(true);
          clone.setAttribute('aria-hidden', 'true');
          track.appendChild(clone);
        });
      }

      track.style.setProperty('--shift', setWidth + 'px');
      track.style.animationDuration = Math.max(15, setWidth / 60) + 's';
    };

    build();
    window.addEventListener('resize', build);
    window.addEventListener('load', build);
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

  // Comparador antes / después
  const compare = document.getElementById('compare');
  if (compare) {
    const range = compare.querySelector('.compare-range');
    const update = () => compare.style.setProperty('--pos', range.value + '%');
    range.addEventListener('input', update);
    update();
  }

  // Formulario → WhatsApp
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', event => {
      event.preventDefault();

      if (!form.reportValidity()) return;

      if (!CONFIG.whatsapp) {
        alert('El número de WhatsApp todavía no está configurado.');
        return;
      }

      const d = new FormData(form);
      const message = [
        'Hola, quiero solicitar un presupuesto.',
        '',
        `Nombre: ${d.get('name')}`,
        `Teléfono: ${d.get('phone')}`,
        `Servicio: ${d.get('service')}`,
        `Tipo de espacio: ${d.get('type')}`,
        `Localidad: ${d.get('location')}`,
        `Superficie: ${d.get('m2') || 'Sin especificar'}`,
        `Detalle: ${d.get('message') || 'Sin especificar'}`,
      ].join('\n');

      window.open(waUrl(message), '_blank', 'noopener,noreferrer');
    });
  }
});
