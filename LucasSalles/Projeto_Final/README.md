# Portfólio Pessoal — Lucas de Salles Camilo

Projeto Final da disciplina de **Desenvolvimento de Interfaces** (UniCEUB). Trata-se de um portfólio pessoal responsivo desenvolvido para apresentar minha trajetória, habilidades técnicas, projetos desenvolvidos em sala de aula, projeto pessoal e formulário de contato com validação em JavaScript e envio direto via WhatsApp e E-mail.

## Link do Site Publicado (GitHub Pages)

- **GitHub Pages:** [https://lucassalles-debug.github.io/dev-web-2026/LucasSalles/Projeto%20Final/](https://lucassalles-debug.github.io/Projeto-final-pages/)

## Funcionalidades Implementadas

- **Layout responsivo com tema claro/suave e Dark Mode**, utilizando Bootstrap 5, CSS customizado (`estilo.css`) e alternância de tema salva no `localStorage`.
- **Apresentação e Sobre Mim** com informações reais, foto de perfil e links para redes sociais (GitHub, LinkedIn, Instagram e E-mail).
- **Seção de Projetos** contendo:
  - **Projeto Pessoal:** Página de Receita — Cupcake de Café com Chantilly (`projetos/projeto-receitas/index.html`).
  - **Projeto de Sala (Série):** Prison Break — Entre Grades e Liberdade (`../Atividades/projeto-prison break/index.html`).
  - **Projeto de Sala (Filme):** Velozes & Furiosos: A Saga (`../Atividades/projeto-velozes-furiosos/index.html`).
  - **Projeto de Sala (Design System):** Protótipo e Design System LATAM no Figma.
- **Seção de Tecnologias & Skills:** HTML5, CSS3, Bootstrap, JavaScript, C#, Python, SQL Workbench, SQL Server, PostgreSQL, Figma, VS Code, Visual Studio e Git & GitHub.
- **Validação de Formulário e Botão WhatsApp (`script.js`):**
  - Valida campos obrigatórios (`nome`, `assunto` e `mensagem` com mínimo de 10 caracteres) e verifica se o `e-mail` contém `@`.
  - Destaca campos inválidos com a classe `campo-invalido` e exibe mensagens de erro ao usuário.
  - Abre o WhatsApp via `window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(texto), '_blank')` com a mensagem preenchida a partir do formulário.

## Tecnologias Utilizadas

- HTML5 semântico
- CSS3 (variáveis CSS, Flexbox, Grid e responsividade)
- Bootstrap 5.3.3 & Bootstrap Icons
- JavaScript (DOM, validação de formulário e integração com WhatsApp/mailto)
- Git & GitHub / GitHub Pages

## Estrutura da Pasta

```text
Projeto Final/
├── index.html
├── estilo.css
├── script.js
├── README.md
├── assets/
│   └── img/
│       ├── user1.jpeg
│       └── user2.jpeg
└── projetos/
    └── projeto-receitas/
        ├── index.html
        ├── style.css
        └── assets/
```
