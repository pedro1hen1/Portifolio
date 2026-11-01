# Sprint 02 — Reformulação e preparação Cloudflare

## Resultado e gate

Implementação técnica em develop. Promoção para Main bloqueada enquanto faltar o nome profissional ou as iniciais autorizados para a identidade pessoal, requisito obrigatório do briefing.
Não foi usado nome deduzido de configurações privadas nem criado histórico profissional. A pergunta foi enviada durante a implementação; os campos não fornecidos permanecem no [registro de conteúdo pendente](./conteudo-pendente.md).
A fotografia pessoal foi expressamente adiada no briefing e tem espaço reservado sem pessoa fictícia.

Não houve deploy, criação de projeto Cloudflare, mudança de branch padrão, force push ou criação de `main`.

## Antes e depois

| Sprint 01 | Sprint 02 |
| --- | --- |
| Fundo claro e azul | Grafite profundo, acento turquesa e superfícies discretas |
| Marca genérica de código | Identidade tipográfica neutra, aguardando nome público |
| Painel técnico no hero | Hero editorial e moldura para retrato pessoal |
| Cinco competências em lista | Quatro grupos com foco e contexto |
| Área de projetos vazia | Estudo de caso real deste portfólio, em desenvolvimento |
| Avisos editoriais na página | Pendências na documentação, fora do bundle |
| Três testes sobre servidor de desenvolvimento | Cinco testes sobre preview do build compilado |
| Preparação de hospedagem genérica | Node fixado, assets raiz, cabeçalhos e guia Cloudflare |

## Componentes e arquivos

- `src/App.tsx`: composição das seções, navegação, hero, timeline, competências, serviços e contato.
- `src/components/CaseStudy.tsx`: componente reutilizável para nome, objetivo, descrição, tecnologias, status, imagem autêntica e links opcionais.
- `src/components/PortraitPlaceholder.tsx`: moldura abstrata sem foto fictícia.
- `src/content/portfolio.ts`: dados tipados, quatro grupos, experiência verificável, projeto e escopos comerciais.
- `src/styles.css`: tokens semânticos, Manrope local e responsividade.
- `e2e/portfolio.spec.ts` e `playwright.config.ts`: preview compilado e cinco testes.
- `public/fonts/`: Manrope latina variável (24.532 bytes) e licença OFL.
- `public/images/portfolio-foundation.png`: captura original da Sprint 01, identificada no estudo de caso.
- `public/_headers`, `public/favicon.svg`, `.node-version`, `index.html` e `vite.config.ts`: preparação estática.
- `README.md`, `SPEC.md` e documentação: escopo, pendências e conexão futura.
- `screenshots/`: capturas antes/depois e metadados do commit de origem.

## Design system

| Token | Valor |
| --- | --- |
| Background | `#0B0E14` |
| Surface | `#19222E` |
| Surface soft | `#10161E` |
| Border | `#303743` |
| Texto | `#F3F4F6` |
| Texto secundário | `#9BA6B6` |
| Accent | `#54C6C0` |
| Accent hover | `#7BD9D4` |

Títulos Manrope local, corpo Segoe UI/system-ui, detalhes ui-monospace. Nenhuma fonte externa em runtime. Espaçamento de 4 a 128px em escala consistente, conteúdo até 1200px, adaptação em 768 e 1024px. Foco com contorno turquesa e alvos de navegação de pelo menos 44px de altura.
Não foi necessário menu móvel: os links permanecem visíveis e quebram linhas. Animação restrita a transições leves; rolagem suave desativada com movimento reduzido.

Contrastes calculados (WCAG): texto/background 17,55:1; secundário/surface 6,51:1; accent/surface 7,80:1; texto escuro/botão accent 9,40:1. Bordas decorativas não são usadas como único indicador de controles.

## Verificação

Ambiente: Windows x64, Node 24.20.0, npm 11.19.0.

- `npm.cmd ci`: concluído, lockfile preservado.
- `npm.cmd run lint`: aprovado.
- `npm.cmd run build`: TypeScript e Vite aprovados.
- `npm.cmd test`: cinco testes Playwright/Chromium aprovados no preview compilado.
- Teclado: link de salto, foco no conteúdo e navegação de projetos.
- Larguras 320, 375, 768, 1024 e 1440px: sem overflow horizontal, âncoras válidas e contato navegável.
- axe WCAG A/AA: sem violações detectadas; inspeção adicional em 375px também sem violações.
- Movimento reduzido e foco visível: aprovados.
- Rede: assets locais, imagem autêntica carregada, favicon acessível e ausência de erros de console nos fluxos verificados.
- CSP: teste injeta na resposta HTML a política copiada para dist; recursos locais carregam sem violações. O preview Vite não interpreta `_headers` automaticamente.
- Regressão controlada: remover temporariamente a proteção de links opcionais no estudo de caso fez o teste falhar; componente restaurado e checks finais repetidos.
- Bundle: JavaScript 232,84 kB (72,04 kB gzip), CSS 13,17 kB (3,14 kB gzip), sem nova dependência JavaScript.

Screenshots reais desktop/mobile foram revisados. Resoluções e SHA de origem ficam no [índice de screenshots](../screenshots/README.md) e no manifesto correspondente. A captura do projeto exibida na própria página representa a Sprint 01, e não finge ser um produto diferente.

## Auditoria de dependências

Nenhum alerta anterior foi eliminado nesta sprint. Permanecem 12 alertas moderados derivados do mesmo advisory de minimatch 10.2.6:
[GHSA-g3hv-75wg-m249](https://github.com/advisories/GHSA-g3hv-75wg-m249).

`npm audit --omit=dev` não apontou alertas. ESLint 10.14.0 declara minimatch `^10.2.6`; TypeScript ESLint 8.72.1 declara `^10.2.2`. A correção indicada (11.0.1) está fora dessas faixas. Não foram usados overrides incompatíveis, `--force` ou downgrades arbitrários. As ferramentas não fazem parte do bundle público e são executadas somente com arquivos/configuração do próprio projeto; não executar lint de configuração ou padrões não confiáveis.

`npm outdated` indicou TypeScript 7.0.2 como versão principal mais recente, sem atualização dentro da versão fixada; migrar TypeScript não resolve o advisory e não integra este escopo.

## Cloudflare e divulgação

O [guia Cloudflare](./cloudflare.md) detalha: comando `npm run build`, saída `dist`, produção `Main`, Node 24.20.0, rotas por âncora, assets locais, SEO, favicon e cabeçalhos de segurança.
Não há credenciais ou recursos Cloudflare criados. Noindex está preservado no HTML e nos cabeçalhos; não é proteção contra acesso público.

Antes de divulgar: autorizar nome ou iniciais, foto própria, biografia/histórico, canais de contato, escopos comerciais, outros projetos e domínio. Nome/contato não confirmados não foram inventados. Produtos SiteKit, FlowOps, InsightHub, MedShift e SQLPulse continuam fora da página por falta de conteúdo aprovado.

## Limites

Axe não certifica conformidade completa. Não foram executados testes manuais com leitor de tela, Safari ou Firefox, nem medição de Core Web Vitals em tráfego real. Nenhum cabeçalho foi verificado no edge Cloudflare porque não houve deployment.
As evidências técnicas permitem revisar a reformulação em develop; a aprovação integral da sprint e a promoção a Main dependem da identidade obrigatória ainda não fornecida.
