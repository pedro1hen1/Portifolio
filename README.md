# Portfólio — Pedro Silva

Portfólio profissional com foco em SQL Server e infraestrutura Microsoft. É uma aplicação estática em React, TypeScript e Vite, com traduções por i18next e carrossel Embla.

## Desenvolvimento

Requer Node.js 24 e npm. Após clonar o repositório:

```sh
npm ci
npm run dev
```

Para validar e gerar a distribuição em `dist/`:

```sh
npm run lint
npm run build
npm test
npm run check:docs
node --test scripts/check-doc-links.test.mjs
```

Os testes usam Playwright e Chromium. Se o navegador ainda não estiver instalado, execute `npx playwright install chromium`.

## Organização

- `src/components/`: interface, mapa de atuação, timeline e projetos.
- `src/content/` e `src/locales/`: modelos, dados e traduções PT-BR/EN.
- `src/styles/`: tokens e composição editorial.
- `public/`: imagens, fontes, currículo e configurações servidas com o site.
- `e2e/`: testes de navegação, acessibilidade e responsividade.

Para adicionar projetos, consulte o [guia de conteúdo](docs/development/content-guide.md). A fonte Manrope é distribuída sob a [licença OFL](public/fonts/OFL-Manrope.txt).

## Publicação

`Main` é a branch de produção na Cloudflare Pages. Gere e valide `dist/` antes de promover alterações; publicação exige aprovação explícita. Preserve a configuração `noindex` e confira o conteúdo público antes do envio.
