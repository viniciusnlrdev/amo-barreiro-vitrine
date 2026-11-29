// Versão de demonstração (GitHub Pages): não há servidor, então nenhum formulário é enviado.
// Entrar/cadastrar levam às telas de exemplo; os demais formulários mostram um aviso.
(function () {
  'use strict';
  function showToast(message) {
    var toast = document.querySelector('.demo-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'demo-toast';
      toast.setAttribute('role', 'status');
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(function () { toast.classList.remove('is-visible'); }, 3500);
  }
  document.addEventListener('submit', function (event) {
    var form = event.target;
    event.preventDefault();
    event.stopImmediatePropagation();
    var redirect = form.getAttribute('data-demo-redirect');
    if (redirect) {
      window.location.href = redirect;
      return;
    }
    showToast('Demonstração: na versão completa do site esta ação é salva de verdade.');
  }, true);
})();
