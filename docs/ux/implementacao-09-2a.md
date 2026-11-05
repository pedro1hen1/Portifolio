# Missão 09.2A — harmonização para revisão

## Entrega e isolamento

- Base remota confirmada com `git fetch origin`: Main/develop em `8aac04bbe82def70f612b03cb6c932c88cba8ee1`.
- Worktree: `C:/Users/pedro/Documents/Portifolio-harmonization-09-2a`.
- Branch nova: `experiment/ux-harmonization-09-2a`, criada a partir de origin/Main.
- Prévia da harmonização: <http://127.0.0.1:4213/#experiencia>.
- Comparação 09.1: <http://127.0.0.1:4212/#experiencia>, servida pelo build da worktree release-09-1.
- A experimental anterior continua em `96211bf7161e66958bc19ef3bb59d733bd6e8af5`. Arquivos não rastreados e privados originais preservados.
- Nenhum push, merge, deploy, alteração de Main/develop ou instalação de pacote/skill. `npm ci` reinstala apenas o lockfile existente, sem atualização.
- SHA local final e hashes dos assets: [manifesto das evidências](../../../Portfolio-evidencias-09-2a/manifesto.json), gerado após o commit local.

## Decisões de composição

Preservada a versão A, alinhada à esquerda, com fotografia à direita no desktop, Manrope nos títulos, texto em Segoe UI/system e hierarquia editorial. Paleta existente: grafite `#0b0e14`, superfície `#10161e`, texto `#f3f4f6`, turquesa `#54c6c0`; no claro, fundo `#f7f8f6`, texto `#17212b`, acento `#106d69`.

Sem novo tema ou sistema de cards. Mantidos os tokens de controle `.625rem`, card `1rem` e superfície `1.25rem`, além dos tratamentos autorais já aprovados. Alterações nas regras originais de timeline/formação, sem acrescentar arquivo de overrides. Títulos globais, margens de seção, fotografia, mapa e movimento do Spotlight preservados. Não introduzidas animações experimentais, cursor magnético ou Parallax.

### Experiência

Quatro `details` nativos, com um `summary` contendo o título e os dados essenciais. Empresa, cargo e período continuam à vista. O campo editorial `current` abre o SEST SENAT inicialmente; as anteriores iniciam fechadas. IDs estáveis evitam remontar os elementos ao traduzir.

Expansão independente foi preferida ao accordion exclusivo: permite comparar duas experiências e não fecha conteúdo em outro ponto da página. Enter/Espaço/toque funcionam nativamente; `+`/`−`, borda e foco visível comunicam estado sem depender de animação. Não há animação de altura ou temporizador. O deslocamento de conteúdo ao expandir é consequência da ação do usuário, não troca automática de layout.

Todos os campos do modelo permanecem: descrição, área, responsabilidades, desafios, tecnologias e contribuições opcionais. Não foram inventadas novas responsabilidades para preencher o detalhe. Filtro `approved`/`public` mantido.

### Inventário de redundâncias

| Antes | Depois | Conteúdo preservado |
| --- | --- | --- |
| Mapa e competências repetiam quatro títulos | Mapa mantém áreas; competências passa a ferramentas/capacidades práticas | Quatro destinos de navegação mantidos |
| “Experiência profissional” repetido em cada entrada | Identificação pela seção e timeline | Empresas, cargos, datas e descrições intactos |
| Todas as responsabilidades visíveis inicialmente | SEST aberto, demais sob demanda | Nenhum dado profissional removido |
| Estudos repetiam categoria e “Estudo de…” por tecnologia | Categoria compartilhada, nomes em linha flexível | PostgreSQL, Oracle e Power Automate, sem alegar certificação |
| Serviços com descrição/ressalvas repetidas | Problema e possíveis entregáveis, sob escopo acordado | Três frentes reais e limites de contratação |
| Captura Sprint 06 do portfólio | Captura real da release 09.1 | Mesmo caminho, dimensões e carregamento adiado |

### Mapa, competências e serviços

Mapa intocado: SQL Server, infraestrutura, automação e desenvolvimento. Competências agora detalha operação/recuperação, suporte Windows, rotinas e aplicações/qualidade. T-SQL, Agent, permissões, backup/restore e monitoramento já estão na trajetória aprovada; não foram acrescentados Intune/Entra por inferência nem níveis de proficiência.

Serviços responde que problemas podem ser avaliados e quais entregáveis podem ser acordados. Nenhuma promessa de disponibilidade, segurança ou melhora de performance garantida.

### Projetos e evidências

O componente, CSS de transições, setas, seletor, física e carregamento do Spotlight não foram modificados. Mudanças apenas nos dados editoriais e na imagem do portfólio.

- Obsidian: o aplicativo público <https://obsidian-chess-lab.pitterller.workers.dev/> foi consultado em 05/11/2026. O título é “Obsidian”, a marca é OBSIDIAN e o rodapé informa candidata 0.2.0-beta.1. Nome visível padronizado para Obsidian; ID `obsidian-chess-lab`, URL, captura e status mantidos.
- Jarvis continua protótipo local, respostas simuladas e ilustração conceitual, sem IA conectada ou download público afirmado.
- Obsidian/Jarvis: a participação individual por implementação continua não discriminada. Redação honesta e pendência UX-04 no [backlog](backlog-consolidado-09-2.md). Não transformar descrição do produto em atribuição pessoal.
- Portfólio: contribuição confirmada de posicionamento, escopo, acompanhamento e revisão preservada. Nova captura do domínio publicado em 1440×1000, dark, em 05/11/2026; legenda release 09.1/8aac04b, alt PT/EN. Arquivo PNG cresceu de 260.119 para 267.280 bytes (+7.161); sem alterar proporções.

Formação essencial continua visível sem clique: ADS/Projeção/2021, Ciência de Dados/Gran/2025, ITIL/PeopleCert, AZ-104 preparação e Alura curso. Estudos não foram convertidos em cursos concluídos.

### Contato: escolha entre A/B/C

- A: dois CTAs de exploração, como na 09.1.
- B: manter “Conhecer minha atuação” e substituir o secundário por LinkedIn.
- C: novo CTA após projetos.

Escolhida B para dar acesso direto à conversa sem aumentar a quantidade de botões nem criar um bloco adicional. Projetos continuam no menu. O canal é obtido da configuração aprovada por idioma; sem LinkedIn disponível, o CTA secundário volta a projetos. Contato editorial amplo e download preservados. A escolha é heurística, não resultado de teste de conversão.

## Comparação de densidade

Chromium headless instalado pelo Playwright, Windows, Node 24.20.0. Mesmos viewports com altura 1000 px, fontes e imagens prontas, PT-BR/dark, reduced motion para capturas estáveis. Ambas as versões começam no estado padrão; altura inclui padding da seção. Medidas em CSS px via `getBoundingClientRect()` e `scrollHeight`.

| Largura | Experiência 09.1 | Experiência 09.2A | Diferença | Formação 09.1 → 09.2A | Página 09.1 → 09.2A |
| --- | ---: | ---: | ---: | ---: | ---: |
| 375 | 1.638,5 | 1.185,4 | −27,7% | 2.182,2 → 1.796,9 | 10.991 → 10.193 |
| 768 | 1.308 | 879,9 | −32,7% | 1.602,0 → 1.333,0 | 8.402 → 7.741 |
| 1440 | 1.259 | 855,4 | −32,1% | 1.630,5 → 1.160,3 | 7.512 → 6.605 |

A página também recebe textos mais específicos em competências; o objetivo não foi reduzir cada linha. Não se mediu tempo de descoberta nem cansaço de pessoas reais. A leitura mais organizada é avaliação heurística; as alturas são medições reais de uma configuração de captura, não métricas de usabilidade.

Dados brutos: [antes](../../../Portfolio-evidencias-09-2a/before/metrics.json), [depois](../../../Portfolio-evidencias-09-2a/after/metrics.json). Doze combinações por versão: 375/768/1440, PT/EN, dark/light. Todas as candidatas sem overflow ou erro de página e com estado inicial `[true, false, false, false]`.

## Qualidade e testes

- `npm.cmd ci`: sucesso; dez alertas moderados históricos da árvore completa. Não aplicado `audit fix` nem alterado lockfile.
- `npm.cmd run lint`: sucesso.
- `npm.cmd run build`: TypeScript/Vite sem falhas, build normal sem flag de revisão.
- `npm.cmd test`: **42/42**, seis workers, build final. Base tinha 38; quatro novos testes de harmonização.
- Ciclo red/green: quatro novos testes falharam na base pela ausência de disclosure/diferenciação; quatro passaram após a implementação. A suíte completa passou duas vezes; a última corresponde ao build com indicador `+`/`−` final.
- Cobertura nova: quatro resumos e estados iniciais; teclado Enter/Espaço/foco; toque emulado; tema do sistema; preservação do disclosure na tradução; capacidades diferentes dos títulos do mapa; destinos das quatro âncoras; dois CTAs e LinkedIn correto; caption atualizada; seis larguras; axe também com detalhes expandidos.
- Cobertura existente preservada: PT/EN e paridade dos catálogos, temas e persistência, CSP, currículo HTTP/MIME/assinatura/download attribute, fotografia/hash do original, links, Spotlight setas/seleção/mouse drag/swipe emulado/inert/fallback/contraste durante transições e reduced motion.
- Axe sem violações nas verificações executadas, incluindo experiência expandida/competências/serviços nos dois temas/idiomas e a bateria de todos os slides. Isso não equivale a certificação WCAG nem teste humano de leitor de tela.
- Ajustados testes com nomes/CTAs antigos para verificar os novos destinos sem reduzir a cobertura do Spotlight.

## Custo e segurança

Comparação do tamanho dos mesmos assets com `node:zlib.gzipSync` padrão no mesmo ambiente; valores em bytes. Essa medição tem configuração de compressão própria e não deve ser misturada com os números resumidos pelo Vite.

| Recurso | 09.1 | 09.2A | Delta |
| --- | ---: | ---: | ---: |
| JS inicial gzip | 98.632 | 98.842 | +210 |
| Embla adiado gzip | 7.210 | 7.210 | 0 |
| CSS gzip | 5.522 | 5.764 | +242 |

Nenhuma biblioteca nova. A inicialização do carrossel, prioridade do retrato e estratégia de imagens permanecem iguais; o teste de ausência de captura na abertura passou. Não foram medidos novos LCP/CLS/INP/CPU, portanto não se afirma ganho de velocidade.

PDF não modificado, hash SHA-256 `6eb751b9f7361c11cc749ebaa2cf3c6408872c4d20dd4d417912da3effb7c841`, igual à release. Metadados continuam fora do escopo; DOC-01 registrado. `noindex, nofollow` preservado. Nova worktree não recebeu arquivos privados, skills, drafts ou capturas de teste em `public/`; inspecionada a lista de arquivos do build. Apenas conteúdo público já aprovado foi usado.

## Revisão de contratação e visual

- **RH:** empregadores, cargos e datas são encontrados sem expansão; a atuação atual mantém o resumo aberto. LinkedIn aparece no Hero e no contato; currículo continua secundário.
- **Gestor DBA:** SQL Server segue no H1, mapa e experiência; competências agora apresenta ferramentas e operações. Ainda falta laboratório executado com evidência própria; não foi publicado placeholder.
- **Freelancer:** serviços descrevem problemas e entregáveis possíveis, com acesso e escopo acordados. Projetos continuam demonstráveis sem atribuições inventadas.
- **Visual:** mantidos retrato à direita, mapa aprovado, geometria autoral, tipografia e cores. Formação compacta e timeline foram inspecionadas em capturas desktop/mobile e temas. Novas referências são evidências de revisão, não snapshots automatizados.

### Standards — revisão independente de código

Nenhum achado concreto de padrão ou smell que justifique mudança. `summary` contém um único título, estado nativo conserva o DOM por ID, CTA deriva do canal aprovado e estudos têm categoria comum. Não foram introduzidos hooks/abstrações/dependências desnecessários. Revisão independente somente leitura; os testes e a inspeção visual foram executados pelo responsável da entrega.

### Spec — revisão independente de requisitos

Nenhum desvio concreto ou crítico. Participação de Obsidian/Jarvis permanece parcial e explicitamente permitida pela especificação quando documentada como lacuna editorial. A auditoria complementar completa não foi recuperada como Markdown; isso é uma limitação de rastreabilidade, não demonstração de uma falha de produto. As capturas e comparações foram concluídas após o parecer.

Total: zero achados de Standards e zero desvios concretos de Spec; aprovação visual continua com o proprietário.

## Skills e limites

- `frontend-design`: aplicada para manter direção A e revisar composição/escrita, sem gerar nova identidade.
- `vercel-react-best-practices`: aplicada à decisão de usar disclosure nativo, sem estado/efeito ou pacote adicional.
- `web-design-guidelines`: regras oficiais consultadas para semântica, foco, imagens, toque e movimento reduzido.
- `ui-ux-pro-max`: buscas locais para disclosure/teclado; não houve correspondência específica suficiente para accordion. Usadas apenas recomendações gerais pertinentes de teclado como fallback, sem fingir recomendação especializada.
- `code-review`: aplicada por dois revisores independentes, Standards/Spec, contra a base fixa e os arquivos novos.
- `test-driven-development` e `ponytail`: comportamento comprovado antes/depois e menor implementação completa.
- `improve-codebase-architecture`: instalada e consultada, não executada integralmente: nova auditoria/refatoração/HTML com CDN não pertence a este escopo. `critique` não encontrada no inventário local. `agent-browser`: stub presente, CLI não localizada; usado Playwright existente.
- Não instaladas skills externas de portfólio; seus critérios da revisão anterior foram reaproveitados seletivamente, sem executar código externo.

## Evidências para aprovação

Pacote completo fora do Git: [Portfolio-evidencias-09-2a](../../../Portfolio-evidencias-09-2a). Contém 40 capturas antes, 40 depois, a captura pública usada no card e medições. Não é necessário versionar dezenas de PNGs para revisar código.

| Área | Antes | Depois |
| --- | --- | --- |
| Experiência desktop dark | [09.1](../../../Portfolio-evidencias-09-2a/before/1440-pt-dark-experiencia.png) | [09.2A](../../../Portfolio-evidencias-09-2a/after/1440-pt-dark-experiencia.png) |
| Experiência mobile light | [09.1](../../../Portfolio-evidencias-09-2a/before/375-pt-light-experiencia.png) | [09.2A](../../../Portfolio-evidencias-09-2a/after/375-pt-light-experiencia.png) |
| Competências desktop | [09.1](../../../Portfolio-evidencias-09-2a/before/1440-pt-dark-competencias.png) | [09.2A](../../../Portfolio-evidencias-09-2a/after/1440-pt-dark-competencias.png) |
| Formação mobile light | [09.1](../../../Portfolio-evidencias-09-2a/before/375-pt-light-formacao.png) | [09.2A](../../../Portfolio-evidencias-09-2a/after/375-pt-light-formacao.png) |
| Serviços desktop light | [09.1](../../../Portfolio-evidencias-09-2a/before/1440-pt-light-servicos.png) | [09.2A](../../../Portfolio-evidencias-09-2a/after/1440-pt-light-servicos.png) |
| Página desktop PT/dark | [09.1](../../../Portfolio-evidencias-09-2a/before/1440-pt-dark-page.png) | [09.2A](../../../Portfolio-evidencias-09-2a/after/1440-pt-dark-page.png) |
| Página mobile EN/light | [09.1](../../../Portfolio-evidencias-09-2a/before/375-en-light-page.png) | [09.2A](../../../Portfolio-evidencias-09-2a/after/375-en-light-page.png) |

## Próximas decisões

1. Proprietário aprova densidade, nome Obsidian e CTA do Hero na prévia.
2. Confirma atribuições de Obsidian/Jarvis antes de ampliar a redação.
3. Decide uma missão separada de laboratório DBA real e proteção visual automatizada.

Não houve teste em aparelho físico, entrevista de recrutamento, medição de conversão, nova auditoria humana de leitor de tela ou benchmark de Core Web Vitals. Nenhuma publicação automática foi realizada.
