# Projeto Final: Portfólio Pessoal

Portfólio pessoal de **Daddo Rômulo Bastos Lima**, desenvolvido na disciplina de Desenvolvimento de Interfaces.

🔗 **Site publicado (GitHub Pages):** COLE_AQUI_O_LINK_DO_SEU_GITHUB_PAGES

## Descrição

Site responsivo com apresentação, sobre mim, projetos, skills e contato. O formulário de contato valida os campos antes de enviar e abre o WhatsApp com a mensagem já preenchida.

## O que foi feito

- **Personalização:** nome, foto de perfil, descrição, paleta de cores (papel claro, tinta escura e acento terracota), fontes Fraunces e Work Sans e redes sociais reais (Instagram e WhatsApp).
- **Projetos:** os trabalhos feitos em sala (página do filme *O Rei Leão* e página da série *Game of Thrones*), publicados dentro do próprio site, e o Portfólio Pessoal.
- **Validação do formulário (JavaScript):** nome, assunto e mensagem não podem estar vazios; o e-mail precisa conter `@`; a mensagem precisa ter pelo menos 10 caracteres. Os erros aparecem na tela para o usuário.
- **Botão WhatsApp:** monta o texto com os dados do formulário e abre `window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(texto), '_blank')`.
- **Publicação:** site publicado no GitHub Pages.

## Tecnologias usadas

- HTML5
- CSS3
- Bootstrap 5.3
- JavaScript (DOM e eventos)
- Git e GitHub / GitHub Pages

## Estrutura da pasta

```
Projeto Final/
├── index.html
├── estilo.css
├── script.js
├── README.md
├── assets/img/user.jpg
└── projetos/
    ├── rei-leao/        (index.html + estilo.css)
    └── game-of-thrones/ (index.html + estilo.css)
```

Meu site - https://daddolima07.github.io/meu-site/