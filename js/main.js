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
    ...document.querySelectorAll(
      '.navigation a[href^="#"]:not(.nav-cta-mobile)'
    )
  ];

  const sections = links
    .map(link => {
      const selector = link.getAttribute('href');

      try {
        return document.querySelector(selector);
      } catch {
        return null;
      }
    })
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

  const projectData = {
    subte: {
      title: 'Subte de Buenos Aires',
      category: 'Transporte',
      images: [
        {
          src: 'assets/img/proyectos/SUBTE.jpeg',
          alt: 'Interior de una estación del Subte de Buenos Aires'
        },
        {
          src: 'assets/img/proyectos/SUBTE1.jpeg',
          alt: 'Otra vista interior del Subte de Buenos Aires'
        }
      ]
    },
    dot: {
      title: 'DOT Baires Shopping',
      category: 'Centro comercial',
      images: [
        {
          src: 'assets/img/proyectos/DOT.jpeg',
          alt: 'Interior de DOT Baires Shopping'
        },
        {
          src: 'assets/img/proyectos/DOT2.jpeg',
          alt: 'Atrio y escaleras de DOT Baires Shopping'
        },
        {
          src: 'assets/img/proyectos/DOT3.jpeg',
          alt: 'Espacios interiores de DOT Baires Shopping'
        },
        {
          src: 'assets/img/proyectos/DOT4.jpeg',
          alt: 'Otra vista interior de DOT Baires Shopping'
        }
      ]
    },
    ros: {
      title: 'Aeropuerto Internacional de Rosario',
      category: 'Aeropuerto',
      images: [
        {
          src: 'assets/img/proyectos/ROS.jpeg',
          alt: 'Interior del Aeropuerto Internacional de Rosario'
        },
        {
          src: 'assets/img/proyectos/ROS1.jpeg',
          alt: 'Otra vista del Aeropuerto Internacional de Rosario'
        }
      ]
    }
  };

  const lightbox = document.getElementById('project-lightbox');
  const viewer = document.getElementById('lightbox-viewer');
  const image = document.getElementById('lightbox-image');
  const title = document.getElementById('lightbox-title');
  const category = document.getElementById('lightbox-category');
  const counter = document.getElementById('lightbox-counter');
  const progress = document.getElementById('lightbox-progress');
  const closeButton = lightbox?.querySelector('.lightbox-close');
  const previousButton = lightbox?.querySelector('.lightbox-prev');
  const nextButton = lightbox?.querySelector('.lightbox-next');
  const panel = lightbox?.querySelector('.lightbox-panel');

  let activeProject = null;
  let activeIndex = 0;
  let lastTrigger = null;
  let pointerStartX = 0;
  let pointerStartY = 0;
  let pointerActive = false;
  let pointerId = null;

  const preloadImage = src => {
    if (!src) return;

    const preload = new Image();
    preload.src = src;
  };

  const updateProgress = () => {
    if (!progress || !activeProject) return;

    progress.replaceChildren();

    activeProject.images.forEach((item, index) => {
      const marker = document.createElement('span');

      if (index === activeIndex) {
        marker.classList.add('active');
      }

      progress.appendChild(marker);
    });
  };

  const showImage = index => {
    if (!activeProject || !image) return;

    const total = activeProject.images.length;

    if (!total) return;

    activeIndex = (index + total) % total;

    const current = activeProject.images[activeIndex];

    image.src = current.src;
    image.alt = current.alt;
    image.draggable = false;

    if (counter) {
      counter.textContent =
        `${String(activeIndex + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
    }

    if (total > 1) {
      const next = activeProject.images[(activeIndex + 1) % total];
      const previous = activeProject.images[
        (activeIndex - 1 + total) % total
      ];

      preloadImage(next.src);
      preloadImage(previous.src);
    }

    updateProgress();

    const multiple = total > 1;

    if (previousButton) previousButton.hidden = !multiple;
    if (nextButton) nextButton.hidden = !multiple;
  };

  const openLightbox = (projectKey, trigger) => {
    const project = projectData[projectKey];

    if (!project || !lightbox || !image) return;

    activeProject = project;
    activeIndex = 0;
    lastTrigger = trigger || document.activeElement;

    if (title) title.textContent = project.title;
    if (category) category.textContent = project.category;

    lightbox.hidden = false;
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lightbox-open');

    showImage(0);

    closeButton?.focus();
  };

  const closeLightbox = () => {
    if (!lightbox || lightbox.hidden) return;

    lightbox.hidden = true;
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lightbox-open');

    if (image) {
      image.removeAttribute('src');
      image.alt = '';
    }

    activeProject = null;
    activeIndex = 0;
    pointerActive = false;
    pointerId = null;

    viewer?.classList.remove('is-dragging');

    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }

    lastTrigger = null;
  };

  const showPrevious = () => {
    if (activeProject) {
      showImage(activeIndex - 1);
    }
  };

  const showNext = () => {
    if (activeProject) {
      showImage(activeIndex + 1);
    }
  };

  document.querySelectorAll('.project-card[data-project]').forEach(card => {
    const projectKey = card.dataset.project;

    if (!projectData[projectKey]) {
      card.removeAttribute('role');
      card.removeAttribute('tabindex');
      return;
    }

    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');

    card.addEventListener('click', event => {
      if (event.target.closest('a, button, input, select, textarea')) {
        return;
      }

      openLightbox(projectKey, card);
    });

    card.addEventListener('keydown', event => {
      if (event.target !== card) return;

      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openLightbox(projectKey, card);
      }
    });
  });

  if (lightbox) {
    closeButton?.addEventListener('click', closeLightbox);
    previousButton?.addEventListener('click', showPrevious);
    nextButton?.addEventListener('click', showNext);

    lightbox.addEventListener('click', event => {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });

    panel?.addEventListener('click', event => {
      event.stopPropagation();
    });

    document.addEventListener('keydown', event => {
      if (lightbox.hidden) return;

      if (event.key === 'Escape') {
        event.preventDefault();
        closeLightbox();
        return;
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        showPrevious();
        return;
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        showNext();
        return;
      }

      if (event.key === 'Tab') {
        const focusable = [
          closeButton,
          previousButton,
          nextButton
        ].filter(element =>
          element &&
          !element.hidden &&
          !element.disabled &&
          element.getAttribute('aria-hidden') !== 'true'
        );

        if (!focusable.length) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (
          event.shiftKey &&
          document.activeElement === first
        ) {
          event.preventDefault();
          last.focus();
        } else if (
          !event.shiftKey &&
          document.activeElement === last
        ) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  }

  if (viewer) {
    viewer.addEventListener('pointerdown', event => {
      if (
        !activeProject ||
        activeProject.images.length < 2 ||
        event.target.closest('button')
      ) {
        return;
      }

      pointerActive = true;
      pointerId = event.pointerId;
      pointerStartX = event.clientX;
      pointerStartY = event.clientY;

      viewer.classList.add('is-dragging');

      if (viewer.setPointerCapture) {
        viewer.setPointerCapture(event.pointerId);
      }
    });

    viewer.addEventListener('pointerup', event => {
      if (!pointerActive || event.pointerId !== pointerId) return;

      const deltaX = event.clientX - pointerStartX;
      const deltaY = event.clientY - pointerStartY;

      pointerActive = false;
      pointerId = null;

      viewer.classList.remove('is-dragging');

      if (
        Math.abs(deltaX) > 45 &&
        Math.abs(deltaX) > Math.abs(deltaY)
      ) {
        if (deltaX < 0) {
          showNext();
        } else {
          showPrevious();
        }
      }
    });

    const cancelPointer = () => {
      pointerActive = false;
      pointerId = null;
      viewer.classList.remove('is-dragging');
    };

    viewer.addEventListener('pointercancel', cancelPointer);
    viewer.addEventListener('lostpointercapture', cancelPointer);
  }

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
