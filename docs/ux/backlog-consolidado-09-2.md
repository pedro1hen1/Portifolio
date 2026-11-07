# Backlog consolidado — Missões 09.2A e 09.2B

## Atualização da candidata V1.0

- Modern Tech foi aprovado pelo proprietário e incorporado ao tema claro normal; a avaliação visual da candidata completa continua pendente.
- Mapa e ferramentas foram integrados em um componente com estado compartilhado. A geometria é armazenada e invalidada quando o layout muda; medições comparáveis devem registrar o custo sem presumir ganho.
- Os textos de contribuição individual ainda não comprovados foram omitidos da interface de Obsidian/Jarvis. A confirmação dessas atribuições continua pendente; nenhum resultado foi inventado.
- O PDF permanece sem alteração e ainda menciona Power Automate. O Lab histórico segue isolado e não aparece no build normal. O laboratório DBA permanece adiado.
- [Decisão arquitetural](../architecture/adr/006-consolidacao-v1.md). A promoção depende de aprovação posterior.

---

## Atualização vigente — Missão 09.2B

Continuação local do commit `65029476196c53ea9062a83aff1ada2e0adf27d7`, na mesma worktree e branch. Nenhuma publicação. Os IDs abaixo seguem a nomenclatura pedida na 09.2B. O histórico 09.2A mantido ao final deve ser lido com o prefixo `09.2A/`: sua antiga UX-02 (geometria) corresponde agora a VIS-02; a antiga UX-03 (mapa versus competências) continua concluída e não é o item atual de remoção de Power Automate.

| ID atual | Problema e evidência | Proposta/resultado | Aceite e estado | Prioridade; esforço; risco |
| --- | --- | --- | --- | --- |
| UX-01 | Proprietário considera cargo/período em resumos ainda densos | Resumo só organização e `+`/`−`; todas fechadas, dados completos no corpo | Teclado/toque, múltiplas abertas e troca de idioma preservados. **Validado tecnicamente**, visual a aprovar | P1; baixo; médio de ocultar informação |
| UX-02 | Marca tinha ponto final não desejado | `publicIdentity` é Pedro Silva, cabeçalho/rodapé e testes ajustados | Sem substituição global de pontuação ou alteração do PDF. **Validado** | P2; baixo; baixo |
| UX-03 | Power Automate não deve ser apresentado no site | Retirado do modelo público e dos dois catálogos | Não aparece em UI/assets JS; PDF ainda o contém e permanece intacto. **Validado** | P1 editorial; baixo; médio documental |
| MOT-01 | Hover isolado não comunica exploração acumulativa | Preview geométrico por intervalo origem/destino, reversível, com linhas/ícones/cards sincronizados | Saltos rápidos e sentidos espelhados, saída limpa preview. **Experimento funcional validado** | P1; médio; médio de interação |
| MOT-02 | Seleção única não atende comparação de áreas | Seleção multivalor por botão/card; desmarcação e limpeza; marca visual distinta | `aria-pressed` só persistência, teclado e toque, sem filtro que oculte conteúdo. **Validado** | P1; médio; médio semântico |
| VIS-01 | Tema claro considerado neutro pelo proprietário (avaliação estética) | A Editorial Pearl, B Modern Tech, referência atual selecionável | Tokens separados, axe PT/EN claro/escuro, sem escolha definitiva. **Experimentos para aprovação visual** | P2; médio; médio de contraste |
| VIS-02 | Densidade e espaçamento de organizações longas | Letter-spacing normal no resumo, linha confortável e controle consistente; demais tokens preservados | 375/768/1440 e suíte de seis larguras sem overflow. **Validado tecnicamente** | P2; baixo; baixo |
| MOT-03 | Microinterações precisam ser comparáveis e úteis | Botões de Hero/Contato respondem a hover/foco/active; corpo do disclosure tem entrada curta | Só no build Lab e opt-in; reduced motion desliga; Spotlight excluído. **Experimento implementado** | P3; baixo; baixo |
| MOT-04 | Desejo de entrada editorial alternativa | Sequência coordenada de Hero, foto, texto e CTAs, com replay local | Sem loops, texto sem fade, até 600 ms; reduced motion estático. **Experimento implementado** | P3; baixo; médio visual |
| VIS-03 | Profundidade sutil no claro | Sombras leves em superfícies de formação e campos ativos | Opt-in no Lab e restrito ao claro, sem transformar/reduzir imagem. **Experimento implementado** | P3; baixo; baixo |
| DBA-01 | Falta evidência própria de laboratório SQL Server | Plano anterior preservado, sem execução | **Adiado explicitamente** até consolidar interface; só dados sintéticos em ambiente autorizado | Futuro; médio/alto; alto fora de isolamento |
| DOC-01 | Currículo mantém Power Automate e metadados históricos | Detectada divergência com site, sem alterar arquivo | Duas páginas e SHA-256 iguais; revisão documental requer instrução própria. **Adiado** | P2; baixo; editorial |
| UX-04 | Atribuição individual de Obsidian/Jarvis incompleta | Redação honesta da 09.2A preservada | Continua dependendo de confirmação do proprietário. **Pendente** | P2; baixo; editorial |
| QA-01 | Capturas manuais não são regressão visual automática; alertas dev históricos | Novos testes de interação e laboratório; nenhuma atualização de dependência | Snapshots e manutenção de dependências ficam em escopo próprio. **Pendente** | P2; médio; médio |

### Componentes e separação

- UX-01: `ExperienceTimeline.tsx` e regras de timeline; nenhum campo removido do modelo de experiências.
- MOT-01/02: `AreasOfExpertise.tsx`; eventos locais, proximidade a oito retângulos (quatro ícones/quatro cards), sem listeners de janela. Navegação para ferramentas permanece em links distintos dos botões de seleção.
- VIS-01/MOT-03/04/VIS-03: módulo `src/motion-lab/`, importado apenas quando o modo explícito é `motion-lab`. Build normal não inclui controles, paletas ou efeitos opcionais. URL guarda opções locais; o tema do site continua Sistema/Claro/Escuro.
- O mapa funcional e os ajustes editoriais pertencem à candidata local. O toggle não torna essas alterações publicadas: Main/develop permanecem intactas.
- Mantida referência compilada 09.2A fora do Git para comparação. Nenhum trabalho parte novamente da Main.

### Defeito encontrado durante a validação

O carregamento assíncrono do painel do Lab deslocava o Hero em 45 px (teste reproduzível; CLS de laboratório 0,045 mobile/0,03125 desktop nas amostras iniciais). Reserva síncrona do espaço do painel antes da renderização corrige a causa. O teste bloqueia o chunk para verificar a mesma posição antes/depois, sem mascarar com espera arbitrária. A medição inicial foi preservada separadamente da medição final.

### Decisões preservadas

Spotlight, retrato original, projetos, contatos e PDF não foram redesenhados. Não há bibliotecas novas, cursor magnético, WebGL, efeitos contínuos, promessas de desempenho ou dados corporativos novos. As propostas de paleta e de motion aguardam avaliação visual; testes não demonstram preferência de usuários reais.

---

## Histórico fechado — 09.2A

Os estados e identificadores abaixo descrevem a entrega 09.2A, antes das decisões mais recentes. Em caso de diferença, prevalece a atualização 09.2B acima.

Base: release 09.1, `8aac04bbe82def70f612b03cb6c932c88cba8ee1`. Trabalho local na branch `experiment/ux-harmonization-09-2a`, sem promoção ou publicação.

## Fontes e interpretação

- Auditoria 09 disponível na worktree original: `C:/Users/pedro/Documents/Portifolio/docs/auditoria-arquitetural-09.md`.
- Release confirmada: `C:/Users/pedro/Documents/Portifolio-release-09-1/screenshots/release-09-1/RELATORIO.md`.
- Documentos históricos 08.6/08.9/08.9.1 na worktree original e revisão heurística com Interactive Portfolio, Editorial Portfolio Chapters e Portfolio Case Study Writer registrada na conversa.
- O relatório complementar completo não foi localizado como Markdown nos diretórios consultados. Os traces de arraste em `%TEMP%/portfolio-09-complementar` são evidências históricas, não prova de falha da release atual. A release 09.1 registra a resolução de prontidão do Embla, sem redesign.
- Proposta 09.2A fornecida pelo proprietário. Conteúdo profissional público da release é a fonte editorial; não se consultaram documentos privados nem se inferiram responsabilidades adicionais.

**Defeito comprovado** exige reprodução. **Oportunidade heurística** é uma avaliação de clareza/composição, não resultado de entrevista. Status: pendente, implementado, validado ou adiado. Validação técnica não substitui aprovação visual do proprietário.

| ID | Natureza | Prioridade | Status nesta entrega |
| --- | --- | --- | --- |
| UX-01 | Melhoria solicitada: experiência expansível | P1 | Validado |
| UX-02 | Harmonização visual localizada | P2 | Validado |
| UX-03 | Redundância entre mapa e competências | P2 | Validado |
| UX-04 | Atribuições individuais dos projetos incompletas | P2 | Pendente |
| UX-05 | Densidade em Formação e Serviços | P2 | Validado |
| UX-06 | Descoberta do contato | P2 | Validado |
| UX-07 | Captura do portfólio desatualizada | P2 | Validado |
| UX-08 | Nomenclatura de Obsidian | P2 | Validado |
| DBA-01 | Ausência de laboratório DBA executado | P1 de conteúdo futuro | Adiado |
| DOC-01 | Metadados do currículo público | P2 editorial | Adiado |
| MOT-01 | Motion opcional e preservação de interações | P3 | Adiado |
| QA-01 | Proteções visuais e acompanhamento técnico | P2 | Pendente |

## UX-01 — Experiência expansível

- **Problema/evidência:** quatro descrições e listas de tecnologias inicialmente abertas na release; aumenta o volume de leitura. O proprietário solicitou divulgação progressiva.
- **Impacto:** percorrer empregadores e períodos antes de escolher detalhes.
- **Componentes:** `ExperienceTimeline.tsx`, modelo `experience.ts`, estilos e testes.
- **Proposta executada:** `details/summary` nativos; cargo, organização e período sempre visíveis. `current` explícito nos dois idiomas, SEST aberto inicialmente. Chave por ID estável mantém a abertura na troca de idioma.
- **Decisão:** expansão independente, permitindo comparação; não forçar accordion exclusivo. Não animar altura nem adicionar JS para um comportamento nativo.
- **Aceite:** quatro entradas na ordem aprovada; foco visível; Enter/Espaço/toque; dados e campos opcionais preservados; estados nos dois temas/idiomas.
- **Esforço/risco:** baixo; risco médio de esconder informação essencial, mitigado pelo resumo sempre visível e testes.

## UX-02 — Consistência visual

- **Problema/evidência:** controles de detalhe sem hierarquia própria e densidade desigual entre formação acadêmica e estudos. Avaliação heurística.
- **Impacto:** leitura mais longa e ritmo irregular.
- **Componentes:** `styles.css`, timeline e formação.
- **Proposta executada:** reutilizar raios, cores e espaços existentes; separadores de timeline, controle de expansão com foco e marcador atual; ajustes nas regras originais, sem novo arquivo de overrides. Escala global de títulos, Hero, fotografia, mapa e Spotlight preservados.
- **Aceite:** mesmas superfícies e tokens nos temas, leitura sem cortes nas seis larguras; nada de reduzir globalmente fontes ou comprimir toda a página.
- **Esforço/risco:** baixo/médio; risco visual médio, com comparação de capturas.

## UX-03 — Mapa e competências com funções diferentes

- **Problema/evidência:** títulos e descrições repetiam as quatro áreas; SQL Server ainda descrito apenas como estudo embora a experiência pública já comprove operações.
- **Impacto:** pouca informação adicional ao avançar pela página.
- **Componentes:** catálogos PT/EN; mapa permanece intocado.
- **Proposta executada:** mapa responde áreas; competências apresenta operação/recuperação de bases, suporte Windows, rotinas/integrações e aplicações/qualidade. T-SQL, Agent, backup/restore, permissões e suporte já constam do conteúdo aprovado.
- **Aceite:** quatro destinos do mapa preservados e pertinentes; títulos distintos; sem novos níveis de domínio, tecnologias corporativas inferidas ou resultados fictícios.
- **Esforço/risco:** baixo; risco editorial médio, controlado por rastreio à release.

## UX-04 — Projetos e contribuições

- **Problema/evidência:** Obsidian e Jarvis não discriminam participação individual por recurso. Não é seguro converter descrição da aplicação em atribuição pessoal.
- **Impacto:** limita a avaliação de capacidade pelo recrutador.
- **Componentes:** catálogos, detalhes já existentes no Spotlight.
- **Proposta executada:** redação mais direta sobre escopo e limites; problema, solução/estado e participação continuam nos detalhes. Portfólio mantém a contribuição confirmada de posicionamento, escopo e revisão. Layout, física e transições do Spotlight intactos.
- **Pendência:** proprietário listar por projeto decisões, recursos e responsabilidades efetivamente realizados, indicando coautoria/apoio quando aplicável. Sem confirmação, não declarar implementação individual.
- **Aceite restante:** participação rastreável e aprovada nos dois idiomas, com links/evidências reais; sem métricas inventadas.
- **Esforço/risco:** baixo para redação, depende de confirmação; risco editorial alto se inventado.

## UX-05 — Formação e Serviços

- **Problema/evidência:** cada estudo repetia sua categoria e uma frase como “Estudo de PostgreSQL”; serviços misturavam descrição de problema com ressalvas repetitivas.
- **Impacto:** leitura repetida sem informação adicional.
- **Componentes:** `Education.tsx`, catálogos e estilos.
- **Proposta executada:** categoria comum para estudos e nomes visíveis em linha flexível; dados originais preservados. Formação acadêmica e ITIL visíveis sem clique; redução localizada de padding e títulos secundários. Serviços descrevem problema e possíveis entregáveis, sujeitos a escopo acordado.
- **Aceite:** graduação 2021, pós 2025, ITIL certificação, AZ-104 preparação e Alura curso; PostgreSQL/Oracle/Power Automate estudos; sem promessa de resultado ou competência nova.
- **Esforço/risco:** baixo/médio; risco editorial e de reflow médio.

## UX-06 — Contato e navegação

- **Problema/evidência:** contato já acessível pelo menu, porém Hero não oferecia conexão direta. Oportunidade heurística, não defeito funcional.
- **Comparação:** A manter dois CTAs de exploração; B substituir o secundário por LinkedIn; C acrescentar CTA após projetos. Escolhida B para manter dois controles e evitar novo bloco repetido.
- **Componentes:** `App.tsx`, tradução e testes; reutiliza canal aprovado e botão existente.
- **Aceite:** destino real, rótulo traduzido, teclado, nenhum canal novo; sem LinkedIn aprovado, fallback para projetos. Menu mantém acesso a projetos; contato e download preservados.
- **Esforço/risco:** baixo; risco baixo, decisão visual a aprovar.

## UX-07 — Evidências atualizadas

- **Problema/evidência:** imagem/caption do portfólio citava Sprint 06/6c2a6e2.
- **Proposta executada:** captura real do domínio publicado em 05/11/2026, viewport 1440×1000, release 09.1/8aac04b; mesmas dimensões e caminho. Sem render conceitual.
- **Aceite:** imagem autêntica, caption/alt nos dois idiomas, requisição adiada e dimensões preservadas.
- **Esforço/risco:** baixo; risco de bytes adicionais medido no relatório.

## UX-08 — Identidade e nomenclaturas

- **Problema/evidência:** nome público “Obsidian Chess Lab” diverge do título atual “Obsidian” e marca OBSIDIAN no aplicativo público consultado em 05/11/2026.
- **Proposta executada:** nome visível Obsidian em PT/EN e fallback sem JS; ID, URL, arquivo de captura e status preservados. Pedro Silva e cargos oficiais intactos.
- **Aceite:** seletores traduzidos, link real e identidade consistente sem renomeação de estrutura interna desnecessária.
- **Esforço/risco:** baixo; risco baixo; proprietário confirma a apresentação visual final.

## DBA-01 — Laboratório SQL Server demonstrável (futuro)

- **Problema/evidência:** evidências públicas de aplicações não substituem evidência técnica de operações SQL Server. Lacuna de conteúdo, não falha do carrossel.
- **Proposta:** priorizar Backup & Recovery, reutilizando [o plano existente](../labs/backup-recovery-sprint09.md). Health Check/monitoramento/troubleshooting são alternativas posteriores.
- **Aceite:** ambiente explicitamente isolado e autorizado, dados sintéticos, scripts autorais versionados, restore integral executado em destino separado, checks de integridade e dados, logs sanitizados, versões e limites, runbook e reprodução. `VERIFYONLY` isolado não comprova restauração. Medir tempos apenas após execução.
- **Dependências:** aprovação do ambiente, implementação e revisão técnica/editorial. Nenhuma conexão ou operação SQL executada nesta missão. Nada publicado como concluído.
- **Esforço/risco:** médio/alto em sprint própria; risco alto fora do isolamento.

## DOC-01 — Currículo público

- **Evidência:** PDF autorizado na 09.1 tem duas páginas, download funcional e metadados MSIP herdados da classificação aplicada pelo proprietário.
- **Decisão:** arquivo não modificado; hash conferido. Revisão de metadados e eventual nova cópia dependem de instrução específica.
- **Aceite futuro:** autorização e conteúdo preservados, duas páginas/texto selecionável, hash e MIME/download reais; sem apagar restrição legítima.
- **Esforço/risco:** baixo técnico; risco editorial médio. Link da release permanece funcional.

## MOT-01 — Motion Design (futuro)

- **Evidência:** Hero e Spotlight já têm movimento aprovado; parallax/cursor opcional não são necessários à harmonização.
- **Decisão:** não introduzir animações experimentais. Disclosure usa mecanismo nativo, sem animação de altura. Ícone comunica estado também por forma, sem depender de movimento.
- **Aceite futuro:** benefício perceptível e medido, reduced motion, contraste de texto durante toda transição, comparação real de interação e CPU. Não ativar automaticamente.
- **Esforço/risco:** variável; risco de regressão visual/performance médio.

## QA-01 — Testes, arquitetura e manutenção

- **Histórico já resolvido pela 09.1:** pressed do mapa por ativação; experiência pública sem sessionStorage; prontidão do Embla no arraste; build A sem flag experimental; DataFlow decorativo removido. Não reabrir como defeitos atuais sem reprodução.
- **Nesta missão:** testes de disclosure e estado/tradução/toque/teclado; axe expandido; seis larguras; suíte original e fotografia/carrossel preservados; capturas comparativas reais.
- **Pendente:** snapshots visuais automatizados ainda não existem; capturas desta entrega requerem revisão humana. `npm ci` mantém dez alertas moderados de desenvolvimento históricos; não atualizar dependências nesta missão.
- **Arquitetura:** nenhuma evidência justifica fragmentar App ou criar hook de accordion; API nativa é suficiente. Arquivos de revisão privada não entram na nova worktree.
- **Aceite futuro:** bases visuais deliberadas em ambiente estável e tratamento de dependências em escopo próprio, sem `audit fix --force`.
- **Esforço/risco:** médio; risco de falsos positivos de snapshot/atualização de dependências médio.

## Sequência recomendada

1. Revisão visual desta harmonização pelo proprietário; nenhum push/merge/deploy automático.
2. Confirmar atribuições de Obsidian/Jarvis (UX-04).
3. Executar um laboratório real sob DBA-01, em missão própria.
4. Planejar proteção visual e manutenção de dependências (QA-01).
5. Só então considerar novos efeitos opcionais (MOT-01).
