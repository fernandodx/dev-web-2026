# Portfólio Pessoal — Sophia Rezende

Portfólio pessoal com apresentação, seção sobre mim, projetos, skills e um formulário de contato com validação em JavaScript, integrado ao WhatsApp e ao e-mail.

🔗 **Site publicado:** https://sophia-rezende.github.io/dev-web-2026/Sophia%20Rezende/Projeto%20Final/

## Tecnologias usadas

- HTML5
- CSS3 
- Bootstrap 
- JavaScript 
- Git e GitHub Pages

## Funcionalidades

- Menu fixo que destaca a seção atual durante a rolagem (Bootstrap ScrollSpy)

- Seções de apresentação, sobre mim, projetos, skills e contato
- Formulário de contato com validação:
  - nome, assunto e mensagem não podem estar vazios
  - o e-mail precisa conter `@`
  - a mensagem precisa ter pelo menos 10 caracteres
  - erros exibidos ao lado de cada campo e em um alerta geral
- Botão **Enviar pelo WhatsApp**: abre o WhatsApp com a mensagem preenchida usando `window.open` e `encodeURIComponent`
- Botão **Enviar por E-mail**: abre o e-mail com assunto e corpo preenchidos
- Layout responsivo para celular, tablet e desktop
- Modo **dark** e **light**:
  - ícones de sol ☀️ (modo light) e lua 🌙 (modo dark) no menu, ao lado de Contato
  - o modo dark é o padrão; o modo light troca apenas as cores, mantendo o layout
  - o ícone do modo ativo fica destacado
  - a escolha fica salva no navegador (`localStorage`) e é aplicada ao reabrir o site
  - implementado com variáveis CSS e o atributo `data-theme` no `<html>`

## Projetos exibidos no portfólio

**Projetos pessoais**
- **Churn, Retenção e Segmentação RFM — Olist:** análise de retenção com PostgreSQL e dashboard no Power BI
- **Automação de Relatório de Vendas:** RPA em Python (Pandas e PyAutoGUI) que baixa a base, calcula os indicadores e envia o relatório por e-mail

**Atividades de sala**
- **O Mundo de Harry Potter:** página sobre a saga feita com HTML e CSS
- **Página de Game of Thrones:** página sobre a série feita com HTML e Bootstrap
- **Design System no Figma:** paletas, tipografia, variáveis e componentes em modo light e dark

## Estrutura de arquivos

```
Projeto Final/
├── index.html    # estrutura e conteúdo da página
├── estilo.css    # estilos personalizados e paleta dos modos dark e light
├── script.js     # validação do formulário, envio e troca de tema
├── README.md
└── assets/
    └── img/      # foto de perfil e foto da seção Sobre
```