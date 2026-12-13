'use strict';

// Só ativa o efeito de revelar elementos quando o JavaScript está disponível.
document.documentElement.classList.add('js-ready');

const portfolioProjects = [

  {
    id: 'escola-organizada',
    number: '01',
    name: 'Escola Organizada',
    category: 'Projeto acadêmico em equipe',

    description: 'Uma plataforma de organização escolar que ajuda estudantes a gerenciar atividades, provas, trabalhos e projetos. Seu diferencial é o sistema de prioridade, que considera diferentes fatores para ajudar a identificar o que precisa de atenção primeiro.',

    technologies: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'React Router',
      'Lucide React',
      'LocalStorage'
    ],

    featuresLabel: 'Principais funcionalidades',

    features: [
      'Cadastro e gerenciamento de atividades',
      'Sistema de prioridade por diferentes critérios',
      'Calendário escolar',
      'Projetos divididos em etapas',
      'Acompanhamento de progresso',
      'Alertas de possíveis acúmulos',
      'Estatísticas de atividades e projetos'
    ],

    image: 'img/escola-organizada.png',
    mockup: 'escola-organizada',

    links: {
      demo: '',
      repo: ''
    },

    // Fatores utilizados pelo sistema de prioridades
    priorityFactors: [
      'Prazo de entrega',
      'Dificuldade',
      'Importância',
      'Tempo estimado'
    ],

    // Mantido para compatibilidade com a estrutura anterior
    flow: [
      'Prazo de entrega',
      'Dificuldade',
      'Importância',
      'Tempo estimado'
    ],

    caseStudy: {
      context: 'Criar uma plataforma para ajudar estudantes a organizar sua rotina escolar, reunindo atividades, provas, trabalhos e projetos em um só lugar.',

      challenge: 'A dificuldade de organizar diferentes atividades,
                identificar prioridades e administrar prazos. A proposta é transformar uma simples lista de tarefas em
                um plano de ação, ajudando o estudante a evitar o acúmulo de atividades.',

      development: 'React e TypeScript na construção da aplicação, Vite
                como ferramenta de desenvolvimento e Tailwind CSS para estilização. Também foram utilizados React
                Router, Lucide React e LocalStorage.',

      learning: 'Desenvolver uma aplicação orientada à resolução de
                problemas reais, trabalhando com gerenciamento de atividades, cálculo de prioridades, organização de
                projetos e armazenamento de dados no navegador.'
    }
  },
];

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

// Header: fundo mais sólido ao rolar e navegação compacta em telas pequenas.
const header = $('.site-header');
const menuButton = $('.mobile-menu-button');
const mobileMenu = $('#menu-mobile');
const updateHeader = () => header.classList.toggle('scrolled', window.scrollY > 12);
updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });
menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Abrir menu' : 'Fechar menu');
  $('.menu-icon', menuButton).textContent = isOpen ? '☰' : '×';
  mobileMenu.hidden = isOpen;
  header.classList.toggle('menu-open', !isOpen);
});
$$('#menu-mobile a').forEach(link => link.addEventListener('click', () => {
  mobileMenu.hidden = true;
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Abrir menu');
  $('.menu-icon', menuButton).textContent = '☰';
  header.classList.remove('menu-open');
}));

// Revelações discretas quando as seções entram na área visível.
const revealItems = $$('.reveal');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
  revealItems.forEach(item => revealObserver.observe(item));
} else {
  revealItems.forEach(item => item.classList.add('is-visible'));
}

// Abas dos estudos de caso.
const caseTabs = $$('.project-tabs button');
const caseFieldElements = $$('[data-case-field]');
const caseFlowProject = $('[data-flow-project]');
const caseFlowSteps = $('[data-flow-steps]');
const caseVisual = $('.flow-card .case-visual');
function previewMarkup(project) {
  const label = project.mockup === 'frequencia' ? 'sistema de frequência · registros' : 'barbearia · início';
  const app = project.mockup === 'frequencia'
    ? `<div class="mockup-content"><aside class="mock-sidebar"><b></b><i></i><i></i><i></i><i></i></aside><div class="mock-main"><div class="mock-heading"><i></i><b></b></div><div class="mock-stats"><i></i><i></i><i></i></div><div class="mock-rows"><i></i><i></i><i></i><i></i><i></i></div></div></div>`
    : `<div class="barber-mock"><div class="barber-nav"><b>✂</b><i></i><i></i><i></i></div><div class="barber-title">Estilo<span>.</span><small></small><small></small><b></b></div><div class="barber-services"><i></i><i></i><i></i></div></div>`;
  return `<div class="visual-grid"></div><div class="mockup-glow"></div><div class="browser-frame"><div class="browser-bar"><i></i><i></i><i></i><span>${label}</span></div>${app}</div><span class="visual-caption">PRÉVIA ILUSTRATIVA</span>`;
}
function renderProjectVisual(element, project) {
  const hasImage = Boolean(project.image);
  element.classList.toggle('project-shot', hasImage);
  element.classList.toggle('visual-frequencia', !hasImage && project.mockup === 'frequencia');
  element.classList.toggle('visual-barber', !hasImage && project.mockup === 'barbearia');
  if (hasImage) {
    element.setAttribute('aria-label', `Prévia do projeto ${project.name}`);
    element.innerHTML = `<img src="${escapeHTML(project.image)}" alt="Prévia do projeto ${escapeHTML(project.name)}">`;
    return;
  }
  element.setAttribute('aria-label', `Prévia ilustrativa do projeto ${project.name}`);
  element.innerHTML = previewMarkup(project);
}
function setCaseStudy(projectIndex) {
  const project = portfolioProjects[projectIndex];
  if (!project) return;
  caseTabs.forEach((button, index) => {
    const active = index === projectIndex;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  caseFieldElements.forEach(element => {
    const key = element.dataset.caseField;
    element.textContent = project.caseStudy[key];
  });
  caseFlowProject.textContent = project.name;
  caseFlowSteps.innerHTML = project.flow.map(stage => `<li>${escapeHTML(stage)}</li>`).join('');
  renderProjectVisual(caseVisual, project);
}
caseTabs.forEach((button, index) => button.addEventListener('click', () => setCaseStudy(index)));

// Modal de projeto: replica a janela de detalhes e fecha por botão, fundo ou Escape.
const modal = $('#project-modal');
const modalDialog = $('.project-modal', modal);
const modalClose = $('.modal-close', modal);
let previousFocus = null;
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
}
function openProject(index) {
  const project = portfolioProjects[index];
  if (!project) return;
  previousFocus = document.activeElement;
  $('#modal-number').textContent = `PROJETO ${project.number}`;
  $('#modal-category').textContent = project.category;
  $('#modal-status').textContent = project.status;
  $('#modal-title').textContent = project.name;
  $('#modal-description').textContent = project.description;
  $('#modal-features-label').textContent = project.featuresLabel.toUpperCase();
  $('#modal-features').innerHTML = project.features.map(feature => `<li>${escapeHTML(feature)}</li>`).join('');
  $('#modal-technologies').innerHTML = project.technologies.map(tech => `<span>${escapeHTML(tech)}</span>`).join('');
  const visual = $('#modal-visual');
  renderProjectVisual(visual, project);
  modal.hidden = false;
  document.body.classList.add('modal-open');
  modalClose.focus();
}
function closeProject() {
  modal.hidden = true;
  document.body.classList.remove('modal-open');
  if (previousFocus && typeof previousFocus.focus === 'function') previousFocus.focus();
}
$$('.open-project').forEach(button => button.addEventListener('click', () => openProject(Number(button.dataset.project))));
$$('.project-card').forEach(card => card.addEventListener('click', event => {
  if (event.target.closest('button')) return;
  openProject(Number(card.dataset.project));
}));
modalClose.addEventListener('click', closeProject);
modal.addEventListener('click', event => { if (event.target === modal) closeProject(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && !modal.hidden) closeProject(); });
$('#modal-process-link').addEventListener('click', closeProject);

// Contatos ainda não preenchidos no conteúdo de origem: os botões mantêm o aviso original.
function showToast(message) {
  const toast = $('#toast-message');
  toast.textContent = message;
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => { toast.textContent = ''; }, 4200);
}
$('#contact-primary').addEventListener('click', () => showToast('Os dados de contato serão adicionados em breve.'));
$('#copy-email').addEventListener('click', async () => {
  const email = '';
  if (!email.trim()) {
    showToast('Os dados de contato serão adicionados em breve.');
    return;
  }
  try {
    await navigator.clipboard.writeText(email.trim());
    showToast('E-mail copiado!');
  } catch {
    showToast('Não foi possível copiar. Selecione o e-mail e copie manualmente.');
  }
});
$('#current-year').textContent = String(new Date().getFullYear());

// Evita que links sem destino ou botões em branco pareçam ativos.
$$('a[href^="#"]').forEach(link => link.addEventListener('click', event => {
  const target = $(link.getAttribute('href'));
  if (target) {
    event.preventDefault();
    target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    if (history.replaceState) history.replaceState(null, '', link.getAttribute('href'));
  }
}));
