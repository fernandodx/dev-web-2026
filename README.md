# Portfólio Pessoal — Jean de Souza

Projeto final da disciplina de Desenvolvimento Web: um portfólio pessoal responsivo, com apresentação, projetos, skills e formulário de contato com validação.

🔗 **Site publicado:** https://jeanzada07.github.io/dev-web-2026/

## Sobre o projeto

Site de uma página (one-page) com as seções:

- **Início** — apresentação, foto e redes sociais (GitHub, LinkedIn, Instagram e e-mail);
- **Sobre mim** — resumo da minha trajetória como estudante de Análise e Desenvolvimento de Sistemas;
- **Projetos** — Catálogo de Filmes, Página de Série, Design System & Protótipo (Figma) e App de Consultas (tela em HTML criada na matéria de Engenharia de Requisitos);
- **Skills** — tecnologias que estou aprendendo;
- **Contato** — formulário que envia a mensagem pelo WhatsApp ou por e-mail.

## Formulário de contato

A validação é feita em JavaScript (`script.js`):

- nome, assunto e mensagem não podem estar vazios;
- o e-mail precisa conter `@`;
- a mensagem precisa ter pelo menos 10 caracteres;
- os erros aparecem na tela, junto de cada campo.

O botão **WhatsApp** monta a mensagem com os dados do formulário e abre a conversa com `window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(texto), '_blank')`. O botão **E-mail** abre o programa de e-mail do visitante já preenchido.

## Tecnologias usadas

- HTML5
- CSS3 (tema neon personalizado, com variáveis CSS)
- Bootstrap 5.3 e Bootstrap Icons
- JavaScript (DOM e eventos)
- Git, GitHub e GitHub Pages

## Estrutura

```
├── index.html
├── estilo.css
├── script.js
├── README.md
└── assets/
    └── img/
```

## Como rodar localmente

Baixe ou clone o repositório e abra o `index.html` no navegador. Não precisa instalar nada.

## Autor

**Jean de Souza Leite Ferreira**
GitHub: [@jeanzada07](https://github.com/jeanzada07)