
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

  const projectData = [
    {
      title: 'Subte de Buenos Aires',
      images: [
        {
          src: 'img/proyectos/SUBTE.jpeg',
          alt: 'Interior de una estación del Subte de Buenos Aires'
        },
        {
          src: 'img/proyectos/SUBTE1.jpeg',
          alt: 'Otra vista interior del Subte de Buenos Aires'
        }
      ]
    },
    {
      title: 'Aeropuerto Internacional de Rosario',
      images: [
        {
          src: 'img/proyectos/ROS.jpeg',
          alt: 'Interior del Aeropuerto Internacional de Rosario'
        },
        {
          src: 'img/proyectos/ROS1.jpeg',
          alt: 'Otra vista del Aeropuerto Internacional de Rosario'
        }
      ]
    },
    {
      title: 'Museo de la Pasión Boquense',
      images: []
    },
    {
      title: 'Gobierno de la Ciudad de Buenos Aires',
      images: []
    },
    {
      title: 'DOT Baires Shopping',
      images: [
        {
          src: 'img/proyectos/DOT.jpeg',
          alt: 'Interior de DOT Baires Shopping'
        },
        {
          src: 'img/proyectos/DOT2.jpeg',
          alt: 'Atrio y escaleras de DOT Baires Shopping'
        },
        {
          src: 'img/proyectos/DOT3.jpeg',
          alt: 'Espacios interiores de DOT Baires Shopping'
        },
        {
          src: 'img/proyectos/DOT4.jpeg',
          alt: 'Otra vista interior de DOT Baires Shopping'
        }
      ]
    }
  ];

  const galleryStyles = document.createElement('style');

  galleryStyles.textContent = `
    .project {
      display: flex;
      flex-direction: column;
    }

    .project .project-main-image {
      display: block;
      width: 100%;
      height: calc(100% - 78px);
      min-height: 0;
      flex: 1;
      object-fit: cover;
      transition: opacity .2s;
    }

    .project .project-thumbnails {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 38px;
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 7px;
      padding: 4px 8px;
      background: rgba(21, 22, 23, .82);
      z-index: 2;
    }

    .project .project-thumbnail {
      width: 48px;
      height: 30px;
      padding: 0;
      border: 2px solid transparent;
      border-radius: 3px;
      overflow: hidden;
      background: #333;
      cursor: pointer;
      opacity: .75;
      transition: opacity .2s, border-color .2s;
    }

    .project .project-thumbnail img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transform: none;
    }

    .project .project-thumbnail:hover,
    .project .project-thumbnail.active {
      opacity: 1;
      border-color: var(--red);
    }

    .project figcaption {
      z-index: 3;
    }

    .project.project-empty {
      display: block;
    }

    .project.project-empty figcaption {
      bottom: 0;
    }

    @media (max-width: 900px) {
      .project .project-thumbnail {
        width: 42px;
        height: 27px;
      }

      .project .project-thumbnails {
        gap: 5px;
      }
    }

    @media (max-width: 480px) {
      .project .project-thumbnail {
        width: 36px;
        height: 24px;
      }

      .project .project-thumbnails {
        gap: 4px;
        padding: 4px;
      }
    }
  `;

  document.head.appendChild(galleryStyles);

  const projectCards = document.querySelectorAll('.projects-grid .project');

  projectCards.forEach((card, index) => {
    const project = projectData[index];

    if (!project) return;

    const caption = card.querySelector('figcaption');
    const mainImage = card.querySelector('img');

    if (caption) {
      caption.textContent = project.title;
    }

    if (!project.images.length) {
      mainImage?.remove();
      card.classList.add('project-empty');
      return;
    }

    if (!mainImage) return;

    mainImage.removeAttribute('onerror');
    mainImage.removeAttribute('srcset');
    mainImage.classList.add('project-main-image');

    const thumbnails = document.createElement('div');
    thumbnails.className = 'project-thumbnails';
    thumbnails.setAttribute('aria-label', `Imágenes de ${project.title}`);

    const changeImage = (imageData, button) => {
      mainImage.src = imageData.src;
      mainImage.alt = imageData.alt;

      thumbnails.querySelectorAll('.project-thumbnail').forEach(item => {
        item.classList.remove('active');
        item.setAttribute('aria-pressed', 'false');
      });

      button.classList.add('active');
      button.setAttribute('aria-pressed', 'true');
    };

    project.images.forEach((imageData, imageIndex) => {
      const button = document.createElement('button');
      const thumbnail = document.createElement('img');

      button.type = 'button';
      button.className = 'project-thumbnail';
      button.setAttribute('aria-label', `Ver imagen ${imageIndex + 1} de ${project.title}`);
      button.setAttribute('aria-pressed', String(imageIndex === 0));

      if (imageIndex === 0) {
        button.classList.add('active');
      }

      thumbnail.src = imageData.src;
      thumbnail.alt = '';
      thumbnail.loading = 'lazy';
      thumbnail.draggable = false;

      button.appendChild(thumbnail);

      button.addEventListener('mouseenter', () => {
        changeImage(imageData, button);
      });

      button.addEventListener('focus', () => {
        changeImage(imageData, button);
      });

      button.addEventListener('click', () => {
        changeImage(imageData, button);
      });

      thumbnails.appendChild(button);
    });

    const firstImage = project.images[0];

    mainImage.src = firstImage.src;
    mainImage.alt = firstImage.alt;
    mainImage.loading = 'lazy';
    mainImage.draggable = false;

    card.insertBefore(thumbnails, caption);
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
