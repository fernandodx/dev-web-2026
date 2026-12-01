# Portfólio Pessoal — Luis Eduardo Aires Cruz

Projeto Final da disciplina de Desenvolvimento Web (**dev-web-2026**): um portfólio pessoal responsivo desenvolvido com **HTML5**, **CSS3** (tema dark em tons de **violeta**), **Bootstrap 5** e **JavaScript**, reunindo apresentação pessoal, habilidades, projetos realizados em sala e projetos pessoais, além de formulário de contato com validação e envio integrado via WhatsApp e E-mail.

---

## 🌐 Link do GitHub Pages

🔗 **Acesse o site publicado:**  
https://luis-xrm.github.io/Portifolio/


---

## 🛠️ Tecnologias Utilizadas

- **HTML5 Semântico:** Estruturação das seções (`nav`, `section`, `footer`, `form`) com acessibilidade e organização clara.
- **CSS3 (`estilo.css`):** Variáveis CSS em `:root` para tema dark em violeta (`#8b5cf6`, `#7c3aed`, `#c084fc`), personalização das classes primárias do Bootstrap, estilização de cards, foto de perfil e feedback visual de campos inválidos.
- **Bootstrap 5.3 & Bootstrap Icons:** Sistema de grid responsivo, navbar colapsável, cards, badges, progress bars, alertas e botões.
- **JavaScript (`script.js`):**
  - Validação completa do formulário (`validar()`) verificando nome, assunto e mensagem não vazios (`=== ''`), e-mail contendo `@` (`indexOf('@') === -1`) e mensagem com mínimo de 10 caracteres (`mensagem.length < 10`), exibindo a classe `.campo-invalido` e removendo `d-none` das mensagens de erro.
  - Botão **Enviar pelo WhatsApp** montando a mensagem formatada com `encodeURIComponent(texto)` e abrindo via `window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(texto), '_blank')`.
  - Botão **Enviar por E-mail** com abertura via `mailto:` preenchido dinamicamente.
  - Renderização dinâmica da seção de **Projetos** (atividades feitas em sala e projeto pessoal) e fechamento automático do menu mobile ao clicar em um link.

---

## 📂 Projetos Apresentados no Portfólio

1. **Resgate 2 — Página de Filme** *(em sala)* — HTML5 semântico, CSS separado, variáveis CSS, Flexbox, Grid e responsividade.
2. **Magnatas do Crime — Página de Série** *(em sala)* — HTML5 semântico e Bootstrap 5 com breadcrumb, carrossel e cards.
3. **Lista de Tarefas (To-Do List)** *(em sala)* — Manipulação do DOM, eventos em JavaScript e persistência no `localStorage`.
4. **Design System & Protótipo no Figma** *(UI/UX)* — Paleta Light/Dark, escala tipográfica, componentes reutilizáveis e protótipo navegável.
5. **Portfólio Pessoal Interativo** *(projeto pessoal)* — Site completo em tema dark violeta com validação JS e envio para WhatsApp/E-mail.

---

## 📁 Estrutura da Pasta de Entrega

```text
Projeto final/
├── assets/
│   └── img/
│       ├── perfil.jpg
│       ├── sobre-mim.jpg
│       └── user.jpg
├── estilo.css
├── index.html
├── README.md
└── script.js
```

---

## 👤 Autor

**Luis Eduardo Aires Cruz**
- GitHub: [luis-xrm](https://github.com/luis-xrm)
- LinkedIn: [luis-eduardo-778ab0344](https://linkedin.com/in/luis-eduardo-778ab0344)
- Instagram: [@luiseduardo.crz](https://instagram.com/luiseduardo.crz)
- E-mail: eduardoluiscruz575@gmail.com
