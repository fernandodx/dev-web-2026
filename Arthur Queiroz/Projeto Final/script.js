// Contato autorizado: DDI, DDD e número, somente dígitos.
const WHATSAPP = '5561981595878';
const formulario = document.getElementById('form-contato');
const alerta = document.getElementById('alerta-erro');
const statusContato = document.getElementById('status-contato');

function lerCampos() {
  return {
    nome: document.getElementById('campo-nome').value.trim(),
    email: document.getElementById('campo-email').value.trim(),
    assunto: document.getElementById('campo-assunto').value.trim(),
    mensagem: document.getElementById('campo-mensagem').value.trim()
  };
}

function validar() {
  const { nome, email, assunto, mensagem } = lerCampos();
  const erros = {
    nome: nome === '',
    email: email.indexOf('@') === -1,
    assunto: assunto === '',
    mensagem: mensagem.length < 10
  };
  for (const [nomeCampo, invalido] of Object.entries(erros)) {
    const campo = document.getElementById('campo-' + nomeCampo);
    campo.classList.toggle('campo-invalido', invalido);
    campo.setAttribute('aria-invalid', String(invalido));
    document.getElementById('erro-' + nomeCampo).classList.toggle('d-none', !invalido);
  }
  const primeiroErro = Object.keys(erros).find(campo => erros[campo]);
  alerta.classList.toggle('d-none', !primeiroErro);
  if (primeiroErro) document.getElementById('campo-' + primeiroErro).focus();
  return !primeiroErro;
}

formulario.addEventListener('submit', function (evento) {
  evento.preventDefault();
  statusContato.textContent = '';
  if (!validar()) return;
  if (!WHATSAPP) {
    statusContato.textContent = 'O contato por WhatsApp ainda não está configurado.';
    return;
  }
  const { nome, email, assunto, mensagem } = lerCampos();
  const texto = 'Olá! Meu nome é ' + nome + '.\n\nAssunto: ' + assunto +
    '\n\n' + mensagem + '\n\nRetorno: ' + email;
  window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(texto), '_blank', 'noopener,noreferrer');
  statusContato.textContent = 'Revise a mensagem na janela do WhatsApp antes de enviar.';
});
