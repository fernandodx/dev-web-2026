# 🚀 Portfólio Pessoal — Davi Freitas Souza

Portfólio pessoal desenvolvido como projeto final da disciplina de Desenvolvimento de Interfaces Web 2026. O site apresenta minha identidade como desenvolvedor Front-End, meus projetos, habilidades técnicas e um formulário de contato integrado ao WhatsApp.

---

## 🔗 Acesso ao Site

Acesse o portfólio publicado no GitHub Pages: [Portfólio — Davi Freitas Souza](https://fresouz.github.io/Projeto-final---Portfolio/)

---

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Uso |
|---|---|
| **HTML5** | Estrutura semântica das páginas |
| **CSS3** | Estilização customizada com variáveis CSS e Flexbox |
| **Bootstrap 5** | Grid responsivo, componentes (cards, navbar, badges, alerts) |
| **Bootstrap Icons** | Ícones vetoriais (GitHub, LinkedIn, WhatsApp, etc.) |
| **JavaScript (ES6)** | Validação de formulário e integração com WhatsApp |

---

## ✨ Funcionalidades

### 📱 Responsividade Total
- Layout adaptável para mobile, tablet e desktop usando o sistema de grid do Bootstrap 5.
- Navbar com menu hambúrguer que colapsa no mobile.
- Foto de perfil e seções reorganizadas automaticamente para telas menores.

### ✅ Validação de Formulário
- Validação em tempo real no clique dos botões de envio.
- Verificações implementadas:
  - Nome, assunto e mensagem não podem estar vazios.
  - E-mail deve conter `@`.
  - Mensagem deve ter no mínimo 10 caracteres.
- Campos inválidos recebem destaque visual com a classe `.campo-invalido`.
- Mensagens de erro individuais por campo aparecem abaixo de cada input.
- Alert global exibido via Bootstrap quando há erros no formulário.

### 💬 Integração com WhatsApp
- Botão **"Enviar pelo WhatsApp"** monta automaticamente uma mensagem formatada com nome, assunto, mensagem e e-mail de retorno.
- Abre o WhatsApp Web (ou app mobile) com a mensagem pré-preenchida via `wa.me`.
- Formulário é limpo após o envio bem-sucedido.

### 📧 Integração com E-mail
- Botão **"Enviar por E-mail"** abre o cliente de e-mail padrão com destinatário, assunto e corpo preenchidos via `mailto:`.

### 🎨 Design
- Tema escuro customizado com variáveis CSS (`:root`).
- Paleta de cores: primária `#00d4ff` (ciano) e secundária `#7928ca` (roxo).
- Cards de projeto com gradiente no topo usando `.card-topo`.
- Seção de Skills com progress bars animadas do Bootstrap.

---

## 📂 Estrutura de Arquivos

```
Projeto Final/
├── index.html       # Página principal com todas as seções
├── estilo.css       # Estilos customizados (variáveis, hero, cards, navbar)
├── script.js        # Validação de formulário e integração WhatsApp/e-mail
├── README.md        # Documentação do projeto
└── assets/
    └── img/         # Imagens do portfólio
```

---

## 📌 Seções do Portfólio

1. **Início (Hero)** — Apresentação com nome, cargo, redes sociais e botões de ação.
2. **Sobre Mim** — Descrição pessoal e estatísticas (projetos, tecnologias, tempo de experiência).
3. **Projetos** — Card do projeto pessoal (AçaíShop) com título, descrição, tecnologias e link para o repositório.
4. **Skills** — Cards de tecnologias com progress bars indicando nível de proficiência.
5. **Contato** — Formulário validado com integração ao WhatsApp e e-mail.

---

## 👨‍💻 Autor

**Davi Freitas Souza**
- GitHub: [@Fresouz](https://github.com/Fresouz)
- LinkedIn: [davifreitassouza](https://www.linkedin.com/in/davifreitassouza)
- Instagram: [@soufreitaz_](https://instagram.com/soufreitaz_)
- E-mail: dvfreitassuza@gmail.com

---

*Projeto desenvolvido com ❤️ usando HTML, CSS & Bootstrap.*


