# 🏎️ velocity.club | Porsche 911 GT3 RS

> 🌐 **Idioma / Language:** [Português](#-português) | [English](#-english)

---

## 🇧🇷 Português

Site institucional e informativo dedicado ao **Porsche 911 GT3 RS (geração 991)**, desenvolvido como projeto final da disciplina de **Desenvolvimento de Interfaces**. A aplicação apresenta especificações técnicas, galeria interativa, sistema de busca e filtragem, glossário automotivo e foco rigoroso em acessibilidade web (WCAG).

### ✨ Funcionalidades

* **Hero & Especificações Rápidas:** Apresentação visual de impacto com os principais números do veículo ($500\text{ cv}$, $310\text{ km/h}$, $0\text{–}100\text{ km/h}$ em $3,3\text{ s}$ e câmbio PDK de 7 marchas).
* **Galeria Interativa (Carrossel):**
  * Controles de navegação por botões, indicadores (dots) e setas do teclado (`ArrowLeft` / `ArrowRight`).
  * Reprodução automática (*autoplay*) com opção de pausa/play e suspensão automática ao passar o mouse ou focar nos controles.
  * Recortes (*crops*) em CSS destacando detalhes como freios cerâmicos e aerofólio.
* **Explorar (Busca + Abas):**
  * Filtragem dinâmica por categorias (`Todos`, `Models`, `Racing`, `Features`) com suporte a navegação por teclado (`Home`, `End`, setas).
  * Busca em tempo real com normalização de acentos e leitura de palavras-chave (`data-kw`).
* **Glossário Interativo ("Entenda"):** Cartões expansíveis (`aria-expanded`) que explicam termos técnicos como *cv*, *rpm*, *0–100 km/h* e *Downforce*.
* **Formulários com Validação Acessível:**
  * Formulário de contato (`index.html`) e página de login demonstrativa (`login.html`) com opção de visualizar/ocultar senha.
  * Validação client-side em JavaScript com mensagens de erro vinculadas via `aria-describedby` e `role="alert"`, movendo o foco automaticamente para o primeiro campo inválido.

### ♿ Acessibilidade (A11y)

O projeto conta com um **Painel de Acessibilidade Flutuante** injetado via JavaScript em todas as páginas, com persistência de preferências no `localStorage`:

* **Alternância de Tema:** Modo Escuro (padrão) e Modo Claro, respeitando inicialmente a preferência do sistema (`prefers-color-scheme`).
* **Alto Contraste:** Tema dedicado com contraste máximo para melhor legibilidade.
* **Ajuste de Fonte:** Controle para aumentar (`A+`), diminuir (`A−`) ou restaurar (`A`) o tamanho base da tipografia (de $87,5\%$ a $150\%$).
* **Fonte Legível:** Alterna para tipografia sem serifa espaçada (`Verdana`) com maior espaçamento entre letras, palavras e linhas.
* **Sublinhar Links:** Destaca todos os links da página para fácil identificação.
* **Reduzir Animações:** Desativa transições e o *autoplay* do carrossel (também detecta `prefers-reduced-motion`).
* **Navegação Semântica:** Inclui *skip link* ("Pular para o conteúdo"), rótulos ARIA completos, gerenciamento de foco e suporte total à navegação via teclado.

### 🛠️ Tecnologias Utilizadas

* **HTML5:** Estrutura semântica e atributos ARIA.
* **CSS3:** Custom Properties (variáveis CSS para temas), CSS Grid, Flexbox, `clamp()` para tipografia/espaçamento fluido e design responsivo (*mobile-first* / *breakpoints*).
* **JavaScript (Vanilla ES6+):** Manipulação do DOM, gerenciamento de estado/preferências via `localStorage`, carrossel acessível, filtros de busca e validação de formulários sem dependências externas.

### 📁 Estrutura de Arquivos

```
velocity.club/
├── index.html          # Página principal (Hero, Especificações, Galeria, Explorar, Entenda, Contato)
├── login.html          # Página de autenticação (demonstração sem back-end)
├── style.css           # Estilos globais, tokens de tema, responsividade e regras de acessibilidade
├── script.js           # Lógica de acessibilidade, carrossel, busca/abas, menu mobile e validação
├── README.md           # Documentação do projeto
└── images/             # Recursos visuais (não inclusos no repositório de código)
    ├── logo-vm.svg
    ├── gt3-red-side.jpg
    └── gt3-red-back.jpg
```

### 🚀 Como Executar

Por ser um projeto construído exclusivamente com tecnologias front-end nativas, não há necessidade de instalação de dependências ou etapa de *build*:

1. Clone ou baixe os arquivos deste repositório.
2. Certifique-se de que as imagens (`logo-vm.svg`, `gt3-red-side.jpg` e `gt3-red-back.jpg`) estejam dentro da pasta `./images/`.
3. Abra o arquivo `index.html` diretamente em qualquer navegador moderno ou utilize uma extensão como o **Live Server** (VS Code).

### 📄 Licença e Aviso Legal

Este projeto possui caráter estritamente **educacional e acadêmico**, sem fins comerciais. *Porsche* e *911 GT3 RS* são marcas registradas de seus respectivos proprietários.

---

## 🇺🇸 English

Informative and showcase website dedicated to the **Porsche 911 GT3 RS (991 generation)**, developed as the final project for the **Interface Development** course. The application features technical specifications, an interactive gallery, a search and filtering system, an automotive glossary, and a strong focus on web accessibility (WCAG).

### ✨ Features

* **Hero & Quick Specs:** High-impact visual presentation highlighting key performance figures ($500\text{ hp}$, $310\text{ km/h}$, $0\text{–}100\text{ km/h}$ in $3.3\text{ s}$, and a 7-speed PDK transmission).
* **Interactive Gallery (Carousel):**
  * Navigation controls via buttons, dot indicators, and keyboard arrow keys (`ArrowLeft` / `ArrowRight`).
  * Autoplay functionality with play/pause toggle and automatic pause on mouse hover or focus.
  * CSS image crops highlighting details such as ceramic brakes and the rear wing.
* **Explore (Search + Tabs):**
  * Dynamic category filtering (`Todos`, `Models`, `Racing`, `Features`) with full keyboard navigation support (`Home`, `End`, arrow keys).
  * Real-time search with accent normalization and keyword matching (`data-kw`).
* **Interactive Glossary ("Entenda"):** Expandable cards (`aria-expanded`) explaining technical terms such as *cv* (hp), *rpm*, *0–100 km/h*, and *Downforce*.
* **Accessible Form Validation:**
  * Contact form (`index.html`) and a demo login page (`login.html`) with a show/hide password toggle.
  * Client-side JavaScript validation with error messages linked via `aria-describedby` and `role="alert"`, automatically moving focus to the first invalid field.

### ♿ Accessibility (A11y)

The project includes a **Floating Accessibility Panel** injected via JavaScript across all pages, persisting user preferences in `localStorage`:

* **Theme Toggle:** Dark Mode (default) and Light Mode, initially respecting the system preference (`prefers-color-scheme`).
* **High Contrast:** Dedicated high-contrast theme for enhanced readability.
* **Font Scaling:** Controls to increase (`A+`), decrease (`A−`), or reset (`A`) the base font size (from $87.5\%$ to $150\%$).
* **Readable Font:** Switches to a spaced sans-serif typeface (`Verdana`) with increased letter, word, and line spacing.
* **Underline Links:** Underlines all links on the page for clear visual identification.
* **Reduce Motion:** Disables CSS transitions and carousel autoplay (also detects `prefers-reduced-motion`).
* **Semantic Navigation:** Includes a skip link ("Pular para o conteúdo"), comprehensive ARIA attributes, focus management, and full keyboard support.

### 🛠️ Technologies Used

* **HTML5:** Semantic structure and ARIA attributes.
* **CSS3:** Custom Properties (CSS variables for theming), CSS Grid, Flexbox, `clamp()` for fluid typography/spacing, and responsive design.
* **JavaScript (Vanilla ES6+):** DOM manipulation, state/preference persistence via `localStorage`, accessible carousel, search filters, and zero-dependency form validation.

### 📁 File Structure

```
velocity.club/
├── index.html          # Main page (Hero, Specs, Gallery, Explore, Glossary, Contact)
├── login.html          # Authentication page (front-end demo without back-end)
├── style.css           # Global styles, theme tokens, responsiveness, and accessibility rules
├── script.js           # Accessibility panel, carousel, search/tabs, mobile menu, and validation logic
├── README.md           # Project documentation
└── images/             # Visual assets (not included in the code repository)
    ├── logo-vm.svg
    ├── gt3-red-side.jpg
    └── gt3-red-back.jpg
```

### 🚀 How to Run

Since this project is built exclusively with native front-end technologies, no dependency installation or build step is required:

1. Clone or download the files from this repository.
2. Ensure the image assets (`logo-vm.svg`, `gt3-red-side.jpg`, and `gt3-red-back.jpg`) are placed inside the `./images/` directory.
3. Open `index.html` directly in any modern web browser or serve it using an extension like **Live Server** (VS Code).

### 📄 License & Legal Notice

This project is strictly for **educational and academic purposes**, with no commercial intent. *Porsche* and *911 GT3 RS* are registered trademarks of their respective owners.