'use strict';

const CONFIG = {
  whatsapp: '', // Ingresar número con código de país, sin + ni espacios.
};

document.addEventListener('DOMContentLoaded', () => {
  // Año del footer
  const year = document.getElementById('year');

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Menú móvil
  const menuToggle = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.navigation');

  if (menuToggle && navigation) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navigation.classList.toggle('active');

      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute(
        'aria-label',
        isOpen ? 'Cerrar menú' : 'Abrir menú'
      );
    });

    navigation.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navigation.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Abrir menú');
      });
    });
  }

  // Formulario de contacto por WhatsApp
  const contactForm = document.getElementById('contact-form');

  if (contactForm) {
    contactForm.addEventListener('submit', event => {
      event.preventDefault();

      if (!CONFIG.whatsapp) {
        alert('El número de WhatsApp todavía no está configurado.');
        return;
      }

      if (!contactForm.reportValidity()) {
        return;
      }

      const formData = new FormData(contactForm);

      const message = [
        'Hola, quiero solicitar un presupuesto.',
        '',
        `Nombre: ${formData.get('name')}`,
        `Servicio: ${formData.get('service')}`,
        `Localidad: ${formData.get('location')}`,
        `Descripción: ${formData.get('message') || 'Sin especificar'}`
      ].join('\n');

      const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(message)}`;

      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }
});

