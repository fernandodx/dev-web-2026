// Número do WhatsApp com DDI + DDD (alterar aqui caso mude o telefone)
const WHATSAPP = "5561984445643";

// Seleção dos elementos do menu responsivo
const btnMenu = document.querySelector("#btn-menu");
const menuPrincipal = document.querySelector("#menu-principal");

if (btnMenu && menuPrincipal) {
  btnMenu.addEventListener("click", () => {
    const aberto = menuPrincipal.classList.toggle("navegacao--aberta");
    btnMenu.setAttribute("aria-expanded", String(aberto));
  });

  // Fecha o menu ao clicar em um link no celular
  menuPrincipal.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuPrincipal.classList.remove("navegacao--aberta");
      btnMenu.setAttribute("aria-expanded", "false");
    });
  });
}

// Seleção do formulário e dos campos para validação
const formulario = document.querySelector("#form-contato");
const campoNome = document.querySelector("#nome");
const campoEmail = document.querySelector("#email");
const campoAssunto = document.querySelector("#assunto");
const campoMensagem = document.querySelector("#mensagem");
const btnWhatsapp = document.querySelector("#btn-whatsapp");
const statusFormulario = document.querySelector("#status-formulario");

const camposConfig = [
  {
    elemento: campoNome,
    erroElemento: document.querySelector("#erro-nome"),
    validar: (valor) => {
      if (valor.trim() === "") {
        return "Por favor, informe o seu nome.";
      }
      return "";
    },
  },
  {
    elemento: campoEmail,
    erroElemento: document.querySelector("#erro-email"),
    validar: (valor) => {
      const limpo = valor.trim();
      if (limpo === "") {
        return "Por favor, informe o seu e-mail.";
      }
      if (!limpo.includes("@")) {
        return "O e-mail precisa conter @.";
      }
      return "";
    },
  },
  {
    elemento: campoAssunto,
    erroElemento: document.querySelector("#erro-assunto"),
    validar: (valor) => {
      if (valor.trim() === "") {
        return "Por favor, informe o assunto da mensagem.";
      }
      return "";
    },
  },
  {
    elemento: campoMensagem,
    erroElemento: document.querySelector("#erro-mensagem"),
    validar: (valor) => {
      const limpo = valor.trim();
      if (limpo === "") {
        return "Por favor, escreva uma mensagem.";
      }
      if (limpo.length < 10) {
        return "A mensagem precisa ter pelo menos 10 caracteres.";
      }
      return "";
    },
  },
];

// Exibe ou limpa a mensagem de erro abaixo de cada campo
function atualizarErroCampo({ elemento, erroElemento, validar }) {
  const mensagemErro = validar(elemento.value);
  erroElemento.textContent = mensagemErro;

  if (mensagemErro) {
    elemento.classList.add("campo-invalido");
    elemento.setAttribute("aria-invalid", "true");
    return false;
  }

  elemento.classList.remove("campo-invalido");
  elemento.removeAttribute("aria-invalid");
  return true;
}

// Valida todos os campos do formulário e foca no primeiro inválido
function validarFormulario() {
  let primeiroInvalido = null;
  let tudoValido = true;

  camposConfig.forEach((campo) => {
    const valido = atualizarErroCampo(campo);
    if (!valido) {
      tudoValido = false;
      if (!primeiroInvalido) {
        primeiroInvalido = campo.elemento;
      }
    }
  });

  if (primeiroInvalido) {
    primeiroInvalido.focus();
  }

  return tudoValido;
}

// Remove os erros em tempo real assim que o usuário corrige o campo
camposConfig.forEach((campo) => {
  campo.elemento.addEventListener("input", () => {
    atualizarErroCampo(campo);
    if (statusFormulario.textContent) {
      statusFormulario.textContent = "";
      statusFormulario.className = "status-msg";
    }
  });
});

// Envio tradicional do formulário após validação
formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  if (!validarFormulario()) {
    statusFormulario.textContent = "Corrija os campos destacados antes de enviar.";
    statusFormulario.className = "status-msg status-msg--erro";
    return;
  }

  statusFormulario.textContent =
    "Mensagem validada com sucesso! Você também pode enviá-la diretamente pelo botão do WhatsApp.";
  statusFormulario.className = "status-msg status-msg--sucesso";
});

// Validação e abertura do WhatsApp com a mensagem montada
btnWhatsapp.addEventListener("click", () => {
  if (!validarFormulario()) {
    statusFormulario.textContent = "Corrija os campos destacados antes de abrir o WhatsApp.";
    statusFormulario.className = "status-msg status-msg--erro";
    return;
  }

  const nome = campoNome.value.trim();
  const email = campoEmail.value.trim();
  const assunto = campoAssunto.value.trim();
  const mensagem = campoMensagem.value.trim();

  const texto =
    `Olá, Arthur! Tudo bem?\n` +
    `Nome: ${nome}\n` +
    `E-mail: ${email}\n` +
    `Assunto: ${assunto}\n` +
    `Mensagem: ${mensagem}`;

  statusFormulario.textContent = "Abrindo conversa no WhatsApp com sua mensagem preenchida.";
  statusFormulario.className = "status-msg status-msg--sucesso";

  window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(texto), '_blank');
});
