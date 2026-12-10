# Portfólio Pessoal — Pedro Wallans

Projeto Final da disciplina de Desenvolvimento Web (2026): um portfólio pessoal responsivo, com tema escuro, seção de projetos, skills e formulário de contato que envia a mensagem por **WhatsApp** ou **e-mail**.

## 🔗 Site publicado (GitHub Pages)

**https://pedrowallans.github.io/dev-web-2026/pedrowallans/Projeto%20Final/**

## O que foi feito

1. **Personalização**: nome, foto, descrição, paleta de cores (rosa neon e roxo sobre fundo escuro, inspirada no visual de GTA 6) e redes sociais reais, sem dados de exemplo.
2. **Projetos**: página do filme e página da série feitas em sala, mais um projeto pessoal (este portfólio).
3. **Validação do formulário** (`script.js`, função `validar()`):
   - nome, assunto e mensagem não podem estar vazios;
   - o e-mail precisa conter `@`;
   - a mensagem precisa ter pelo menos 10 caracteres;
   - cada campo inválido recebe a classe `campo-invalido` e mostra a sua mensagem de erro; um alerta geral também aparece.
4. **Botão WhatsApp**: monta o texto a partir dos campos e abre a conversa com `window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(texto), '_blank')`.
5. **Botão de e-mail**: abre o cliente de e-mail com assunto e corpo preenchidos (`mailto:`).
6. **Publicação** no GitHub Pages.

## Tecnologias usadas

- HTML5 semântico
- CSS3 (variáveis, Flexbox, media queries)
- Bootstrap 5.3 (grid, navbar, cards, badges, progress bar, alert, ScrollSpy)
- Bootstrap Icons
- JavaScript (DOM, eventos, validação de formulário)
- Git e GitHub Pages

Além do front-end, o portfólio lista também Python, SQL e C# entre as tecnologias que estou estudando.

## Estrutura do projeto

```
├── index.html      # página única com todas as seções
├── estilo.css      # tema dark e ajustes que o Bootstrap não cobre
├── script.js       # validação do formulário e envio (WhatsApp / e-mail)
├── README.md
└── assets/
    └── img/
        └── user.jpeg    # foto de perfil
```

## Como rodar localmente

Basta abrir o `index.html` no navegador (ou usar a extensão Live Server do VS Code). É necessário internet para carregar o Bootstrap pelo CDN.

## Autor

**Pedro Wallans**: estudante de Análise e Desenvolvimento de Sistemas no CEUB
E-mail: pedrowallans@gmail.com