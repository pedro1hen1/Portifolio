# Missão 03 — Identidade, conteúdo e fotografia oficial

## Resumo executivo e prontidão

Entrega técnica validada para revisão na develop, com a fotografia oficial aprovada integrada ao Hero e melhorias na trajetória e no estudo de caso. A direção Tech Editorial Premium foi preservada.

**Ainda não é um release candidate editorialmente homologado.** Nome Pedro Henrique, assinatura PH., canais públicos e aprovação do conteúdo completo continuam pendentes. A Main não deve receber a versão enquanto esses gates não forem atendidos. Não houve deploy ou configuração remota Cloudflare.

## Estado real confirmado no início

Após fetch, árvore limpa e branches sincronizadas:

- develop: `aac9ccdfadb206436d1eb39a887a97f4a5702923`.
- Main: `790aa86e25c8204881fdbb2758c97869dbaa1fe1`.

Não foram sobrescritas mudanças de terceiros. Remotos são conferidos novamente antes do push. Não usar force push, criar main ou alterar a branch padrão.

## Implementações e componentes

- [ExperienceTimeline](../src/components/ExperienceTimeline.tsx): estrutura tipada com organização, atuação/cargo, período, atividades, tecnologias e contribuições opcionais comprováveis.
- [CaseStudy](../src/components/CaseStudy.tsx): contexto/objetivo, solução, participação pessoal, status, tecnologias, screenshot autêntico e links opcionais HTTPS. As dimensões da imagem vêm do conteúdo.
- [Portrait](../src/components/Portrait.tsx): substitui PortraitPlaceholder pela fotografia oficial, com picture, WebP responsivo, fallback JPEG, alt descritivo, dimensões e prioridade alta.
- [App](../src/App.tsx), [conteúdo](../src/content/portfolio.ts) e [estilos](../src/styles/site.css): integração preservando tokens, hierarquia e responsividade. Removidos os círculos e textos gráficos do retrato anterior, sem sobreposições no rosto.
- [Testes](../e2e/portfolio.spec.ts): seis fluxos incluindo o retrato, original, variantes, fallback e alta densidade.
- [Pendências](./conteudo-pendente.md), [especificação](../SPEC.md) e [README](../README.md): limites editoriais e condições de release atualizados.

## Conteúdo profissional efetivamente inserido

Somente o próprio portfólio, em desenvolvimento, com contexto, solução e contribuição verificáveis pelas instruções do projeto.
A participação pessoal foi descrita como definição de posicionamento, especialidades, escopo e critérios de aceite e acompanhamento da implementação. Não foi atribuída autoria de código ao proprietário.

A timeline está identificada como Projeto autoral; não simula organização empregadora ou cargo formal. A captura do estudo de caso é da Sprint 01, claramente identificada. Nenhum cliente, certificação, emprego, resultado comercial ou métrica operacional foi inventado.

Obsidian, SiteKit, FlowOps, InsightHub, MedShift e SQLPulse continuam fora do site por falta de conteúdo aprovado. Nenhum link do repositório privado foi apresentado como destino público de código.

## Fotografia oficial — relatório complementar

Original aprovado: [retrato_corporativo_em_escritório_moderno.png](../assets/originals/retrato_corporativo_em_escritório_moderno.png).

- Dimensões: 768×960, proporção 4:5.
- Tamanho: 1.295.049 bytes.
- SHA-256: `090d75223650bcef5dd1c298596526221e2fb0e6480aaed0626e5d8317d45371`.
- Cópia preservada sem alteração; fora de public e do build publicado.
- [Manifesto](../assets/originals/portrait-manifest.json) registra dimensões, tamanhos e transformação.

| Arquivo | Dimensões | Bytes |
| --- | --- | ---: |
| [WebP 384](../public/images/portrait/portrait-384.webp) | 384×480 | 19.358 |
| [WebP 640](../public/images/portrait/portrait-640.webp) | 640×800 | 38.660 |
| [WebP 768](../public/images/portrait/portrait-768.webp) | 768×960 | 59.070 |
| [JPEG fallback](../public/images/portrait/portrait-fallback.jpg) | 768×960 | 125.289 |

Transformação por Chromium Canvas: somente resize proporcional e compressão. Não houve IA, retoque, modificação facial, filtro criativo, recorte nos arquivos nem ampliação artificial. As versões de distribuição não carregam os metadados do arquivo fonte.

A moldura preserva 4:5 com object-fit: cover e posição central. A imagem principal usa loading eager e fetchPriority high; srcset e sizes permitem escolha de largura. Nenhum preload separado foi acrescentado: as medições com prioridade alta não mostraram regressão que justificasse outro hint.

O rosto, o blazer azul-marinho, a camisa branca e o escritório desfocado foram revisados nas capturas. A resolução máxima é a do original; não há detalhe real acima dos 768px. No celular com densidade 2×, o teste confirmou a seleção da variante de 768px. Nenhuma outra foto foi usada.

## Validações técnicas

Ambiente: Windows x64, Node 24.20.0, npm 11.19.0, Chromium/Playwright 1.64.1.

- `npm.cmd ci`: concluído, manifestos e lockfile preservados.
- `npm.cmd run lint`: aprovado.
- `npm.cmd run build`: TypeScript e Vite aprovados.
- `npm.cmd test`: **seis testes aprovados** sobre o preview do build compilado.
- O teste de conteúdo falhou antes da implementação pela ausência dos novos blocos e passou após as alterações.
- Larguras 320, 375, 768, 1024 e 1440px: sem overflow horizontal, âncoras e navegação válidas.
- Teclado, foco visível e redução de movimento verificados.
- axe WCAG A/AA sem violações detectadas; verificação adicional no celular também sem violações.
- Variantes e fallback responderam com sucesso; imagem carregada e proporção sem distorção nas cinco larguras; checksum do original confirmado.
- A imagem carregou sob a CSP restrita a mesma origem aplicada pelo teste. Vite preview não interpreta _headers automaticamente; validar os cabeçalhos no edge somente após publicação autorizada.
- Nenhum erro de console nos fluxos testados; fontes, favicon, metadados e assets locais verificados.
- Contraste testado pelo axe, mantendo os tokens e medições da Sprint 02.
- Links externos não puderam ser validados como canais: nenhum foi fornecido e autorizado.

## Desempenho — medição da fotografia

Dados completos em [performance-sprint03.json](./performance-sprint03.json).

Três amostras por viewport antes e depois da integração, com Chromium, cache desativado, contexto novo, latência simulada de 150ms, download de 200.000 bytes/s e CPU 4× mais lenta. Baseline: mesmo build da Missão 03 com timeline/case atualizados, ainda sem fotografia.

| Viewport | LCP mediano antes | Depois | Diferença |
| --- | ---: | ---: | ---: |
| Desktop 1440×1000 | 1.836ms | 1.784ms | -52ms |
| Celular 375×900 | 2.184ms | 1.724ms | -460ms |

Não foi observada regressão nessas amostras. A comparação tem variabilidade de execução e não demonstra ganho causal nem substitui Core Web Vitals de usuários reais. Não houve medição de produção ou deployment.

## Comparação visual Sprint 02 × Sprint 03

| Sprint 02 | Sprint 03 |
| --- | --- |
| Composição tipográfica reservada | Fotografia oficial 4:5 sem efeitos no rosto |
| Resumo do projeto | Contexto, solução e participação separados |
| Timeline resumida | Atuação autoral, tecnologias e contribuição explícitas |
| Dimensões da imagem fixas no componente | Dimensões declaradas pelo conteúdo |
| Marca provisória e contato sem canal | Preservados por falta de autorização; não tratados como concluídos |

Veja [screenshots e comparação](../screenshots/README.md). Desktop 1440×1000 e celular 375×900, página inteira; manifesto registra commit de origem e dimensões finais. Evidências da Sprint 02 são preservadas.

## Segurança e dependências

A auditoria continua com 12 alertas moderados derivados de minimatch 10.2.6 na cadeia de lint, [GHSA-g3hv-75wg-m249](https://github.com/advisories/GHSA-g3hv-75wg-m249). Nenhum alerta anterior foi eliminado.
ESLint declara minimatch ^10.2.6; TypeScript ESLint declara ^10.2.2. A versão corrigida 11.0.1 está fora das faixas; não foram usados overrides incompatíveis, force ou downgrade arbitrário.

`npm audit --omit=dev`: nenhum alerta. Não executar lint com configuração ou padrões não confiáveis. TypeScript 7 permanece uma atualização principal fora deste escopo. Não houve nova dependência JavaScript nem instalação de ferramenta de imagem no projeto.

Nenhum token, credencial, dado corporativo ou canal pessoal não aprovado foi incluído. Noindex permanece na meta e no X-Robots-Tag; não é proteção contra acesso público.

## Pendências para Main e aprovação editorial

- Confirmar explicitamente divulgação de Pedro Henrique e PH.
- Fornecer ao menos um canal público útil e autorizado para recrutadores/clientes.
- Aprovar o conteúdo completo, escopos de serviço e biografia/histórico que devam constar.
- Fornecer domínio e aprovar metadados pessoais e imagem social antes de sua publicação.

A fotografia foi aprovada e integrada, mas essa autorização não foi ampliada aos demais dados. A ação útil de contato continua bloqueada pela ausência de canal. Não foram inventados links ou currículo.

Main permanece na SHA inicial; a SHA final de develop é informada após o commit das evidências. Não houve integração, alteração da branch padrão ou deploy.

## Checklist Cloudflare e recomendação para Sprint 04

- [ ] Confirmar identidade, canais e aprovação editorial completa.
- [ ] Validar links/PDF que forem fornecidos e repetir verificações após integrar o conteúdo.
- [ ] Conferir remotos, promover para Main e verificar SHA remota somente com os gates atendidos.
- [ ] Decidir explicitamente pela publicação, separada desta missão.
- [ ] Conectar Pages ao GitHub com produção Main, Node 24.20.0, build `npm run build` e saída `dist`.
- [ ] Definir domínio, URLs sociais/canônica e revisar controle de acesso dos previews.
- [ ] Após deploy autorizado, verificar CSP/cabeçalhos e comportamento no edge.
- [ ] Remover noindex somente com autorização explícita de divulgação pública.

O [guia Cloudflare](./cloudflare.md) permanece aplicável. Priorizar identidade e conversão reais na Sprint 04; depois validar leitor de tela e outros navegadores, acompanhar métricas reais e atualizações compatíveis de lint.

Não foram feitos testes manuais com leitor de tela, Safari/Firefox, nem medição em tráfego real. Recomendação: manter a entrega em develop para aprovação editorial, sem declarar prontidão para divulgação ou promoção à Main.
