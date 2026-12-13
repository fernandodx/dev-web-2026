# Portfólio Pessoal — Vinicyus Eduardo De Souza Mota

> 🔗 Link do projeto publicado (GitHub Pages): `https://vemota.github.io/https://github.com/VEMota/dev-web-2026/`
> 📁 Pasta de entrega no repositório da turma: `Viny/dev-web-2026/Projeto Final`

Portfólio pessoal desenvolvido como projeto final da disciplina de Desenvolvimento Web, reunindo minha apresentação como estudante de Análise e Desenvolvimento de Sistemas (ADS), habilidades técnicas, projetos desenvolvidos em sala de aula e trabalhos acadêmicos/pessoais, além de formulário de contato com validação em JavaScript e envio direto via WhatsApp e E-mail.

---

## ✨ Funcionalidades Implementadas

- **Layout Responsivo:** Interface adaptada para desktop, tablet e mobile com Bootstrap 5 (navbar colapsável, grid, cards, badges e barras de progresso).
- **Tema Personalizado:** Paleta dark em vermelho escuro configurada com variáveis CSS (`:root`) e sobrescritas de componentes do Bootstrap 5 em `estilo.css`.
- **Seção de Projetos:** Exibição dos trabalhos desenvolvidos em sala (filme, série e lista de tarefas/to-do) junto a projetos acadêmicos e pessoais (modelagem de banco de dados, prototipagem UI/UX no Figma, Docker e web).
- **Validação de Formulário em JavaScript:** Função `validar()` em `script.js` verificando campos obrigatórios (`nome`, `assunto` e `mensagem` não vazios), presença de `@` no e-mail (`email.indexOf('@') === -1`) e mínimo de 10 caracteres na mensagem (`mensagem.length < 10`), exibindo erros visuais (`campo-invalido` e remoção de `d-none`).
- **Envio pelo WhatsApp e E-mail:** Montagem da mensagem com `encodeURIComponent()` e abertura via `window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(texto), '_blank')`, além de opção de envio por `mailto:`.

---

## 🛠️ Tecnologias Utilizadas

- **HTML5**
- **CSS3**
- **JavaScript**
- **Bootstrap 5.3** & **Bootstrap Icons**
- **Git & GitHub / GitHub Pages**

---

## 📂 Estrutura de Entrega (`Viny/dev-web-2026/Projeto Final`)

```text
VEMota/Projeto Final/
├── assets/
│   └── img/
│       ├── user.jpg           # Foto de perfil
│       └── projeto-filme.jpg  # Capa do projeto de filme
├── index.html                 # Página principal do portfólio
├── estilo.css                 # Estilos customizados e tema vermelho escuro
├── script.js                  # Validação do formulário e integração com WhatsApp/E-mail
└── README.md                  # Documentação e link do GitHub Pages