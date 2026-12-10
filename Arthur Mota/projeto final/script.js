/* ── CONFIGURAÇÃO ── edite só estas duas linhas (WhatsApp com DDI 55 + DDD) ── */
const WHATSAPP = "5561999827098";
const EMAIL    = "arthurpereiramt3@gmail.com";


/* ── REFERÊNCIAS DO FORMULÁRIO ── */
const form       = document.getElementById('form-contato');
const alertaErro = document.getElementById('alerta-erro');
const campos = [
  { inputId: 'campo-nome',     erroId: 'erro-nome' },
  { inputId: 'campo-email',    erroId: 'erro-email' },
  { inputId: 'campo-assunto',  erroId: 'erro-assunto' },
  { inputId: 'campo-mensagem', erroId: 'erro-mensagem' }
];


/* ── FUNÇÕES AUXILIARES ── */
function obterDados() {
  return {
    nome:     document.getElementById('campo-nome').value.trim(),
    email:    document.getElementById('campo-email').value.trim(),
    assunto:  document.getElementById('campo-assunto').value.trim(),
    mensagem: document.getElementById('campo-mensagem').value.trim()
  };
}

function definirErro(inputId, erroId, temErro) {
  var campo = document.getElementById(inputId);
  var erro  = document.getElementById(erroId);
  if (!campo || !erro) return;

  campo.classList.toggle('campo-invalido', temErro);
  erro.classList.toggle('d-none', !temErro);
}

function limparErros() {
  campos.forEach(function(item) {
    definirErro(item.inputId, item.erroId, false);
  });
  if (alertaErro) alertaErro.classList.add('d-none');
}

function emailValido(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}


/* ── VALIDAÇÃO ── */
function validar() {
  var dados = obterDados();
  limparErros();

  var erroNome     = dados.nome === '';
  var erroEmail    = !emailValido(dados.email);
  var erroAssunto  = dados.assunto === '';
  var erroMensagem = dados.mensagem.length < 10;

  definirErro('campo-nome',     'erro-nome',     erroNome);
  definirErro('campo-email',    'erro-email',    erroEmail);
  definirErro('campo-assunto',  'erro-assunto',  erroAssunto);
  definirErro('campo-mensagem', 'erro-mensagem', erroMensagem);

  var ok = !(erroNome || erroEmail || erroAssunto || erroMensagem);

  if (!ok && alertaErro) {
    alertaErro.classList.remove('d-none');
  }

  return ok;
}


/* ── EVENTOS DO FORMULÁRIO ── */
if (form) {
  // Evita recarregar a página caso o usuário aperte Enter dentro de um campo
  form.addEventListener('submit', function(evento) {
    evento.preventDefault();
  });

  // Limpa o destaque de erro do campo assim que o usuário começa a digitar
  campos.forEach(function(item) {
    var campo = document.getElementById(item.inputId);
    if (!campo) return;

    campo.addEventListener('input', function() {
      definirErro(item.inputId, item.erroId, false);
      if (alertaErro && !document.querySelector('#form-contato .campo-invalido')) {
        alertaErro.classList.add('d-none');
      }
    });
  });
}


/* ── ENVIO PELO WHATSAPP ── */
var btnWhatsapp = document.getElementById('btn-whatsapp');
if (btnWhatsapp) {
  btnWhatsapp.addEventListener('click', function() {
    if (!validar()) return;

    var dados = obterDados();
    var texto = 'Olá! Meu nome é ' + dados.nome + '.\n\nAssunto: ' + dados.assunto + '\n\n' + dados.mensagem + '\n\nRetorno: ' + dados.email;
    window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(texto), '_blank', 'noopener,noreferrer');
    if (form) form.reset();
  });
}


/* ── ENVIO POR E-MAIL ── */
var btnEmail = document.getElementById('btn-email');
if (btnEmail) {
  btnEmail.addEventListener('click', function() {
    if (!validar()) return;

    var dados = obterDados();
    var corpo = 'Olá!\n\nMeu nome é ' + dados.nome + ' (' + dados.email + ').\n\n' + dados.mensagem;
    window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(dados.assunto) + '&body=' + encodeURIComponent(corpo);
  });
}


/* ── NAVBAR: ATUALIZA LINK ATIVO E FECHA MENU MOBILE AO CLICAR ── */
var navLinks = document.querySelectorAll('#menu .nav-link');
navLinks.forEach(function(link) {
  link.addEventListener('click', function() {
    navLinks.forEach(function(item) {
      item.classList.remove('active');
    });
    link.classList.add('active');

    var menu = document.getElementById('menu');
    if (menu && typeof bootstrap !== 'undefined') {
      var instancia = bootstrap.Collapse.getInstance(menu);
      if (instancia) instancia.hide();
    }
  });
});
