# Portfólio — Wendel Silva

Portfólio profissional de **Wendel Silva**, desenvolvido para apresentar serviços de desenvolvimento web, sistemas personalizados, automações e soluções com inteligência artificial.

O projeto combina uma identidade visual moderna com navegação responsiva, chamadas para orçamento pelo WhatsApp e uma área interativa de projetos com carrossel, galeria de telas e modal de ampliação.

![Prévia da seção de projetos](./public/hero.png)

## Visão geral

A aplicação apresenta:

- serviços de sites e presença digital;
- sistemas personalizados;
- automações e integrações;
- agentes de inteligência artificial;
- processo de desenvolvimento;
- apresentação profissional;
- perguntas frequentes;
- contatos por WhatsApp, e-mail, LinkedIn e GitHub.

## Tecnologias

- React 19
- TypeScript
- Vite
- Tailwind CSS
- PostCSS
- Lucide React

## Funcionalidades

- layout responsivo para celular, tablet e desktop;
- menu fixo com navegação dinâmica;
- animações de entrada e movimento reduzido para acessibilidade;
- botão flutuante do WhatsApp;
- filtros de projetos por categoria;
- carrossel 3D adaptado para desktop e celular;
- navegação por teclado, toque e botões;
- galeria de imagens para cada projeto;
- lightbox com navegação entre telas;
- perguntas frequentes expansíveis;
- configurações de contatos e mensagens centralizadas.

## Projetos exibidos

| Projeto | Categoria | Destaques |
|---|---|---|
| Allsprot Orders | Sistema | Dashboard, clientes, produtos, pedidos e recibos |
| Studio Aura | Site | Landing page institucional e portfólio de arquitetura |
| SyntaxWear | Site | Catálogo de moda urbana, estilos e lojas |
| King Burger | Site | Promoções, cardápio filtrável e campanhas |

As informações e imagens dos projetos ficam centralizadas em `src/data/content.ts`.

## Pré-requisitos

- Node.js 18 ou superior
- npm

## Como executar

Na raiz do projeto:

```bash
npm install
npm run dev
```

O servidor de desenvolvimento será iniciado pelo Vite e informado no terminal, normalmente em `http://localhost:5173`.

## Scripts disponíveis

```bash
npm run dev      # inicia o servidor de desenvolvimento
npm run build    # verifica o TypeScript e gera a versão de produção
npm run preview  # serve localmente a build gerada
```

A versão de produção é criada na pasta `dist/`.

```bash
npm run build
npm run preview
```

## Estrutura do projeto

```text
portfolio-wendel/
├── public/
│   ├── foto.jpeg
│   ├── favicon.svg
│   └── projects/
├── src/
│   ├── components/
│   │   ├── HeroVisual.tsx
│   │   ├── Layout.tsx
│   │   ├── ProjectsCoverflow.tsx
│   │   └── ui.tsx
│   ├── config/
│   │   └── site.ts
│   ├── data/
│   │   └── content.ts
│   ├── sections/
│   │   └── index.tsx
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.ts
└── tsconfig.json
```

### Cores e tipografia

As principais cores e fontes estão configuradas em `tailwind.config.js`.

Os estilos globais, animações e comportamento de movimento reduzido estão em `src/index.css`.

## SEO e metadados

Os metadados básicos, título, descrição, tema e Open Graph estão configurados em `index.html`.

Ao publicar em domínio próprio, atualize o título e a descrição para a URL final e revise a imagem compartilhada em `og:image`.

## Publicação

Execute:

```bash
npm run build
```

Publique o conteúdo da pasta `dist/` em um serviço de hospedagem estática, como Vercel, Netlify, GitHub Pages ou qualquer servidor web.

## Contato

- E-mail: wendelsilva.devtech@gmail.com
- LinkedIn: https://www.linkedin.com/in/wendel-silva-099400450/
- GitHub: https://github.com/Wendel-dev-one
