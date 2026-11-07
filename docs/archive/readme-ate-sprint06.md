> Documento hist?rico preservado. Para orienta??es vigentes, consulte o [?ndice de documenta??o](../README.md).

﻿# Portfólio profissional — Tech Editorial Premium

React + TypeScript + Vite e CSS nativo. Portfólio de Banco de Dados, Infraestrutura Microsoft, Automação, Aplicações Web e Soluções Empresariais.

## Desenvolvimento

Node.js `24.20.0` (arquivo `.node-version`), npm e Chromium para os testes.
No PowerShell com política restrita, usar `npm.cmd` e `npx.cmd`.

```powershell
npm.cmd ci
npm.cmd run dev
```

## Verificação do build real

```powershell
npx.cmd playwright install chromium
npm.cmd run lint
npm.cmd run build
npm.cmd test
```

Os testes iniciam o preview de `dist/` na porta 4173, sem reutilizar um servidor desconhecido. Executar build antes dos testes e não ocupar essa porta.
Para inspeção manual:

```powershell
npm.cmd run preview
```

## Organização

- [Aplicação](../../src/App.tsx): composição da página.
- [Estudo de caso](../../src/components/CaseStudy.tsx): contexto, solução, participação, tecnologias, status, captura autêntica e links opcionais verificados.
- [Linha do tempo](../../src/components/ExperienceTimeline.tsx): organização, atuação, período, tecnologias e contribuições verificáveis.
- [Retrato oficial](../../src/components/Portrait.tsx): fotografia aprovada com WebP responsivo e fallback JPEG.
- [Conteúdo](../../src/content/portfolio.ts): competências, experiência verificável, projetos e serviços.
- [Estilos](../../src/styles/site.css): tokens, fonte local e layouts adaptativos.
- [Testes](../../e2e/portfolio.spec.ts): teclado, foco, axe, cinco larguras, assets e compatibilidade CSP.
- [Especificação](spec-sprints02-06.md): escopo atual.
- [Screenshots](../../screenshots/README.md): evidências com resolução e commit de origem.
- [Cloudflare](cloudflare-preparacao.md): conexão futura, rotas, assets, SEO e segurança.
- [Conteúdo pendente](../conteudo-pendente.md): informações ainda não autorizadas; fora do bundle.
- [Sprint 03](../sprint03.md): implementação parcial, verificações e condições para release candidate.
- [DataFlow — Sprint 04](../sprint04.md): interação nativa no Hero, cards por hover/foco e evidências de desempenho.

## Medir o DataFlow

Com o build pronto e `npm.cmd run preview -- --port 5173` ativo em outro terminal:

```powershell
node scripts/measure-dataflow.mjs after
```

Antes de uma nova implementação, usar `before` para registrar o baseline. O script usa o Playwright existente, executa três amostras por viewport e três interações de cinco segundos, registra métricas e traces em [performance-sprint04](../performance-sprint04). Não executar junto de outros testes para reduzir interferência nas medições.

O DataFlow funciona a partir de 768px com hover, ponteiro fino e movimento permitido. Em touch/telas pequenas fica oculto; em movimento reduzido mantém composição estática em telas adequadas. Não modifica a foto nem troca o cursor nativo.

## Design e fontes

Direção Tech Editorial Premium: grafite, texto claro e acento turquesa. Manrope variável local apenas para títulos; corpo usa fontes do sistema e detalhes técnicos usam monospace do sistema. Sem requisições a Google Fonts durante a visita.
[Licença OFL da Manrope](../../public/fonts/OFL-Manrope.txt). O arquivo latino WOFF2 tem aproximadamente 24 kB e `font-display: swap`.
Origem: [Google Fonts / Manrope](https://github.com/google/fonts/tree/main/ofl/manrope); binário distribuído por fonts.gstatic.com.

## Git e publicação

`develop` é a branch de trabalho. `Main`, com M maiúsculo, recebe somente a versão que cumprir os critérios autorizados. Não criar uma branch adicional chamada `main`.

Não há deploy ou credenciais Cloudflare configurados. O build gera `dist/` para hospedagem no domínio raiz. Manter `noindex, nofollow` no HTML e no arquivo de cabeçalhos até aprovação; essa diretiva não impede acesso público.

A auditoria de desenvolvimento continua com alertas moderados, detalhados na [validação da Sprint 02](../sprint02.md). Não aplicar atualizações forçadas para silenciá-los.

## Sprint 05 — UX e conteúdo

[Relatório e matriz de clareza](../sprint05.md), [pendências editoriais](../conteudo-pendente.md) e [evidências reais](../../screenshots/README.md).
Para comparar com o build da Sprint 04 sem sobrescrever seus registros, usar `node scripts/measure-dataflow.mjs before docs/performance-sprint05` no build anterior e `node scripts/measure-dataflow.mjs after docs/performance-sprint05` no novo, com preview em 5173. A SHA base, os hashes de assets e as condições ficam nos JSONs; não interpretar amostras locais como resultados de usuários reais.

## Sprint 06 — Experience 2.0

[Relatório e auditoria](../sprint06.md): composição integrada do Hero, Minha atuação, PT-BR/EN, temas Sistema/Claro/Escuro e três projetos em carrossel nativo. Desenvolvimento exclusivo na develop; Main e Cloudflare preservadas.

- [Traduções](../../src/locales): recursos locais; [configuração i18next](../../src/i18n.ts).
- [Preferência de tema](../../src/useTheme.ts) e [bootstrap anterior ao React](../../public/preferences.js), sem script inline.
- [Cabeçalho](../../src/components/Header.tsx), [atuação](../../src/components/AreasOfExpertise.tsx) e [carrossel](../../src/components/ProjectCarousel.tsx).
- [Evidências e vídeo](../../screenshots/README.md). Alterar nome, assinatura ou contatos somente após autorização explícita.

Medição: com preview em 5173, `node scripts/measure-dataflow.mjs after docs/performance-sprint06` e `node scripts/measure-experience.mjs`. Os dados não são métricas de usuários reais nem garantia de FPS/INP. Os scripts escrevem evidências de laboratório; não executam deploy.
