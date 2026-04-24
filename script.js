/* ===================================================
   MERCEARIA DO DIMAS – script.js
   Funcionalidades: menu, scroll, filtro, formulário
   =================================================== */

/* ── Ano atual no footer ── */
document.getElementById('anoAtual').textContent = new Date().getFullYear();

/* ══════════════════════════════════════════
   1. MENU HAMBURGER (mobile)
══════════════════════════════════════════ */
const hamburger = document.getElementById('hamburger');
const navMobile = document.getElementById('navMobile');

hamburger.addEventListener('click', () => {
  const isOpen = navMobile.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
});

/* Fecha o menu ao clicar em qualquer link mobile */
navMobile.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navMobile.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', false);
  });
});

/* ══════════════════════════════════════════
   2. HEADER COM SOMBRA AO FAZER SCROLL
══════════════════════════════════════════ */
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

/* ══════════════════════════════════════════
   3. SCROLL SUAVE para links do menu
      (complementa o scroll-behavior CSS,
       garantindo compatibilidade total)
══════════════════════════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;

    const target = document.querySelector(targetId);
    if (!target) return;

    e.preventDefault();

    const headerH = header.offsetHeight;
    const offsetTop = target.getBoundingClientRect().top + window.scrollY - headerH - 8;

    window.scrollTo({ top: offsetTop, behavior: 'smooth' });
  });
});

/* ══════════════════════════════════════════
   4. FILTRO DE PRODUTOS
══════════════════════════════════════════ */
const filterBtns  = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    /* Atualiza botão ativo */
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    productCards.forEach(card => {
      if (filter === 'todos' || card.dataset.cat === filter) {
        card.classList.remove('hidden');
        /* Pequena animação de entrada */
        card.style.animation = 'none';
        card.offsetHeight; /* reflow */
        card.style.animation = 'fadeUp 0.35s ease both';
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

/* ══════════════════════════════════════════
   5. ANIMAÇÃO "REVEAL" AO FAZER SCROLL
══════════════════════════════════════════ */
const revealEls = document.querySelectorAll(
  '.product-card, .info-item, .sobre-img-wrap, .sobre-text, .badge-item'
);

/* Adiciona classe reveal a todos */
revealEls.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      /* Atraso escalonado para elementos irmãos */
      const siblings = [...entry.target.parentElement.children];
      const idx = siblings.indexOf(entry.target);
      entry.target.style.transitionDelay = `${idx * 0.06}s`;
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => observer.observe(el));

/* ══════════════════════════════════════════
   6. VALIDAÇÃO DO FORMULÁRIO DE CONTATO
══════════════════════════════════════════ */
const form        = document.getElementById('contatoForm');
const inputNome   = document.getElementById('nome');
const inputMsg    = document.getElementById('mensagem');
const erroNome    = document.getElementById('erroNome');
const erroMsg     = document.getElementById('erroMensagem');
const formSuccess = document.getElementById('formSuccess');

/* Validação em tempo real */
inputNome.addEventListener('input', () => validateField(inputNome, erroNome, 'Por favor, informe seu nome.'));
inputMsg.addEventListener('input',  () => validateField(inputMsg,  erroMsg,  'Por favor, escreva uma mensagem.'));

function validateField(input, errorEl, message) {
  const empty = input.value.trim() === '';
  input.classList.toggle('invalid', empty);
  errorEl.textContent = empty ? message : '';
  return !empty;
}

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const nomeOk = validateField(inputNome, erroNome, 'Por favor, informe seu nome.');
  const msgOk  = validateField(inputMsg,  erroMsg,  'Por favor, escreva uma mensagem.');

  if (!nomeOk || !msgOk) {
    /* Foca no primeiro campo inválido */
    if (!nomeOk) inputNome.focus();
    else inputMsg.focus();
    return;
  }

  /* Simula envio bem-sucedido */
  const btnEnviar = form.querySelector('button[type="submit"]');
  btnEnviar.textContent = 'Enviando…';
  btnEnviar.disabled = true;

  setTimeout(() => {
    form.reset();
    btnEnviar.textContent = 'Enviar mensagem';
    btnEnviar.disabled = false;
    formSuccess.classList.add('show');

    /* Esconde a mensagem de sucesso após 5 segundos */
    setTimeout(() => formSuccess.classList.remove('show'), 5000);
  }, 800);
});

/* ══════════════════════════════════════════
   7. BOTÃO WHATSAPP – UTM / mensagem padrão
      (já configurado no HTML, este bloco
       serve para personalizar dinamicamente
       se quiser mudar a mensagem no futuro)
══════════════════════════════════════════ */
const btnWhatsapp = document.getElementById('btnWhatsapp');
if (btnWhatsapp) {
  btnWhatsapp.addEventListener('click', () => {
    /* Rastrea clique (pode integrar GA/GTM aqui) */
    console.info('[Mercearia do Dimas] Clique no WhatsApp registrado.');
  });
}
