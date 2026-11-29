// Script único do site (sem scripts inline, compatível com CSP script-src 'self').
// Melhoria progressiva: o site funciona sem JavaScript.
(function () {
  'use strict';

  document.documentElement.classList.add('js');

  document.addEventListener('DOMContentLoaded', function () {
    var menuButton = document.querySelector('[data-menu-toggle]');
    var menu = document.querySelector('[data-menu]');
    if (menuButton && menu) {
      menuButton.addEventListener('click', function () {
        var isOpen = menu.classList.toggle('is-open');
        menuButton.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
      document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && menu.classList.contains('is-open')) {
          menu.classList.remove('is-open');
          menuButton.setAttribute('aria-expanded', 'false');
          menuButton.focus();
        }
      });
    }

    // Confirmação antes de ações destrutivas. O texto vem de atributo data-* já escapado no servidor
    // e é exibido com window.confirm (texto puro, nunca interpretado como HTML).
    document.querySelectorAll('form[data-confirm]').forEach(function (form) {
      form.addEventListener('submit', function (event) {
        if (!window.confirm(form.getAttribute('data-confirm') || 'Confirmar?')) {
          event.preventDefault();
        }
      });
    });

    // Evita envio duplicado por clique repetido.
    document.querySelectorAll('form').forEach(function (form) {
      form.addEventListener('submit', function (event) {
        if (event.defaultPrevented) return;
        if (form.dataset.submitting === 'true') {
          event.preventDefault();
          return;
        }
        form.dataset.submitting = 'true';
        window.setTimeout(function () { form.dataset.submitting = 'false'; }, 4000);
      });
    });
  });
})();
