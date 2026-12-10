/* ── CONFIGURAÇÃO ── */
const WHATSAPP = "5561998446624";
const EMAIL    = "vinimota@sempreceub.com";


/* ── UTILITÁRIOS DE ERRO POR CAMPO ── */
function definirEstadoCampo(idCampo, idErro, invalido) {
  var campo = document.getElementById(idCampo);
  var erro  = document.getElementById(idErro);

  if (campo) {
    if (invalido) {
      campo.classList.add('campo-invalido');
    } else {
      campo.classList.remove('campo-invalido');
    }
  }

  if (erro) {
    if (invalido) {
      erro.classList.remove('d-none');
    } else {
      erro.classList.add('d-none');
    }
  }
}

function atualizarAlertaGeral() {
  var existeInvalido = document.querySelectorAll('#form-contato .campo-invalido').length > 0;
  var alerta = document.getElementById('alerta-erro');

  if (!alerta) return;

  if (existeInvalido) {
    alerta.classList.remove('d-none');
  } else {
    alerta.classList.add('d-none');
  }
}


/* ── VALIDAÇÃO DO FORMULÁRIO ── */
function validar() {
  var nome     = document.getElementById('campo-nome').value.trim();
  var email    = document.getElementById('campo-email').value.trim();
  var assunto  = document.getElementById('campo-assunto').value.trim();
  var mensagem = document.getElementById('campo-mensagem').value.trim();

  var nomeInvalido     = (nome === '');
  var emailInvalido    = (email === '' || email.indexOf('@') === -1);
  var assuntoInvalido  = (assunto === '');
  var mensagemInvalida = (mensagem === '' || mensagem.length < 10);

  definirEstadoCampo('campo-nome', 'erro-nome', nomeInvalido);
  definirEstadoCampo('campo-email', 'erro-email', emailInvalido);
  definirEstadoCampo('campo-assunto', 'erro-assunto', assuntoInvalido);
  definirEstadoCampo('campo-mensagem', 'erro-mensagem', mensagemInvalida);

  var ok = !(nomeInvalido || emailInvalido || assuntoInvalido || mensagemInvalida);
  atualizarAlertaGeral();

  return ok;
}


/* ── LIMPEZA AUTOMÁTICA AO CORRIGIR CAMPOS ── */
[
  { campo: 'campo-nome',     erro: 'erro-nome',     ehValido: function(v) { return v !== ''; } },
  { campo: 'campo-email',    erro: 'erro-email',    ehValido: function(v) { return v !== '' && v.indexOf('@') !== -1; } },
  { campo: 'campo-assunto',  erro: 'erro-assunto',  ehValido: function(v) { return v !== ''; } },
  { campo: 'campo-mensagem', erro: 'erro-mensagem', ehValido: function(v) { return v !== '' && v.length >= 10; } }
].forEach(function(item) {
  var el = document.getElementById(item.campo);
  if (!el) return;

  el.addEventListener('input', function() {
    if (!this.classList.contains('campo-invalido')) return;
    if (item.ehValido(this.value.trim())) {
      definirEstadoCampo(item.campo, item.erro, false);
      atualizarAlertaGeral();
    }
  });
});


/* ── PREVENIR SUBMIT PADRÃO ── */
var formContato = document.getElementById('form-contato');
if (formContato) {
  formContato.addEventListener('submit', function(e) {
    e.preventDefault();
    validar();
  });
}


/* ── ENVIO PELO WHATSAPP ── */
var btnWhatsapp = document.getElementById('btn-whatsapp');
if (btnWhatsapp) {
  btnWhatsapp.addEventListener('click', function() {
    if (!validar()) return;

    var nome     = document.getElementById('campo-nome').value.trim();
    var email    = document.getElementById('campo-email').value.trim();
    var assunto  = document.getElementById('campo-assunto').value.trim();
    var mensagem = document.getElementById('campo-mensagem').value.trim();

    var texto =
      'Olá! Meu nome é ' + nome + '.\n' +
      'E-mail: ' + email + '\n' +
      'Assunto: ' + assunto + '\n\n' +
      'Mensagem:\n' + mensagem;

    window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(texto), '_blank');
    if (formContato) formContato.reset();
  });
}


/* ── ENVIO POR E-MAIL ── */
var btnEmail = document.getElementById('btn-email');
if (btnEmail) {
  btnEmail.addEventListener('click', function() {
    if (!validar()) return;

    var nome     = document.getElementById('campo-nome').value.trim();
    var email    = document.getElementById('campo-email').value.trim();
    var assunto  = document.getElementById('campo-assunto').value.trim();
    var mensagem = document.getElementById('campo-mensagem').value.trim();

    var corpo = 'Olá!\n\nMeu nome é ' + nome + ' (' + email + ').\n\n' + mensagem;
    window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(assunto) + '&body=' + encodeURIComponent(corpo);
  });
}


/* ── FECHAR MENU MOBILE AO CLICAR NUM LINK ── */
document.querySelectorAll('#menu .nav-link').forEach(function(link) {
  link.addEventListener('click', function() {
    var menuEl = document.getElementById('menu');
    if (!menuEl || typeof bootstrap === 'undefined' || !bootstrap.Collapse) return;
    var instancia = bootstrap.Collapse.getInstance(menuEl);
    if (instancia) instancia.hide();
  });
});
```[cite: 5]

---


