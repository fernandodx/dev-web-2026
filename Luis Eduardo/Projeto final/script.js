/* ── CONFIGURAÇÃO ── edite o WhatsApp com seu número (DDI + DDD + número) ── */
const WHATSAPP = "5511999999999";
const EMAIL    = "eduardoluiscruz575@gmail.com";


/* ── PROJETOS (renderizados dinamicamente sem alterar o index.html) ── */
const PROJETOS = [
  {
    categoria: "2026 · Em Sala",
    titulo: "Resgate 2 — Página de Filme",
    descricao: "Página web sobre o filme Resgate 2 (2023), construída com HTML5 semântico, CSS modular com variáveis, Flexbox, Grid e layout responsivo.",
    icone: "bi-film",
    tecnologias: ["HTML5", "CSS3", "Flexbox & Grid"],
    link: "https://github.com/luis-xrm/dev-web-2026/tree/main/Luis%20Eduardo/Atividades/Atividade-filme",
    textoLink: "Ver no GitHub"
  },
  {
    categoria: "2026 · Em Sala",
    titulo: "Magnatas do Crime — Página de Série",
    descricao: "Página dedicada à série Magnatas do Crime feita com HTML5 semântico e Bootstrap 5, com breadcrumb, carrossel de destaques e cards do elenco.",
    icone: "bi-tv",
    tecnologias: ["HTML5", "Bootstrap 5", "Carousel"],
    link: "https://github.com/luis-xrm/dev-web-2026/tree/main/Luis%20Eduardo/Atividades/Atividade-Serie",
    textoLink: "Ver no GitHub"
  },
  {
    categoria: "2026 · Em Sala",
    titulo: "Lista de Tarefas (To-Do List)",
    descricao: "Aplicação interativa de tarefas desenvolvida em aula com manipulação do DOM, eventos, marcação de conclusão, exclusão e persistência no LocalStorage.",
    icone: "bi-check2-square",
    tecnologias: ["HTML5", "Bootstrap", "JavaScript"],
    link: "https://github.com/luis-xrm/dev-web-2026/tree/main/Luis%20Eduardo/Aulas/aula-js",
    textoLink: "Ver no GitHub"
  },
  {
    categoria: "2026 · UI/UX Design",
    titulo: "Design System & Protótipo no Figma",
    descricao: "Design System completo com variáveis de cores (Light e Dark), escala tipográfica, componentes reutilizáveis e protótipo navegável no Figma.",
    icone: "bi-palette",
    tecnologias: ["Figma", "Design System", "Protótipo"],
    link: "https://www.figma.com/design/J1EALLneDNDZ7lyRdGeWSn/Sem-t%C3%ADtulo?node-id=0-1&p=f&t=viN0bwyOGvlKV0Kp-0",
    textoLink: "Abrir no Figma"
  },
  {
    categoria: "2026 · Projeto Pessoal",
    titulo: "Portfólio Pessoal Interativo",
    descricao: "Site pessoal responsivo em tema dark violeta com Bootstrap 5, validação de formulário em JavaScript e envio integrado para WhatsApp e E-mail.",
    icone: "bi-code-slash",
    tecnologias: ["HTML5", "CSS3", "Bootstrap 5", "JavaScript"],
    link: "https://github.com/luis-xrm/dev-web-2026/tree/main/Luis%20Eduardo/Projeto%20final",
    textoLink: "Ver Repositório"
  }
];

function renderizarProjetos() {
  var container = document.querySelector('#projetos .row');
  if (!container) return;

  container.innerHTML = '';

  PROJETOS.forEach(function(projeto) {
    var col = document.createElement('div');
    col.className = 'col-12 col-sm-6 col-lg-4';

    var card = document.createElement('div');
    card.className = 'card h-100 border-0 rounded-4 overflow-hidden card-dark card-projeto';

    var topo = document.createElement('div');
    topo.className = 'card-topo';
    var icone = document.createElement('i');
    icone.className = 'bi ' + projeto.icone;
    topo.appendChild(icone);

    var body = document.createElement('div');
    body.className = 'card-body d-flex flex-column gap-2';

    var cat = document.createElement('small');
    cat.className = 'text-primary fw-bold text-uppercase';
    cat.textContent = projeto.categoria;

    var titulo = document.createElement('h5');
    titulo.className = 'card-title text-white mb-0';
    titulo.textContent = projeto.titulo;

    var desc = document.createElement('p');
    desc.className = 'card-text text-secondary small flex-grow-1 mb-2';
    desc.textContent = projeto.descricao;

    var badges = document.createElement('div');
    badges.className = 'd-flex flex-wrap gap-1';
    projeto.tecnologias.forEach(function(tec) {
      var badge = document.createElement('span');
      badge.className = 'badge text-bg-primary';
      badge.textContent = tec;
      badges.appendChild(badge);
    });

    body.appendChild(cat);
    body.appendChild(titulo);
    body.appendChild(desc);
    body.appendChild(badges);

    var footer = document.createElement('div');
    footer.className = 'card-footer card-footer-dark border-top px-3 py-3';
    var link = document.createElement('a');
    link.href = projeto.link;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.className = 'btn btn-outline-primary btn-sm rounded-pill px-3 fw-semibold';
    link.innerHTML = '<i class="bi bi-box-arrow-up-right me-1"></i>' + projeto.textoLink;
    footer.appendChild(link);

    card.appendChild(topo);
    card.appendChild(body);
    card.appendChild(footer);
    col.appendChild(card);
    container.appendChild(col);
  });
}


/* ── VALIDAÇÃO ── */
function validar() {
  var nome     = document.getElementById('campo-nome').value.trim();
  var email    = document.getElementById('campo-email').value.trim();
  var assunto  = document.getElementById('campo-assunto').value.trim();
  var mensagem = document.getElementById('campo-mensagem').value.trim();

  // Limpa erros anteriores
  document.getElementById('campo-nome').classList.remove('campo-invalido');
  document.getElementById('campo-email').classList.remove('campo-invalido');
  document.getElementById('campo-assunto').classList.remove('campo-invalido');
  document.getElementById('campo-mensagem').classList.remove('campo-invalido');
  document.getElementById('erro-nome').classList.add('d-none');
  document.getElementById('erro-email').classList.add('d-none');
  document.getElementById('erro-assunto').classList.add('d-none');
  document.getElementById('erro-mensagem').classList.add('d-none');
  document.getElementById('alerta-erro').classList.add('d-none');

  var ok = true;

  // Verifica cada campo
  if (nome === '') {
    document.getElementById('campo-nome').classList.add('campo-invalido');
    document.getElementById('erro-nome').classList.remove('d-none');
    ok = false;
  }

  if (email === '' || email.indexOf('@') === -1) {
    document.getElementById('campo-email').classList.add('campo-invalido');
    document.getElementById('erro-email').classList.remove('d-none');
    ok = false;
  }

  if (assunto === '') {
    document.getElementById('campo-assunto').classList.add('campo-invalido');
    document.getElementById('erro-assunto').classList.remove('d-none');
    ok = false;
  }

  if (mensagem === '' || mensagem.length < 10) {
    document.getElementById('campo-mensagem').classList.add('campo-invalido');
    document.getElementById('erro-mensagem').classList.remove('d-none');
    ok = false;
  }

  if (!ok) {
    document.getElementById('alerta-erro').classList.remove('d-none');
  }

  return ok;
}


/* ── ENVIO PELO WHATSAPP ── */
document.getElementById('btn-whatsapp').addEventListener('click', function() {
  if (!validar()) return;

  var nome     = document.getElementById('campo-nome').value.trim();
  var email    = document.getElementById('campo-email').value.trim();
  var assunto  = document.getElementById('campo-assunto').value.trim();
  var mensagem = document.getElementById('campo-mensagem').value.trim();

  var texto = 'Olá! Meu nome é ' + nome + '.\n\nAssunto: ' + assunto + '\n\n' + mensagem + '\n\nRetorno: ' + email;
  window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(texto), '_blank');
  document.getElementById('form-contato').reset();
});


/* ── ENVIO POR E-MAIL ── */
document.getElementById('btn-email').addEventListener('click', function() {
  if (!validar()) return;

  var nome     = document.getElementById('campo-nome').value.trim();
  var email    = document.getElementById('campo-email').value.trim();
  var assunto  = document.getElementById('campo-assunto').value.trim();
  var mensagem = document.getElementById('campo-mensagem').value.trim();

  var corpo = 'Olá!\n\nMeu nome é ' + nome + ' (' + email + ').\n\n' + mensagem;
  window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(assunto) + '&body=' + encodeURIComponent(corpo);
});


/* ── EVITA SUBMIT PADRÃO DO FORMULÁRIO ── */
document.getElementById('form-contato').addEventListener('submit', function(e) {
  e.preventDefault();
  validar();
});


/* ── FALLBACK DE IMAGENS LOCAIS (para funcionar também no GitHub Pages) ── */
document.querySelectorAll('img').forEach(function(img) {
  function usarFallback() {
    if (img.dataset.fallbackAplicado) return;
    img.dataset.fallbackAplicado = 'true';
    img.src = 'assets/img/user.jpg';
  }
  img.addEventListener('error', usarFallback);
  if (img.complete && img.naturalWidth === 0) {
    usarFallback();
  }
});


/* ── FECHAR MENU MOBILE AO CLICAR NUM LINK ── */
document.querySelectorAll('#menu .nav-link').forEach(function(link) {
  link.addEventListener('click', function() {
    var instancia = bootstrap.Collapse.getInstance(document.getElementById('menu'));
    if (instancia) instancia.hide();
  });
});


/* ── INICIALIZAÇÃO ── */
renderizarProjetos();
