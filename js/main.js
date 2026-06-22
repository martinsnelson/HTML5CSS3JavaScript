/* ============================================================
   DevMartins — Script Principal
   Arquivo: js/main.js
   Responsabilidades:
     - Menu hambúrguer (abrir/fechar)
     - Marcação do link ativo no menu
   ============================================================ */
'use strict';

/* ----- Menu Hambúrguer ----- */
(function () {
  var toggle   = document.getElementById('menuToggle');
  var navLinks = document.getElementById('navLinks');

  if (!toggle || !navLinks) return;

  function fecharMenu() {
    navLinks.classList.remove('aberto');
    toggle.classList.remove('aberto');
    toggle.setAttribute('aria-expanded', 'false');
  }

  function abrirMenu() {
    navLinks.classList.add('aberto');
    toggle.classList.add('aberto');
    toggle.setAttribute('aria-expanded', 'true');
  }

  /* Clique no botão hambúrguer */
  toggle.addEventListener('click', function (e) {
    e.stopPropagation();
    if (navLinks.classList.contains('aberto')) {
      fecharMenu();
    } else {
      abrirMenu();
    }
  });

  /* Fechar ao clicar em qualquer link do menu */
  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', fecharMenu);
  });

  /* Fechar ao clicar fora do menu */
  document.addEventListener('click', function (e) {
    if (!toggle.contains(e.target) && !navLinks.contains(e.target)) {
      fecharMenu();
    }
  });
})();

/* ----- Link Ativo no Menu ----- */
(function () {
  /* Obtém o nome do arquivo da URL atual */
  var paginaAtual = window.location.pathname.split('/').pop() || 'index.html';

  document.querySelectorAll('.nav-links a').forEach(function (link) {
    if (link.getAttribute('href') === paginaAtual) {
      link.classList.add('ativo');
    }
  });
})();
