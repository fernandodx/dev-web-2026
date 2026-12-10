# Portfólio Pessoal — Daniel Mourão Martins

Projeto final da disciplina de Desenvolvimento Web (Análise e Desenvolvimento de Sistemas, UniCEUB). Portfólio pessoal responsivo em tema escuro (azul e preto), com apresentação, projetos, tecnologias e formulário de contato com validação em JavaScript e envio por WhatsApp e e-mail.

**Site publicado (GitHub Pages):** https://martinsdm08.github.io/dev-web-2026/

## Tecnologias usadas

- HTML5 semântico
- CSS3 (variáveis CSS, Flexbox e animações com `@keyframes`)
- Bootstrap 5.3.3
- Bootstrap Icons 1.11.3 e Devicon 2.16.0
- JavaScript puro (validação do formulário, envio por WhatsApp/e-mail e fechamento do menu mobile)
- Git e GitHub Pages

## Seções do site

- **Início:** apresentação com nome, área de atuação, foto de perfil, links para redes sociais e atalhos para projetos e contato.
- **Sobre mim:** resumo da trajetória em Análise e Desenvolvimento de Sistemas e contadores de projetos (5), tecnologias (9) e tempo de prática (1 ano).
- **Projetos:** grade responsiva com 6 cards com borda animada em gradiente azul, apresentando projetos acadêmicos e pessoais.
- **Tecnologias & Skills:** grade centralizada com 11 cards de tecnologias e competências e barras de progresso.
- **Contato:** formulário interativo com validação de campos e botões para envio via WhatsApp ou e-mail.

## Formulário de contato

### Validação
- **Nome**, **Assunto** e **Mensagem** não podem estar vazios.
- **E-mail** precisa conter `@`.
- **Mensagem** precisa ter pelo menos 10 caracteres.
- Campos inválidos recebem borda vermelha e mensagem de erro específica, além de um alerta geral no topo do formulário.

### Envio
- **WhatsApp:** monta o texto com os dados preenchidos e abre o link `wa.me` em nova aba usando `window.open` e `encodeURIComponent`, limpando o formulário em seguida.
- **E-mail:** abre o cliente de e-mail padrão via `mailto:` com assunto e corpo preenchidos com `encodeURIComponent`.

## Projetos apresentados

| Projeto | Tecnologias | Link |
| --- | --- | --- |
| Up: Altas Aventuras (página do filme) | HTML5, CSS3 | https://martinsdm08.github.io/site-filme-up/ |
| Página da Série: Pokémon | HTML5, Bootstrap | https://martinsdm08.github.io/site-pokemon/ |
| Engenharia de Requisitos: App de Agendamento de Consultas | Engenharia de Requisitos, Canva | https://canva.link/iahpxw3yu9gm8nn |
| Lista de Tarefas (To-do) | HTML5, CSS3, JavaScript | https://martinsdm08.github.io/Lista-de-tarefas-to-do/ |
| Portfólio Pessoal (este site) | HTML5, CSS3, Bootstrap, JavaScript | https://martinsdm08.github.io/dev-web-2026/ |
| Card com Borda Animada (estudo de CSS) | CSS3, Animations, Flexbox | Incluído neste portfólio |

## Estrutura do repositório

```text
ProjetoFinal/
├── assets/
│   └── img/
│       ├── foto-sobre.png
│       └── imagem_convertida.png
├── estilo.css
├── index.html
├── README.md
└── script.js
```

## Autor

Daniel Mourão Martins  
GitHub: https://github.com/martinsdm08
