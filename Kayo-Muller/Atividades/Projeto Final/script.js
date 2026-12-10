
const WHATSAPP = '5561998691405';

const form = document.getElementById('form-contato');
const btnWhatsapp = document.getElementById('btn-whatsapp');

function validarFormulario() {
  let valido = true;

  const nome = document.getElementById('nome').value.trim();
  const email = document.getElementById('email').value.trim();
  const assunto = document.getElementById('assunto').value.trim();
  const mensagem = document.getElementById('mensagem').value.trim();

  document.getElementById('erro-nome').textContent = '';
  document.getElementById('erro-email').textContent = '';
  document.getElementById('erro-assunto').textContent = '';
  document.getElementById('erro-mensagem').textContent = '';
  document.getElementById('sucesso-form').textContent = '';

  if (nome === '') {
    document.getElementById('erro-nome').textContent = 'Por favor, informe o seu nome.';
    valido = false;
  }

  if (email === '' || !email.includes('@')) {
    document.getElementById('erro-email').textContent = 'Informe um e-mail válido contendo @.';
    valido = false;
  }

  if (assunto === '') {
    document.getElementById('erro-assunto').textContent = 'Por favor, informe o assunto.';
    valido = false;
  }

  if (mensagem.length < 10) {
    document.getElementById('erro-mensagem').textContent = 'A mensagem deve ter pelo menos 10 caracteres.';
    valido = false;
  }

  return valido;
}

form.addEventListener('submit', function (event) {
  event.preventDefault();

  if (validarFormulario()) {
    document.getElementById('sucesso-form').textContent = 'Mensagem validada e enviada com sucesso!';
    form.reset();
  }
});

btnWhatsapp.addEventListener('click', function () {
  if (validarFormulario()) {
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const assunto = document.getElementById('assunto').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();

    const texto = `Olá Kayo! Meu nome é ${nome} (${email}).\nAssunto: ${assunto}\nMensagem: ${mensagem}`;

    window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(texto), '_blank');
  }
});