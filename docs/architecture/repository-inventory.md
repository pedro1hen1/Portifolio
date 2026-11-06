# Inventário e plano de organização — 09.2C.0

Inventário concluído antes dos movimentos. Base `010d3b3ae68349a417dac7316e1e1c4e3305001a`, branch `experiment/ux-harmonization-09-2a`, sem arquivos modificados ou não rastreados nesta worktree ao início. A worktree experimental anterior e seus arquivos locais permanecem separados.

São 277 arquivos versionados: 26 em `src`, 13 em `e2e`, 72 em `docs`, 131 em `screenshots`, seis em `scripts`, 13 em `public`, três em `assets` e 13 na raiz. O [inventário JSON](inventory-09-2c-0.json) contém todos os caminhos, imports locais/externos e grupos de hashes iguais; a [árvore anterior](tree-before.txt) registra todos os arquivos, sem incluir dependências ou builds ignorados.

## Worktrees e referências

| Worktree (nome da pasta) | Branch | HEAD inicial |
| --- | --- | --- |
| Portifolio | experiment/ux-dba-hr | 96211bf |
| Portifolio-harmonization-09-2a | experiment/ux-harmonization-09-2a | 010d3b3 |
| Portifolio-release-09-1 | release/portfolio-09-1 | 8aac04b |
| Portifolio-curriculo-release | release/curriculo-08-9 | e872e08 |
| Portifolio-release-spotlight | release/spotlight-08-6 | 5b3e1f4 |

Main/develop remotas conferidas em `8aac04bbe82def70f612b03cb6c932c88cba8ee1`. Nenhuma troca de branch estável, reset ou exclusão é necessária. Arquivos ignorados nesta worktree incluem `node_modules`, `dist`, `dist-motion-lab` e resultados de teste. Não são fontes para versionamento.

## Mapa atual → proposto

| Arquivo/diretório atual | Finalidade e dependências | Destino recomendado | Justificativa | Risco |
| --- | --- | --- | --- | --- |
| `src/App.tsx` | Compõe seções, consome i18n e conteúdo; importado por main e testes SSR | Manter | Pequena página única; extrair camadas não resolve problema demonstrado | Alto se separar a inicialização i18n dos testes |
| `src/main.tsx` | Entry React, ordem CSS e gate literal do Lab | Manter, atualizar imports movidos | Único vínculo aplicação/laboratório | Médio: preservar carregamento condicional e espaço reservado |
| `src/components/AreasOfExpertise.tsx` | Estado local do mapa, quatro áreas do catálogo | Manter | Não há segundo consumidor que exija hook ou serviço | Médio: não alterar seleção/preview |
| `src/components/ExperienceTimeline.tsx` | Disclosure nativo e filtro editorial | Manter | Um componente não justifica uma pasta feature sozinho | Baixo |
| `ProjectCarousel`, `CaseStudy`, `InteractiveProjectCard` | Embla → estudo de caso → cartão, Button compartilhado | Manter em `components` | Grafo já direto e apenas 13 componentes; não criar wrappers/barrels | Médio: física, foco e lazy load não mudam |
| `Education`, `TechnicalProjects` | Renderização de conteúdo filtrado | Manter | Fonte de dados já separada | Baixo |
| Header, Button, Portrait, seletores | UI compartilhada; Header consome seletores | Manter | Sem pasta `ui` artificial para um único botão | Baixo |
| `src/useTheme.ts`, `src/i18n.ts` | Preferências e metadados | Manter | Pastas individuais aumentariam caminhos sem separar responsabilidade | Médio para bootstrap |
| `src/content/` | Tipos, experiência, formação, contato e política de evidência | Manter | Limite editorial existente; filtro de renderização não garante sigilo do bundle | Alto se inserir dados privados |
| `src/locales/` | Dois catálogos locais com mesmas chaves | Manter | Contrato PT/EN validado | Médio se alterar dados durante organização |
| `src/styles.css` | Tokens, layout, movimento aprovado | `src/styles/site.css` | Agrupar os dois estilos estáveis, fora dos componentes | Médio: preservar bytes/ordem |
| `src/components/experiment.css` | Cinco regras da composição A carregadas sempre | `src/styles/editorial.css` | Nome atual sugere experimento embora seja estilo estável | Médio: manter seletores e ordem após site.css |
| `src/motion-lab/` (dois arquivos) | Controles, paletas e CSS opcionais; único import em main | `src/experiments/motion-lab/` | Área experimental explícita, sob cobertura TS/ESLint existente | Baixo se conservar gate e nome MotionLab |
| `public/` | URLs estáveis, PDF, retratos, fonte, headers/bootstrap | Manter integralmente | Vite copia para dist; caminhos públicos não podem mudar por organização | Alto para links/PDF |
| `assets/originals/` | Retrato original e manifesto de integridade | Manter | Não é servido pelo Vite; testes dependem do manifesto | Alto se alterar imagem |
| `e2e/` e configs | 47 testes normais e cinco do Lab | Manter | Separação por config já existe | Baixo |
| `README.md` antigo | Entrada desatualizada até Sprint 06 | Arquivar cópia e escrever entrada atual | Remover DataFlow e conexão “futura” da orientação vigente | Baixo com links corrigidos |
| `SPEC.md` antigo | Contratos históricos Sprints 02–06 | `docs/archive/spec-sprints02-06.md`; nova SPEC vigente | Preservar contexto sem orientar implementação por requisito revogado | Médio editorial |
| `docs/cloudflare.md` antigo | Preparação anterior à publicação | `docs/archive/cloudflare-preparacao.md`; ponte no caminho antigo | Conexão já existe; runbook vigente ficará no fluxo Git | Baixo |
| Relatórios `docs/sprint*.md`, `docs/performance-*`, pesquisas | História, medições e traces | Manter caminhos e indexar em `docs/archive/README.md` | Evitar invalidar evidências/scripts por movimento em massa | Alto para rastreabilidade |
| `docs/ux/` | Backlog vigente + relatórios 09.2A/B | Manter e indexar | Aprovação visual ainda pendente; relatórios não substituem guias | Baixo |
| `screenshots/` | 131 capturas, vídeos, índices e metadados | Manter; atualizar índice | Arquivos antigos são evidência, não lixo | Alto se excluir |
| `scripts/` | Seis utilitários históricos, fora dos scripts npm | Manter, classificar e documentar | Seus destinos fixos podem sobrescrever resultados históricos | Médio/alto se executados sem contexto |
| Builds/capturas 09.2A/B externos | Pacotes locais de evidência, com scripts/manifesto | Permanecer externos; inventário documental | Não transportar paths pessoais, builds ou vídeos para public | Alto para distribuição indevida |

## Scripts e assets

Os seis scripts não participam de `build`, `test` ou deploy. `capture-refinement`, `capture-education` e `capture-dba` escrevem em diretórios de sprints específicos. `measure-dataflow` pertence ao histórico do gráfico removido; `measure-experience` só aceita as pastas 06/06.1; `compare-dba-load` fixa a comparação das Sprints 07/08. São preservados para reprodução histórica, não recomendados para a versão atual. Nenhum foi executado nesta missão para evitar sobrescrever medições.

Assets usados: retratos responsivos e fallback em `Portrait`, capturas de Obsidian/portfólio nos catálogos, fonte local no CSS, favicon e bootstrap no HTML, currículo nos contatos. `portfolio-foundation.png` permanece como evidência antiga sem consumidor atual identificado; não será excluído ou movido nesta missão. Licença de fonte e original fotográfico são intencionais mesmo sem renderização direta.

## Duplicações e documentação

Não foram encontrados documentos de conteúdo binário idêntico em `docs`. Isso não elimina sobreposição editorial: README/SPEC acumulam sprints, e os arquivos editoriais antigos contêm pendências já resolvidas. Serão identificados como históricos e ligados a guias vigentes, sem reescrever o passado.

Há sete grupos de capturas idênticas por SHA-256, incluindo aliases desktop/mobile da raiz para a Sprint 06 e capturas reutilizadas entre 06 e 06.1. São usos com contexto histórico; não é justificativa suficiente para exclusão. Lista completa no JSON.

Os relatórios 09.2A/B contêm links a pacotes de evidências externos à árvore Git. Eles funcionam no ambiente de revisão, mas não acompanham um clone. A documentação vigente deve distinguir link interno validado de evidência local não distribuída. Nenhuma captura sem proveniência suficiente deve ser anunciada como estado atual.

## Decisões antes dos movimentos

Inventário fechado: mover somente quatro arquivos de fonte (CSS estável e par TSX/CSS do Lab) e três documentos de entrada obsoletos para arquivo histórico. Não criar `features`, `hooks`, `app`, aliases ou barrels por estética de árvore. Manter a renderização e as APIs. A tabela de movimentos e a árvore final serão adicionadas ao relatório da missão após validação.
