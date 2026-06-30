# DevMartins — Fundamentos de Programação Web

Projeto avaliativo da disciplina de **Fundamentos de Programação Web** da PUCPR, desenvolvido por **Nelson Martins** (ADS — 2026).

O site foi construído do zero utilizando apenas as tecnologias fundamentais do front-end: **HTML5**, **CSS3** e **JavaScript puro** — sem frameworks, bibliotecas externas ou plataformas de código pronto.

---

## Páginas

| Arquivo           | Descrição                                                                 |
|-------------------|---------------------------------------------------------------------------|
| `index.html`      | Página inicial com apresentação das tecnologias utilizadas                |
| `form.html`       | Formulário de contato com validação completa de todos os campos           |
| `formAction.html` | Página que recebe e exibe os dados enviados via método GET com JavaScript |
| `about.html`      | Página informativa sobre o projeto e o autor                              |

---

## Estrutura de Pastas

```
fp_web_s1/
├── index.html
├── form.html
├── formAction.html
├── about.html
├── css/
│   └── style.css
├── js/
│   ├── main.js
│   ├── form.js
│   └── formAction.js
└── images/
    └── avatar.svg
```

---

## Tecnologias

### HTML5
- Elementos semânticos: `<header>`, `<main>`, `<section>`, `<footer>`
- Formulário com campos variados: texto, e-mail, tel, data, select, checkbox e textarea
- Método `GET` no formulário para envio via query string
- Caminhos relativos para todos os recursos internos

### CSS3
- Variáveis CSS (`:root`) para paleta de cores e tipografia
- Layout responsivo com **Flexbox** e **Grid Layout**
- Menu hambúrguer responsivo para dispositivos móveis
- Padrão visual uniforme compartilhado entre todas as páginas (`style.css`)

### JavaScript
- **`js/main.js`** — controle do menu hambúrguer e marcação do link ativo
- **`js/form.js`** — validação de todos os campos com expressões regulares, máscara de telefone em tempo real e contador de caracteres
- **`js/formAction.js`** — leitura dos parâmetros da URL com `URLSearchParams` e renderização dinâmica dos dados recebidos

---

## Validações do Formulário (`form.js`)

| Campo              | Regra de validação                                          |
|--------------------|-------------------------------------------------------------|
| Nome Completo      | Apenas letras (incluindo acentuadas) e espaços, 3–80 chars |
| E-mail             | Formato `usuario@dominio.com` via regex                     |
| Telefone           | Formato `(XX) XXXXX-XXXX` com máscara automática            |
| Data de Nascimento | Formato `DD/MM/AAAA`, idade entre 10 e 120 anos             |
| Gênero             | Seleção obrigatória                                         |
| Áreas de Interesse | Ao menos uma opção marcada                                  |
| Mensagem           | Entre 10 e 500 caracteres                                   |

---

## Como Executar

Abra qualquer arquivo `.html` diretamente no navegador ou sirva a pasta raiz com um servidor local (ex.: extensão **Live Server** do VS Code):

```
Abrir index.html no navegador
```

Nenhuma instalação de dependências é necessária.

---

## Autor

**Nelson Martins** — Estudante de Análise e Desenvolvimento de Sistemas (ADS)  
PUCPR — 2026
