// Pedro Rodrigues Pereira — Engenheiro Civil
// JS mínimo: ano automático no rodapé + revelação suave ao rolar a página.

document.addEventListener('DOMContentLoaded', function () {

  // Ano atual no rodapé
  var anoEl = document.getElementById('ano');
  if (anoEl) {
    anoEl.textContent = new Date().getFullYear();
  }

  // Revelação suave dos blocos de conteúdo ao entrarem na tela
  var targets = document.querySelectorAll(
    '.section__content, .hero__inner'
  );

  targets.forEach(function (el) {
    el.classList.add('reveal');
  });

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    targets.forEach(function (el) { observer.observe(el); });
  } else {
    // Sem suporte: apenas mostra tudo
    targets.forEach(function (el) { el.classList.add('is-visible'); });
  }

});
