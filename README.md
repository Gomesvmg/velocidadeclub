# 🏎️ velocity.club | Porsche 911 GT3 RS

Site institucional e informativo dedicado ao **Porsche 911 GT3 RS (geração 991)**, desenvolvido como projeto final da disciplina de **Desenvolvimento de Interfaces**. A aplicação apresenta especificações técnicas, galeria interativa, sistema de busca e filtragem, glossário automotivo e foco rigoroso em acessibilidade web (WCAG).

---

## ✨ Funcionalidades

- **Hero & Especificações Rápidas:** Apresentação visual de impacto com os principais números do veículo ($500\text{ cv}$, $310\text{ km/h}$, $0\text{–}100\text{ km/h}$ em $3,3\text{ s}$ e câmbio PDK de 7 marchas).
- **Galeria Interativa (Carrossel):**
  - Controles de navegação por botões, indicadores (dots) e setas do teclado (`ArrowLeft` / `ArrowRight`).
  - Reprodução automática (*autoplay*) com opção de pausa/play e suspensão automática ao passar o mouse ou focar nos controles.
  - Recortes (*crops*) em CSS destacando detalhes como freios cerâmicos e aerofólio.
- **Explorar (Busca + Abas):**
  - Filtragem dinâmica por categorias (`Todos`, `Models`, `Racing`, `Features`) com suporte a navegação por teclado (`Home`, `End`, setas).
  - Busca em tempo real com normalização de acentos e leitura de palavras-chave (`data-kw`).
- **Glossário Interativo ("Entenda"):** Cartões expansíveis (`aria-expanded`) que explicam termos técnicos como *cv*, *rpm*, *0–100 km/h* e *Downforce*.
- **Formulários com Validação Acessível:**
  - Formulário de contato (`index.html`) e página de login demonstrativa (`login.html`) com opção de visualizar/ocultar senha.
  - Validação client-side em JavaScript com mensagens de erro vinculadas via `aria-describedby` e `role="alert"`, movendo o foco automaticamente para o primeiro campo inválido.

---

## ♿ Acessibilidade (A11y)

O projeto conta com um **Painel de Acessibilidade Flutuante** injetado via JavaScript em todas as páginas, com persistência de preferências no `localStorage`:

- **Alternância de Tema:** Modo Escuro (padrão) e Modo Claro, respeitando inicialmente a preferência do sistema (`prefers-color-scheme`).
- **Alto Contraste:** Tema dedicado com contraste máximo para melhor legibilidade.
- **Ajuste de Fonte:** Controle para aumentar (`A+`), diminuir (`A−`) ou restaurar (`A`) o tamanho base da tipografia (de $87,5\%$ a $150\%$).
- **Fonte Legível:** Alterna para tipografia sem serifa espaçada (`Verdana`) com maior espaçamento entre letras, palavras e linhas.
- **Sublinhar Links:** Destaca todos os links da página para fácil identificação.
- **Reduzir Animações:** Desativa transições e o *autoplay* do carrossel (também detecta `prefers-reduced-motion`).
- **Navegação Semântica:** Inclui *skip link* ("Pular para o conteúdo"), rótulos ARIA completos, gerenciamento de foco e suporte total à navegação via teclado.

---

## 🛠️ Tecnologias Utilizadas

- **HTML5:** Estrutura semântica e atributos ARIA.
- **CSS3:** Custom Properties (variáveis CSS para temas), CSS Grid, Flexbox, `clamp()` para tipografia/espaçamento fluido e design responsivo (*mobile-first* / *breakpoints*).
- **JavaScript (Vanilla ES6+):** Manipulação do DOM, gerenciamento de estado/preferências via `localStorage`, carrossel acessível, filtros de busca e validação de formulários sem dependências externas.

---

## 📁 Estrutura de Arquivos

```text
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

---

## 🚀 Como Executar

Por ser um projeto construído exclusivamente com tecnologias front-end nativas, não há necessidade de instalação de dependências ou etapa de *build*:

1. Clone ou baixe os arquivos deste repositório.
2. Certifique-se de que as imagens (`logo-vm.svg`, `gt3-red-side.jpg` e `gt3-red-back.jpg`) estejam dentro da pasta `./images/`.
3. Abra o arquivo `index.html` diretamente em qualquer navegador moderno ou utilize uma extensão como o **Live Server** (VS Code).

---

## 📄 Licença e Aviso Legal

Este projeto possui caráter estritamente **educacional e acadêmico**, sem fins comerciais. *Porsche* e *911 GT3 RS* são marcas registradas de seus respectivos proprietários.