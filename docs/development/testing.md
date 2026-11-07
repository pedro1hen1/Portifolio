# Testes e evidências

Os testes exercitam o build compilado. Faça a sequência na worktree que contém a alteração:

```powershell
npm.cmd run lint
npm.cmd run build
npm.cmd test
npm.cmd run build:lab
npm.cmd run test:lab
npm.cmd run check:docs
node --test scripts/check-doc-links.test.mjs
```

Se o Chromium do Playwright não estiver instalado no ambiente, a preparação usual é `npx.cmd playwright install chromium`; respeite restrições da tarefa sobre instalações. Não atualize o Playwright ou o lockfile para resolver uma ausência de navegador.

## Suítes

| Configuração | Servidor iniciado pela suíte | Conteúdo |
| --- | --- | --- |
| [Normal](../../playwright.config.ts) | `dist`, porta 4173 | Conteúdo, idiomas, temas, mapa, timeline, Spotlight, assets, CSP e axe |
| [Motion Lab](../../playwright.motion.config.ts) | `dist-motion-lab`, porta 4174 | Paletas, controles locais, reduced motion, isolamento e estabilidade do painel |

A suíte normal ignora o arquivo específico do Lab. O teste de isolamento do Lab lê também `dist/assets`, portanto gere os dois builds antes de executar a validação completa. As portas não reutilizam servidores existentes.

```powershell
npm.cmd test -- e2e/map-sweep.spec.ts
npm.cmd run test:lab -- --grep "painel carregado"
```

Traces de falha ficam em `test-results` na suíte normal e `test-results-lab` no laboratório, ambos ignorados pelo Git. Use o caminho informado pelo Playwright com `npx.cmd playwright show-trace`. Preserve o trace necessário antes de outra execução que possa substituí-lo.

## O que os testes não comprovam

Axe cobre as regras executadas, não toda a conformidade WCAG. Touch por CDP é emulação, não aparelho físico. O teste de arraste deve aguardar a prontidão do Embla; aumentar um timeout não resolve falta de sincronização. Capturas existentes não são snapshots automáticos de regressão.

Compare Hero, mapa, timeline, Spotlight, formação e contato em PT/EN, claro/escuro e larguras relevantes. Registre viewport, navegador, commit e se havia alterações não commitadas. Não altere snapshots ou critérios para esconder regressão.

## Medições

Execute benchmarks sem a suíte paralela ou outros trabalhos pesados. Preserve cache, rede, CPU, viewports e número de amostras da comparação. Separe LCP/CLS de laboratório de métricas reais de visitantes. Duração total de scripts durante uma sequência não é INP nem latência de um clique.

Os [scripts históricos](../../scripts/README.md) escrevem destinos fixos de sprints antigas; não os execute sobre a candidata sem revisar o procedimento. Os pacotes 09.2B/09.2C.0 têm scripts e manifestos externos ao Git, identificados no [índice de releases](../releases/README.md).

## Links e imports

`check:docs` verifica caminhos Markdown locais e âncoras de títulos simples. Reporta separadamente URLs externas e evidências fora da árvore Git; não consulta a rede nem garante disponibilidade desses destinos. O teste do verificador cobre arquivos, anchors, escapes de caminho e classificação externa. TypeScript e Vite verificam imports reais das aplicações e testes incluídos.
