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
          src: 'assets/img/proyectos/SUBTE.jpeg',
          alt: 'Interior de una estación del Subte de Buenos Aires'
        },
        {
          src: 'assets/img/proyectos/SUBTE1.jpeg',
          alt: 'Otra vista interior del Subte de Buenos Aires'
        }
      ]
    },
    {
      title: 'ROS · Aeropuerto Internacional de Rosario',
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
    }
  ];

  const galleryStyles = document.createElement('style');

  galleryStyles.textContent = `
    .projects-grid .project {
      cursor: pointer;
      transition: transform .2s, box-shadow .2s;
    }

    .projects-grid .project:focus-visible {
      outline: 3px solid var(--red);
      outline-offset: 4px;
    }

    .projects-grid .project:hover {
      box-shadow: 0 14px 28px rgba(0, 0, 0, .3);
    }

    .project .project-main-image {
      display: block;
      width: 100%;
      height: 100%;
      min-height: 0;
      object-fit: cover;
      transition: transform .5s;
    }

    .project .project-image-count {
      position: absolute;
      top: 12px;
      right: 12px;
      z-index: 2;
      padding: 6px 10px;
      border-radius: 4px;
      background: rgba(21, 22, 23, .82);
      color: #fff;
      font-size: 12px;
      font-weight: 600;
    }

    .project.project-empty {
      display: block;
    }

    .project.project-empty::before {
      content: 'Consultar proyecto';
      position: absolute;
      top: 50%;
      left: 50%;
      z-index: 1;
      transform: translate(-50%, -50%);
      padding: 10px 16px;
      border: 1px solid rgba(255, 255, 255, .65);
      color: #fff;
      background: rgba(21, 22, 23, .65);
      font-size: 13px;
      font-weight: 600;
      white-space: nowrap;
    }

    .project figcaption {
      z-index: 3;
    }

    .project-modal {
      position: fixed;
      inset: 0;
      z-index: 1000;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
      background: rgba(0, 0, 0, .82);
      opacity: 0;
      visibility: hidden;
      transition: opacity .2s, visibility .2s;
    }

    .project-modal.is-open {
      opacity: 1;
      visibility: visible;
    }

    .project-modal-dialog {
      position: relative;
      display: flex;
      flex-direction: column;
      width: min(100%, 1000px);
      height: min(760px, calc(100dvh - 32px));
      max-height: calc(100dvh - 32px);
      overflow: hidden;
      background: #f4f4f4;
      box-shadow: 0 20px 60px rgba(0, 0, 0, .4);
      transform: translateY(12px);
      transition: transform .2s;
    }

    .project-modal.is-open .project-modal-dialog {
      transform: translateY(0);
    }

    .project-modal-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 20px;
      flex: 0 0 auto;
      padding: 14px 22px;
      border-bottom: 1px solid #ddd;
    }

    .project-modal-title {
      color: var(--black);
      font-size: clamp(18px, 2vw, 24px);
      font-weight: 800;
    }

    .project-modal-close {
      display: grid;
      place-items: center;
      flex: none;
      width: 40px;
      height: 40px;
      border: 0;
      border-radius: 50%;
      background: #e5e5e5;
      color: #222;
      font-size: 26px;
      line-height: 1;
      cursor: pointer;
    }

    .project-modal-close:hover {
      background: var(--red);
      color: #fff;
    }

    .project-modal-content {
      display: flex;
      flex: 1 1 auto;
      flex-direction: column;
      justify-content: center;
      min-height: 0;
      overflow: hidden;
    }

    .project-modal-image-wrap {
      position: relative;
      display: grid;
      flex: 1 1 auto;
      place-items: center;
      min-height: 0;
      overflow: hidden;
      background: #222;
    }

    .project-modal-image {
      display: block;
      width: 100%;
      height: 100%;
      min-height: 0;
      object-fit: contain;
    }

    .project-modal-empty {
      padding: 30px 24px;
      color: #444;
      text-align: center;
      font-size: 15px;
    }

    .project-modal-thumbnails {
      display: flex;
      flex: 0 0 auto;
      justify-content: center;
      flex-wrap: wrap;
      gap: 8px;
      padding: 10px;
      background: #e8e8e8;
    }

    .project-modal-thumbnail {
      width: 76px;
      height: 48px;
      padding: 0;
      overflow: hidden;
      border: 2px solid transparent;
      background: #333;
      cursor: pointer;
    }

    .project-modal-thumbnail.active {
      border-color: var(--red);
    }

    .project-modal-thumbnail img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .project-modal-footer {
      display: flex;
      flex: 0 0 auto;
      align-items: center;
      justify-content: space-between;
      gap: 20px;
      padding: 12px 22px;
      border-top: 1px solid #ddd;
    }

    .project-modal-footer p {
      color: #444;
      font-size: 14px;
    }

    .project-modal-footer .btn {
      flex: none;
    }

    body.project-modal-open {
      overflow: hidden;
    }

    @media (max-width: 600px) {
      .project-modal {
        padding: 8px;
      }

      .project-modal-dialog {
        width: 100%;
        height: calc(100dvh - 16px);
        max-height: calc(100dvh - 16px);
      }

      .project-modal-header {
        gap: 10px;
        padding: 10px 12px;
      }

      .project-modal-title {
        font-size: 17px;
        line-height: 1.2;
      }

      .project-modal-close {
        width: 36px;
        height: 36px;
      }

      .project-modal-footer {
        align-items: stretch;
        flex-direction: column;
        gap: 8px;
        padding: 10px 12px;
      }

      .project-modal-footer p {
        font-size: 12px;
      }

      .project-modal-footer .btn {
        width: 100%;
        height: 44px;
      }

      .project-modal-thumbnail {
        width: 58px;
        height: 42px;
      }

      .project-modal-thumbnails {
        gap: 5px;
        padding: 7px;
      }
    }
  `;

  document.head.appendChild(galleryStyles);

  const modal = document.createElement('div');

  modal.className = 'project-modal';
  modal.setAttribute('aria-hidden', 'true');

  modal.innerHTML = `
    <div class="project-modal-dialog" role="dialog" aria-modal="true" aria-labelledby="project-modal-title">
      <div class="project-modal-header">
        <h2 class="project-modal-title" id="project-modal-title"></h2>
        <button class="project-modal-close" type="button" aria-label="Cerrar">×</button>
      </div>
      <div class="project-modal-content"></div>
      <div class="project-modal-footer">
        <p>Consultá por este proyecto y nuestros servicios.</p>
        <button class="btn btn-red project-modal-contact" type="button">
          Solicitar información
          <svg class="ico"><use href="#i-arrow"/></svg>
        </button>
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  const modalTitle = modal.querySelector('.project-modal-title');
  const modalContent = modal.querySelector('.project-modal-content');
  const closeButton = modal.querySelector('.project-modal-close');
  const contactButton = modal.querySelector('.project-modal-contact');
  const projectCards = document.querySelectorAll('.projects-grid .project');

  let activeProject = null;
  let previousFocus = null;

  const closeModal = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('project-modal-open');

    if (previousFocus) {
      previousFocus.focus();
    }
  };

  const showProjectImage = (project, imageIndex, thumbnails) => {
    const image = project.images[imageIndex];

    if (!image) return;

    const mainImage = modalContent.querySelector('.project-modal-image');

    if (!mainImage) return;

    mainImage.src = image.src;
    mainImage.alt = image.alt;

    thumbnails.querySelectorAll('button').forEach((button, index) => {
      const active = index === imageIndex;

      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
  };

  const openProject = (project, card) => {
    activeProject = project;
    previousFocus = card;

    modalTitle.textContent = project.title;
    modalContent.replaceChildren();

    if (project.images.length) {
      const imageWrap = document.createElement('div');
      imageWrap.className = 'project-modal-image-wrap';

      const mainImage = document.createElement('img');
      mainImage.className = 'project-modal-image';
      mainImage.src = project.images[0].src;
      mainImage.alt = project.images[0].alt;
      mainImage.decoding = 'async';
      mainImage.fetchPriority = 'high';

      mainImage.addEventListener('error', () => {
        mainImage.remove();

        const fallback = document.createElement('p');
        fallback.className = 'project-modal-empty';
        fallback.textContent = 'No se pudo cargar esta imagen. Verificá que el archivo exista en la ruta indicada.';
        imageWrap.appendChild(fallback);
      }, { once: true });

      imageWrap.appendChild(mainImage);
      modalContent.appendChild(imageWrap);

      const thumbnails = document.createElement('div');
      thumbnails.className = 'project-modal-thumbnails';
      thumbnails.setAttribute('aria-label', 'Imágenes del proyecto');

      project.images.forEach((image, index) => {
        const button = document.createElement('button');
        const thumbnail = document.createElement('img');

        button.type = 'button';
        button.className = 'project-modal-thumbnail';
        button.setAttribute('aria-label', `Ver imagen ${index + 1}`);
        button.setAttribute('aria-pressed', String(index === 0));

        if (index === 0) {
          button.classList.add('active');
        }

        thumbnail.src = image.src;
        thumbnail.alt = '';
        thumbnail.loading = 'eager';
        thumbnail.decoding = 'async';

        button.appendChild(thumbnail);

        button.addEventListener('click', () => {
          showProjectImage(project, index, thumbnails);
        });

        thumbnails.appendChild(button);
      });

      modalContent.appendChild(thumbnails);
    } else {
      const empty = document.createElement('p');
      empty.className = 'project-modal-empty';
      empty.textContent = 'No hay fotografías cargadas para este proyecto. Podés solicitar información mediante el formulario de contacto.';
      modalContent.appendChild(empty);
    }

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('project-modal-open');
    closeButton.focus();
  };

  projectCards.forEach((card, index) => {
    const project = projectData[index];

    if (!project) return;

    const caption = card.querySelector('figcaption');
    const existingImage = card.querySelector('img');

    if (caption) {
      caption.textContent = project.title;
    }

    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `Consultar proyecto: ${project.title}`);

    if (project.images.length) {
      let mainImage = existingImage;

      if (!mainImage) {
        mainImage = document.createElement('img');
        card.insertBefore(mainImage, caption);
      }

      mainImage.className = 'project-main-image';
      mainImage.src = project.images[0].src;
      mainImage.alt = project.images[0].alt;
      mainImage.loading = 'lazy';
      mainImage.decoding = 'async';

      mainImage.addEventListener('error', () => {
        mainImage.hidden = true;
      }, { once: true });

      const count = document.createElement('span');
      count.className = 'project-image-count';
      count.textContent = `${project.images.length} imágenes`;
      card.appendChild(count);
    } else {
      existingImage?.remove();
      card.classList.add('project-empty');
    }

    card.addEventListener('click', () => {
      openProject(project, card);
    });

    card.addEventListener('keydown', event => {
      if (event.target !== card) return;

      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openProject(project, card);
      }
    });
  });

  const preloadProjectImages = () => {
    projectData.forEach(project => {
      project.images.slice(1).forEach(image => {
        const preload = new Image();
        preload.src = image.src;
      });
    });
  };

  if ('requestIdleCallback' in window) {
    requestIdleCallback(preloadProjectImages, { timeout: 2500 });
  } else {
    window.addEventListener('load', () => {
      setTimeout(preloadProjectImages, 500);
    }, { once: true });
  }

  closeButton.addEventListener('click', closeModal);

  modal.addEventListener('click', event => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && modal.classList.contains('is-open')) {
      closeModal();
    }
  });

  contactButton.addEventListener('click', () => {
    if (!activeProject) return;

    const messageField = document.getElementById('f-message');

    if (messageField) {
      messageField.value = `Quiero consultar por el proyecto: ${activeProject.title}.`;
    }

    closeModal();

    document.getElementById('contacto')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });

    messageField?.focus({ preventScroll: true });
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
