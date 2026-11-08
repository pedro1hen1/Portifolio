<div align="center">
  <img src="public/favicon.svg" alt="" width="64" height="64" />

  # Portfólio | Pedro Silva

  **SQL Server · Infraestrutura Microsoft · Automação**

  Uma apresentação profissional, projetos autorais e caminhos para contato.

  [Acessar o portfólio](https://pedro-henrique-portfolio.pages.dev/) · [LinkedIn](https://www.linkedin.com/in/pedro1hen1/)
</div>

## Sobre o projeto

Aplicação web que apresenta a trajetória de Pedro Silva em sustentação de bancos de dados SQL Server e infraestrutura Microsoft, além de projetos de desenvolvimento e automação. O conteúdo está disponível em português e inglês.

O site reúne áreas de atuação, experiência profissional, formação, serviços e projetos em destaque. O carrossel permite navegação por setas, teclado e toque; a interface oferece temas claro, escuro e automático, além de suporte à preferência por movimento reduzido.

## Tecnologias

| Camada | Tecnologias |
| --- | --- |
| Interface | React 19, TypeScript e CSS |
| Build | Vite |
| Idiomas | i18next e react-i18next |
| Projetos em destaque | Embla Carousel |
| Qualidade | Playwright, axe-core e ESLint |
| Hospedagem | Cloudflare Pages |

## Executar localmente

**Requisitos:** Node.js 24 e npm.

```bash
git clone https://github.com/pedro1hen1/Portifolio.git
cd Portifolio
npm ci
npm run dev
```

O Vite informa o endereço da aplicação no terminal. Para gerar e conferir o build de produção:

```bash
npm run build
npm run preview
```

## Testes e verificações

Os testes Playwright usam o build em `dist/`; gere-o antes de executar a suíte. Na primeira execução, instale o Chromium do Playwright:

```bash
npx playwright install chromium
npm run lint
npm run build
npm test
npm run check:docs
node --test scripts/check-doc-links.test.mjs
```

A suíte cobre navegação, acessibilidade automatizada, idiomas, temas, responsividade e interações do portfólio.

## Estrutura

```text
src/
├── components/   Componentes da interface
├── content/      Dados profissionais e modelos
├── locales/      Textos em PT-BR e inglês
└── styles/       Estilos e tokens visuais
public/           Imagens, fontes, currículo e recursos públicos
e2e/              Testes Playwright
scripts/          Verificação de links da documentação
docs/             Orientações de conteúdo e decisões técnicas
```

Para incluir ou atualizar projetos, consulte o [guia de conteúdo](docs/development/content-guide.md). Mantenha as informações consistentes nos dois idiomas e publique apenas dados e evidências autorizados.

## Publicação

O Cloudflare Pages gera o site estático a partir da branch `Main`, usando `npm run build` e o diretório `dist`. A publicação requer validação e autorização; a configuração atual mantém `noindex, nofollow`.
