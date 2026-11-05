# Missão 09.2B — harmonização e Motion Lab

## Estado e prévias

Continuação de `65029476196c53ea9062a83aff1ada2e0adf27d7`, na branch `experiment/ux-harmonization-09-2a`, worktree `C:/Users/pedro/Documents/Portifolio-harmonization-09-2a`. Não foi criada outra base a partir da Main. Relatórios/commits 09.2A e a experimental anterior foram preservados.

| Prévia | Endereço | Origem |
| --- | --- | --- |
| Referência 09.2A | <http://127.0.0.1:4221/> | Build preservado do commit 6502947, fora do Git |
| Candidata sem controles | <http://127.0.0.1:4219/> | `dist`, build normal desta branch |
| Lab — Pearl | <http://127.0.0.1:4220/?palette=pearl&micro=1&reveal=1&depth=1> | `dist-motion-lab`, modo explícito |
| Lab — Modern Tech | <http://127.0.0.1:4220/?palette=tech&micro=1&reveal=1&depth=1> | Mesmo conteúdo, outra proposta de tokens |

Selecionar **Claro** no controle de tema do site para comparar as paletas. O painel “Motion Lab · revisão local”, no topo, expande os controles. A escolha da paleta e dos efeitos fica na URL; tema/idioma seguem as preferências já existentes. Escolher “Atual · referência” no Lab restaura as cores atuais sobre o conteúdo 09.2B; o endereço 4221 mantém também o conteúdo e comportamento 09.2A.

Main e develop permanecem na referência remota `8aac04bbe82def70f612b03cb6c932c88cba8ee1`. Sem push, merge, deploy ou alteração da política `noindex`. SHA final e hashes dos assets são registrados no [manifesto](../../../Portfolio-evidencias-09-2b/manifesto.json) após o commit local.

## Conteúdo e timeline

- Marca compartilhada alterada de Pedro Silva. para **Pedro Silva**, sem substituição global de pontuação. Metadados já não tinham o ponto. Nome completo no PDF intacto.
- Quatro experiências inicialmente fechadas. Resumo contém somente organização e indicador `+`/`−`. Cargo, período, resumo, campos opcionais e tecnologias ficam dentro do disclosure nativo.
- SEST SENAT mantém só um marcador discreto e acento na organização para indicar a posição atual. Não expõe cargo/período enquanto fechado.
- `details/summary` preserva Enter/Espaço, mouse e toque; é possível abrir várias entradas. IDs estáveis mantêm expansão na troca de idioma. Tipografia do nome usa espaçamento normal, sem compressão herdada dos títulos.
- Power Automate removido do modelo de estudos e dos catálogos PT/EN. Pesquisa em `src`/HTML e teste nos assets normais não encontram Power Automate/PowerAutomate/Microsoft Flow.
- O PDF público **ainda contém Power Automate**, verificado com o leitor PDF já disponível no ambiente; nenhum pacote foi instalado para isso. Documento de duas páginas, hash inalterado: `6eb751b9f7361c11cc749ebaa2cf3c6408872c4d20dd4d417912da3effb7c841`. A divergência é DOC-01 e exige revisão documental própria.

## Mapa: comportamento implementado

Há dois estados independentes: intervalo de preview e conjunto de seleções persistentes. Foco de teclado oferece destaque sem declarar seleção.

1. O primeiro campo próximo ao ponteiro define a origem daquela exploração.
2. A cada movimento são consultados os retângulos reais dos quatro ícones e quatro cards. O destino é o campo mais próximo, inclusive em grids com quebra de linha.
3. O intervalo inclusivo entre origem e destino ilumina ícones, cards e conexões. Um salto do campo 4 ao 1 inclui os intermediários; retornar encolhe o intervalo. O comportamento é espelhado a partir do campo 1.
4. Sair da região limpa apenas o preview. Cliques alternam cada item no conjunto selecionado. Cards e ícones são botões sincronizados; `aria-pressed` representa exclusivamente esse conjunto.
5. Links “Ver ferramentas” continuam disponíveis separadamente, evitando transformar um único clique em seleção e navegação simultâneas.
6. Seleções mostram marca própria no ícone e indicador do card; campos não selecionados não têm texto reduzido por opacidade. A ação “Limpar seleções” recupera o repouso, sem esconder conteúdo.

Pointer de toque não executa varredura: toque seleciona/desmarca. Não há prevenção de scroll nem listeners globais. Atualização do intervalo reutiliza o estado quando o campo não muda, evitando commits React por cada pixel. Reduced motion mantém estados e conexões com transições desligadas.

## Propostas claras

| Papel | Atual | A — Editorial Pearl | B — Modern Tech |
| --- | --- | --- | --- |
| Fundo | `#f7f8f6` | `#faf8f3` | `#f3f7fc` |
| Superfície suave | `#edf1ee` | `#f0eee5` | `#e8eff8` |
| Texto | `#17212b` | `#202d30` | `#182a3b` |
| Acento principal | `#106d69` | `#126c65` | `#006b65` |
| Acento complementar | — | `#805a34` | `#365da2` |

Pearl usa uma temperatura de papel, contraste suave entre superfícies e um tom âmbar discreto nas legendas secundárias/foco. Modern Tech usa planos azulados, bordas mais definidas e azul secundário em legendas; há um único gradiente muito sutil no Hero. Não foram espalhados gradientes pela página nem alterados os arquivos da fotografia.

Os seletores exigem `data-theme='light'`; tokens escuros permanecem iguais. A profundidade opcional adiciona sombra leve em superfícies de formação e áreas ativas, sem deslocar ou deformar imagens.

**Recomendação heurística:** testar primeiro Modern Tech, pela separação mais perceptível entre planos e pela afinidade com o posicionamento técnico. Pearl é a alternativa mais acolhedora/editorial. Nenhuma é declarada definitivamente superior ou aprovada; preferência depende da revisão do proprietário, não dos testes automatizados.

## Motion Lab funcional

| Experimento | Comportamento | Limites |
| --- | --- | --- |
| MOT-01 — Varredura | Estado reage ao ponteiro; linhas interpolam intensidade/espessura em 180 ms | Sem loops, sem métricas fictícias; repouso legível |
| MOT-02 — Seleção | Cliques acumulativos, desmarcação e limpeza com feedback persistente | Sem seleção falsa por hover/foco; touch sem hover |
| MOT-03 — Microinterações | CTAs de Hero/Contato sobem 2 px em hover/foco e respondem ao active; detalhe entra 5 px em 180 ms | Só Lab opt-in, sem alterar controles/transições do Spotlight |
| MOT-04 — Revelação editorial | Identidade, título, descrição, ações e fotografia coordenados em 360–600 ms, com replay | Texto sem fade; deslocamentos curtos, máscara discreta; sem espera para ler |
| VIS-03 — Profundidade | Sombra leve em formação e campos ativos no claro | Só Lab opt-in; sem WebGL, distorção ou movimento contínuo |

A nomenclatura de MOT-02/03/04 segue os IDs do backlog solicitados na seção 12 da missão. Todos os movimentos opcionais ficam dentro de `prefers-reduced-motion: no-preference`. Não há dependência de Motion/GSAP ou outro pacote.

### Isolamento e falha corrigida

`main.tsx` importa o módulo somente com `import.meta.env.MODE === 'motion-lab'`. Vite elimina o import e seus assets no build normal. O teste de distribuição confere ausência de controles, nomes das propostas e animações do Lab em `dist/assets`.

A primeira medição identificou deslocamento de **45 px** ao montar o painel assíncrono: CLS 0,045 mobile e 0,03125 desktop. Um teste bloqueia o chunk e compara a posição do Hero antes/depois; falhou com 45 px na primeira execução. A correção cria o espaço reservado antes da renderização e mantém o painel adiado. O teste passou sem ampliar esperas. Medições iniciais foram preservadas em [performance-before-toolbar-fix.json](../../../Portfolio-evidencias-09-2b/performance-before-toolbar-fix.json), separadas do resultado final.

## Testes e acessibilidade

- `npm.cmd ci`: sucesso, somente dependências do lockfile existente. Dez alertas moderados históricos da árvore de desenvolvimento, sem atualização nesta missão.
- `npm.cmd run lint`: sucesso. A pasta compilada do Lab foi excluída da análise, como já ocorre com `dist`; fontes continuam analisadas.
- `npm.cmd run build` e `npm.cmd run build:lab`: sucesso, TypeScript e Vite.
- `npm.cmd test`: **47 aprovados**, seis workers, build normal final.
- `npm.cmd run test:lab`: **5 aprovados**, incluindo o teste de carregamento tardio do painel.
- Total: **52 testes aprovados** em duas suítes. Não somar as repetições como testes novos.

Cobertura: timeline só com nomes em repouso, abertura/fechamento por teclado e toque, estado na tradução; varredura geométrica rápida e retorno nos dois sentidos; seleção acumulativa/card/ícone, desmarcação, limpeza, semântica de `aria-pressed`, touch e reduced motion; identidade e retirada de Power Automate; paletas, foco, PT/EN, escuro preservado, 375/768/1440. A suíte normal também mantém as seis larguras históricas.

Axe não identificou violações nos cenários executados, incluindo paletas claras, escuro, mapa selecionado e experiência aberta. A suíte preserva os testes de contraste nas transições do Spotlight, arraste, swipe emulado, setas, seletor, fallback, fotografia original, formação, LinkedIn e currículo. Nenhuma asserção foi removida para encobrir defeito; as expectativas da 09.2A foram ajustadas às novas decisões explícitas do proprietário.

As 30 configurações visuais (referência/atual/Pearl/Tech/escuro × três larguras × dois idiomas) não registraram erro de página nem overflow. Isso não equivale a teste físico de touchscreen ou avaliação humana de leitor de tela.

## Performance

Resultados e método completos em [performance.json](../../../Portfolio-evidencias-09-2b/performance.json). Mesma máquina e Chromium; contextos novos com cache desabilitado, CPU 4×, RTT 100 ms e transferência 400.000 bytes/s. Três amostras intercaladas por versão/largura, 375 e 1440 px. Interação: três ciclos de sete destinos com doze passos de mouse por segmento.

Registrar separadamente LCP/CLS de laboratório, long tasks, duração de scripts/tarefas/layout/recalculo durante a interação e tamanhos de assets gzip. Não se mediram GPU, FPS contínuo ou INP de visitantes. O número de amostras serve para comparação exploratória, sem inferência causal de ganho de velocidade. Valores finais resumidos acompanham o manifesto de entrega.

| Viewport | Versão | LCP mediano (ms) | Faixa LCP (ms) | CLS máximo | Scripts durante sequência (ms, mediana) | Tarefas durante sequência (ms, mediana) |
| --- | --- | ---: | --- | ---: | ---: | ---: |
| 375 | 09.2A | 2128 | 2128–2480 | 0 | 281 | 3004 |
| 375 | 09.2B normal | 2104 | 2096–2148 | 0 | 582 | 3639 |
| 375 | Lab Modern Tech, efeitos ligados | 2364 | 2044–2396 | 0 | 563 | 3458 |
| 1440 | 09.2A | 2476 | 2024–2512 | 0 | 292 | 3214 |
| 1440 | 09.2B normal | 2108 | 2020–2460 | 0 | 610 | 3756 |
| 1440 | Lab Modern Tech, efeitos ligados | 2120 | 2036–2248 | 0 | 555 | 3638 |

As 18 amostras finais registraram CLS zero, incluindo o painel corrigido. Mediana de long tasks durante abertura: três em cada configuração. A varredura nova **aumentou o tempo de scripts observado**, aproximadamente de 0,28–0,29 s para 0,56–0,61 s durante a sequência inteira sob CPU 4×. Isso não é latência por clique, não é INP e não comprova perda de FPS. Os 375 px também usam mouse neste benchmark para manter estímulos equivalentes; toque real não executa a varredura. O custo extra fica registrado para avaliação em hardware físico antes de integração definitiva; não se declara ganho causal de LCP.

| Asset gzip (`node:zlib.gzipSync`) | 09.2A | 09.2B normal | Lab |
| --- | ---: | ---: | ---: |
| JS inicial | 98.842 bytes | 99.267 bytes | 99.484 bytes |
| Embla adiado | 7.210 bytes | 7.210 bytes | 7.210 bytes |
| CSS principal | 5.764 bytes | 5.923 bytes | 5.923 bytes |
| JS opcional do Lab | — | — | 1.146 bytes |
| CSS opcional do Lab | — | — | 1.219 bytes |

Normal: +425 bytes gzip de JS e +159 de CSS sobre 09.2A. Lab adiciona cerca de 2,6 KB gzip sobre a candidata normal, incluindo seu bootstrap. Nenhuma requisição externa nova; retrato e imagens de projetos mantêm os mesmos assets e prioridades. Medições brutas incluem requisições e bytes reportados pelo navegador.

## Revisão independente e skills

### Standards

Zero achados concretos de padrão ou smell que justificassem alteração. Revisão estática independente confirmou separação dos estados do mapa, eventos locais, disclosure nativo e gate do build. A correção do carregamento do painel foi posteriormente reproduzida por teste e medida.

### Spec

Zero desvios funcionais concretos. Há implementação real dos efeitos e das paletas; não apenas nomes no relatório. Revisão confirmou preservação do Spotlight/PDF. A varredura automatizada rápida foi exercitada em desktop e toque em mobile; um teste estático não comprova todos os dispositivos físicos.

Skills consultadas/aplicadas seletivamente: frontend-design e Vercel React Best Practices (composição preservada e estado mínimo), Web Design Guidelines (semântica/foco/movimento), high-end-visual-design (contraste de superfícies e profundidade, sem impor suas prescrições de redesign), motion-doctrine (movimento causal, sem loops ociosos; não usado como pipeline cinematográfico), code-review (eixos independentes), TDD e ponytail. Inventário inclui ui-ux-pro-max e improve-codebase-architecture; suas recomendações da 09.2A foram mantidas sem nova auditoria/refatoração integral. `critique` não localizada; stub de agent-browser existe, executável não configurado: usado Playwright instalado. Nenhum pacote ou skill novo.

## Evidências reais

Pacote externo ao Git: [Portfolio-evidencias-09-2b](../../../Portfolio-evidencias-09-2b). Scripts de captura e medição estão no pacote e são executados a partir da worktree para reutilizar o Playwright instalado. As gravações usam o build final, sem animações fabricadas na edição.

- Timeline mobile [recolhida](../../../Portfolio-evidencias-09-2b/captures/tech-375-pt-timeline.png) e [expandida](../../../Portfolio-evidencias-09-2b/captures/tech-375-pt-timeline-open.png).
- Hero claro: [atual](../../../Portfolio-evidencias-09-2b/captures/current-1440-pt-hero.png), [Pearl](../../../Portfolio-evidencias-09-2b/captures/pearl-1440-pt-hero.png), [Modern Tech](../../../Portfolio-evidencias-09-2b/captures/tech-1440-pt-hero.png).
- [Página escura desktop](../../../Portfolio-evidencias-09-2b/captures/dark-1440-pt-page.png) e [mobile EN](../../../Portfolio-evidencias-09-2b/captures/dark-375-en-page.png).
- [Vídeo de varredura e retorno nos dois sentidos](../../../Portfolio-evidencias-09-2b/videos/sweep.webm).
- [Vídeo de cliques acumulativos, desmarcação e limpeza](../../../Portfolio-evidencias-09-2b/videos/selection.webm).
- [Vídeo de revelação e microinterações](../../../Portfolio-evidencias-09-2b/videos/micro-hero.webm).
- [Vídeo de toque emulado e timeline mobile](../../../Portfolio-evidencias-09-2b/videos/mobile.webm).

## Arquivos e próximos passos

Principais alterações: `AreasOfExpertise`, `ExperienceTimeline`, identidade, formação e catálogos; regras locais de estilos; módulo `src/motion-lab`; gate em `main`; scripts/config de build e testes; testes novos de mapa/Lab e ajustes das expectativas anteriores; [backlog atualizado](backlog-consolidado-09-2.md). Nenhuma alteração do componente, da física ou das animações do Spotlight; PDF e assets de fotografia inalterados.

O proprietário decide paleta e efeitos a manter. Cursor magnético, laboratório DBA, edição do PDF, atribuições individuais dos projetos e atualização de dependências permanecem fora desta entrega. Não há autorização implícita de publicação das propostas.
