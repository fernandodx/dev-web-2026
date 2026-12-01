/* Configuração do contato. WhatsApp com DDI + DDD, somente números. */
const WHATSAPP = "5561991757652";
const EMAIL = "iguformas@gmail.com";

function obterCampos() {
  return {
    nome: document.getElementById('campo-nome').value.trim(),
    email: document.getElementById('campo-email').value.trim(),
    assunto: document.getElementById('campo-assunto').value.trim(),
    mensagem: document.getElementById('campo-mensagem').value.trim()
  };
}

function limparErros() {
  ['nome', 'email', 'assunto', 'mensagem'].forEach((campo) => {
    document.getElementById(`campo-${campo}`).classList.remove('campo-invalido');
    document.getElementById(`erro-${campo}`).classList.add('d-none');
  });
  document.getElementById('alerta-erro').classList.add('d-none');
  document.getElementById('alerta-sucesso').classList.add('d-none');
}

function marcarErro(campo) {
  document.getElementById(`campo-${campo}`).classList.add('campo-invalido');
  document.getElementById(`erro-${campo}`).classList.remove('d-none');
}

function validar() {
  const campos = obterCampos();
  limparErros();
  let valido = true;
  if (campos.nome === '') { marcarErro('nome'); valido = false; }
  if (campos.email === '' || !campos.email.includes('@')) { marcarErro('email'); valido = false; }
  if (campos.assunto === '') { marcarErro('assunto'); valido = false; }
  if (campos.mensagem.length < 10) { marcarErro('mensagem'); valido = false; }
  if (!valido) document.getElementById('alerta-erro').classList.remove('d-none');
  return valido;
}

document.getElementById('btn-whatsapp').addEventListener('click', function () {
  if (!validar()) return;
  const { nome, email, assunto, mensagem } = obterCampos();
  const texto = `Olá! Meu nome é ${nome}.\n\nAssunto: ${assunto}\n\n${mensagem}\n\nRetorno: ${email}`;
  window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(texto), '_blank');
  document.getElementById('alerta-sucesso').classList.remove('d-none');
  document.getElementById('form-contato').reset();
});

document.getElementById('btn-email').addEventListener('click', function () {
  if (!validar()) return;
  const { nome, email, assunto, mensagem } = obterCampos();
  const corpo = `Olá!\n\nMeu nome é ${nome} (${email}).\n\n${mensagem}`;
  const urlGmail = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + EMAIL + '&su=' + encodeURIComponent(assunto) + '&body=' + encodeURIComponent(corpo);
  window.open(urlGmail, '_blank');
});

document.querySelectorAll('#menu .nav-link').forEach((link) => {
  link.addEventListener('click', () => {
    const menu = document.getElementById('menu');
    const instancia = bootstrap.Collapse.getInstance(menu);
    if (instancia) instancia.hide();
  });
});
