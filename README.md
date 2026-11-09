<div align="center">
  <img src="public/favicon.svg" alt="Identidade visual do portfólio" width="72" height="72" />

  <h1>Pedro Silva</h1>

  <p><strong>SQL Server · Infraestrutura Microsoft · Automação · Desenvolvimento Web</strong></p>

  <p>Atuo com sustentação de bancos de dados, infraestrutura corporativa e desenvolvimento de soluções tecnológicas.</p>

  <p>
    <a href="https://pedro-henrique-portfolio.pages.dev/">Explorar meu portfólio</a>
    &nbsp;·&nbsp;
    <a href="https://www.linkedin.com/in/pedro1hen1/">LinkedIn</a>
    &nbsp;·&nbsp;
    <a href="public/curriculo/pedro-henrique-silva-dba-sql-server.pdf">Currículo em PDF</a>
  </p>
</div>

---

## Sobre mim

Trabalho com SQL Server e infraestrutura Microsoft, com experiência em recuperação de dados, diagnóstico de incidentes, consultas T-SQL e automação operacional.

Também desenvolvo aplicações web e projetos autorais, buscando unir conhecimento técnico, usabilidade e soluções práticas.

## Meus projetos

**Obsidian** — Aplicação de xadrez voltada ao estudo, análise e revisão de partidas. *Em desenvolvimento.*

**Jarvis Desktop** — Projeto de assistente visual para Windows, com foco em orientação contextual. *Protótipo local com respostas simuladas.*

**Portfólio Profissional** — Meu espaço para reunir experiências, projetos e serviços. *Publicado e em evolução.*

Conheça os detalhes e acompanhe a evolução dos projetos no [meu portfólio](https://pedro-henrique-portfolio.pages.dev/).

## Tecnologias

React 19, TypeScript, Vite, CSS, i18next e Embla Carousel. Os testes utilizam Playwright e axe-core; a hospedagem é feita na Cloudflare Pages.

---

<details>
<summary><strong>Executar o projeto localmente</strong></summary>

Requer Node.js 24 e npm.

```bash
npm ci
npm run dev
```

Para gerar e visualizar a versão de produção:

```bash
npm run build
npm run preview
```

Para executar as verificações, instale o Chromium do Playwright na primeira vez e gere o build antes dos testes:

```bash
npx playwright install chromium
npm run lint
npm run build
npm test
npm run check:docs
node --test scripts/check-doc-links.test.mjs scripts/check-production-tree.test.mjs
npm run check:production
```

O código está em `src/`, os recursos públicos em `public/`, os testes em `e2e/` e as verificações auxiliares em `scripts/`.

A branch `Main` alimenta o Cloudflare Pages usando `npm run build` e o diretório `dist`. A configuração atual mantém `noindex, nofollow`.

</details>

<div align="center">
  <sub>Desenvolvido com atenção aos detalhes, acessibilidade e experiência de uso.</sub>
</div>
