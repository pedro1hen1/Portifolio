# Sprint 05 — Clareza profissional e interação perceptível

## Contrato e escopo antes da implementação

Base develop: `51b8190dd93e17eb01519a9f656afdcd0c2a25b4`. Main remota: `e5eb36dbb0e159c9bd46efdc1b83bc8390edcc24`. Árvore inicialmente limpa. Não promover nem publicar na Cloudflare.

Preservar React/TypeScript/Vite, tokens, retrato aprovado, conteúdo verificável e noindex. Alterar conteúdo tipado, App, estudos de caso, SVG/CSS e respectivos testes. Reutilizar controller de movimento e benchmark, sem biblioteca nova. Não incluir nomes, canais ou responsabilidades sem autorização.

## Inspeção heurística inicial por persona

Esta avaliação usa personas e a interface real, não participantes nem métricas de conversão.

| Jornada | Quem é / o que faz | Descoberta e credibilidade | Próxima ação / lacunas | Gravidade e recomendação |
| --- | --- | --- | --- | --- |
| RH | Nome ausente; especialidade aparece após slogan abstrato | Experiência só na seção Sobre; não há empregos, formação ou certificados autorizados | Sem contato ou currículo; CTA de experiência chega a projeto autoral | Alta: título concreto, acesso direto à experiência e distinção de evidências; nome/canais dependem de autorização |
| Gestor técnico | SQL Server e Microsoft reconhecíveis, escopo pouco concreto | Apenas portfólio verificável; textos não comprovam administração de ambientes | Screenshot acessível; falta histórico técnico autorizado | Alta: distinguir especialidades declaradas de ferramentas demonstradas no projeto; não inventar sustentação ou domínio avançado |
| Cliente | Serviços existem, mas descritos de forma genérica | Escopos comerciais separados do projeto, sem entregas externas comprovadas | Contato retorna para serviços, criando um ciclo | Alta: ofertas e limites concretos; canal real só após confirmação |

Nas três jornadas há redundância entre Hero, barra de princípios, Sobre e competências. A informação existe, mas exige rolagem e interpretação. Remover a barra redundante e dar títulos previsíveis às seções.

## Diagnóstico da animação

Sprint 04 apenas na develop; Main remota ainda não contém o efeito. A mídia exige largura ≥768, hover, pointer fine e no-preference. A amplitude 8×5px, linhas com opacidade .3 e posição após o slogan reduzem a percepção. Não é possível determinar qual dispositivo/preferência o proprietário usou. Esses fatores são condições verificáveis, não uma causa pessoal presumida.

Contrato visual: Hero com especialidade legível e no máximo dois CTAs reais; retrato separado; diagrama com moldura discreta, legenda instrutiva apenas em dispositivos elegíveis, maior contraste e amplitude moderada 20×10px. Sem loops constantes. Card revela levemente a imagem, preservando posição do link; foco produz o mesmo feedback. Navegação ganha sublinhado por transform. Reduced motion/touch mantêm conteúdo e dispensam movimento.

## Conteúdo e autorizações

Nenhuma skill de Humanizer, UX Writing, Content Design ou Plain Language foi encontrada na busca pelos catálogos e diretórios de skills locais. Não foi instalada uma skill. Revisão editorial baseada nos critérios de linguagem direta da missão.

Nome/assinatura, contatos, empregos, formação, certificações e currículo aguardam confirmação. Exemplos de T-SQL, backup, Active Directory, Intune, Entra e Microsoft 365 são itens a confirmar, não comprovação de experiência. Conteúdo público deve distinguir especialidades fornecidas de tecnologias verificadas neste portfólio.

## Arquitetura de informação e matriz de descoberta

Ordem final: Hero → Sobre → Experiência → Competências → Projetos → Serviços → Contato. Experiência vira seção própria com h2 e item de navegação. Mantidos os dois destinos reais do Hero: projetos e experiência. Não há CTA que simule contato ou currículo.

Contagem abaixo: cliques em links da própria página a partir do topo; rolagem é indicada separadamente. É inspeção do fluxo, não teste cronometrado com usuários.

| Pergunta | Sprint 04 | Sprint 05 | Ações e limite atual |
| --- | --- | --- | --- |
| Quem é o profissional? | Marca genérica e fotografia | Fotografia preservada; identidade tipada preparada, ainda neutra por falta de autorização | 0; nome não confirmado, lacuna não resolvida |
| Qual a especialidade? | Slogan; título técnico em texto secundário | Banco de Dados e Infraestrutura no h1; SQL Server/Microsoft/automação no Hero | 0 em ambas; hierarquia melhorada |
| Com quais tecnologias trabalha? | Cards abstratos; tags do projeto | Especialidades declaradas separadas de tecnologias neste projeto | 1 para Competências; 1 para evidência em Projetos |
| Qual sua experiência? | CTA do Hero; timeline dentro de Sobre | CTA e navegação direta à seção Experiência; natureza autoral explícita | 1 em ambas pelo Hero; antes Sobre + rolagem pela navegação, agora 1 direto |
| Que projetos realizou? | Um caso com termos genéricos | Problema, implementação, contribuição e captura real identificada | 1 para Projetos + 1 para a evidência, em ambas |
| Que serviços oferece? | Escopos genéricos | Necessidade concreta, proposta e limites por oferta | 1 para Serviços, em ambas |
| Como entrar em contato? | 1 para Contato + link que retorna a Serviços | 1 para Contato; estado honesto sem link circular e estrutura para canais confirmados | Sem canal autorizado: tarefa ainda não pode ser concluída |
| Formação, certificações e currículo? | Ausentes | Ausentes; não inventados nem usados como espaço promocional | Não disponíveis; pendência editorial |

Para RH, o foco técnico fica explícito, mas o currículo continua incompleto. Para o gestor, os limites de evidência ficam visíveis; isso melhora precisão sem criar profundidade técnica fictícia. Para o cliente, os serviços ficam mais concretos, mas a conversão segue bloqueada por ausência de canal real.

## Revisão editorial antes/depois

| Local | Antes | Depois | Justificativa |
| --- | --- | --- | --- |
| Hero | Tecnologia sólida. Soluções que conectam. | Banco de Dados e Infraestrutura. Soluções tecnológicas. | Substitui slogan pela especialidade reconhecível |
| Introdução | Um olhar integrado para desafios de tecnologia. | SQL Server · Infraestrutura Microsoft · Automação | Termos pesquisados por recrutadores no primeiro bloco |
| Sobre | A tecnologia faz mais sentido quando as partes conversam. | Dados, ambientes e aplicações. Do escopo à solução. + Meu foco está em SQL Server, infraestrutura Microsoft e soluções para empresas. | Resumo concreto, sem promessa de resultados |
| Competências | A informação como base para decisões e aplicações empresariais. | Banco de dados para aplicações e processos empresariais. | Reduz abstração; detalhe identifica especialidade declarada; limites de evid?ncia ficam registrados na auditoria |
| Desenvolvimento | Aplicações Web / interfaces e soluções empresariais | React · TypeScript · Vite; ferramentas demonstradas neste projeto | Associação a uma evidência verificável, sem declarar domínio avançado |
| Caso | Contexto e objetivo / Solução / Participação pessoal | Problema / O que foi desenvolvido / Minha contribuição | Perguntas diretas, contribuição sem atribuir autoria individual de todo o código |
| Serviços | Soluções para ambientes Microsoft e rotinas tecnológicas. | Sua equipe depende de tarefas repetitivas ou de sistemas desconectados? Podemos avaliar o ambiente Microsoft e as rotinas envolvidas. | Relaciona oferta a uma necessidade; execução sujeita à avaliação e permissões |
| Contato | Toda boa solução começa com uma boa pergunta. + volta para Serviços | Vamos conversar sobre sua necessidade. + indisponibilidade dos canais nesta versão | Remove ciclo e não promete um botão funcional inexistente |

A barra de princípios foi removida por repetir o Hero/Sobre. O posicionamento fornecido permanece na descrição; conteúdo é separado por função: resumo, evidência, tecnologias e contratação. Nomes de empresas, métricas, títulos e certificados não foram acrescentados.

## Implementação e revisão técnica

- [App](../src/App.tsx): hierarquia, navegação direta, estados editoriais e contato condicional.
- [Conteúdo](../src/content/portfolio.ts): especialidades e serviços revisados; publicIdentity e contactChannels ficam sem dados até confirmação. Destinos admitem HTTPS, mailto ou arquivo local; isso é um contrato de conteúdo interno, não validação de input externo. Antes de preencher, conferir endereço, arquivo e autorização.
- [CaseStudy](../src/components/CaseStudy.tsx): rótulos mais simples, mesma evidência autêntica.
- [CSS](../src/styles/site.css): amplitude 20×10, suavização de 100ms, contraste de conexões .7, painel de descoberta e instrução apenas no modo apropriado. Reveal de 6px na imagem; o card/link não se desloca. Sublinhado de navegação por transform. Sem animação constante.
- [Controller](https://github.com/pedro1hen1/Portifolio/blob/13f85394f7cc3a5a8c91d3a7d6c8eaef5751ab15/src/components/attachDataFlowMotion.ts): preservado, sem setState ou listeners globais; tokens fazem o ajuste visual. Cleanup e preferências dinâmicas continuam testados.
- [Benchmark](../scripts/measure-dataflow.mjs): reutilizado com diretório explícito permitido para preservar as evidências da Sprint 04.

A composição continua independente do retrato. Desktop mostra a interação e o convite; touch/mobile não exibem decoração vazia nem instrução impossível. Reduced motion mantém constelação estática em telas elegíveis, sem reveal ou sublinhado animado. Cursor nativo preservado.

Revisão dos cinco eixos: sem novo fluxo de dados externo, sem segredos/configuração de hosting, conteúdo público separado de dados pendentes, sem dependência nova, sem loop contínuo. Foto e arquivos originais não modificados. Os testes usam identidade/canal fictícios somente em fixture SSR isolada, sem navegação externa e sem inclusão desses dados no build.

## Pendências e prontidão

A solicitação de confirmação foi enviada durante a execução. Até esta revisão, não houve resposta autorizando nome/assinatura, canais ou experiências adicionais. A estrutura está pronta, mas a missão não pode ser declarada editorialmente completa: ainda faltam identidade pessoal aprovada, contato direto e histórico profissional real.

Não promover à Main. A entrega é candidata à revisão na develop, não uma aprovação estética/editorial nem autorização de divulgação. Não houve deploy ou alteração de Cloudflare; noindex permanece e não funciona como controle de acesso.

## Validação e acessibilidade

`npm.cmd ci` concluído; lint, build TypeScript/Vite e 14 testes Playwright aprovados. Preservados os testes de navegação, cinco larguras (320/375/768/1024/1440), fotografia original/variantes/fallback/2×, assets locais, CSP, noindex, console, touch, preferências dinâmicas e cleanup.

Novos critérios: título concreto, navegação direta à experiência, distinção entre especialidade declarada e tecnologia demonstrada, ausência de canal inventado/link circular, estados editoriais isolados, amplitude mínima perceptível testável, reveal por hover/foco e ausência de reveal em reduced motion. A percepção estética permanece sujeita ao proprietário; uma asserção de deslocamento não prova percepção humana.

A inspeção ampliada detectou e corrigiu dois pontos: o título da timeline passou de h4 para h3 após a criação da seção Experiência (h2); a marca tinha aria-label que omitia o subtítulo visível, removido para usar seu conteúdo como nome acessível. Reproduções falharam antes da correção. O teste axe agora usa todas as regras padrão e aguarda fontes, além de uma asserção explícita de hierarquia e nome acessível. Os checks anteriores filtravam regras e não cobriam esses casos integralmente.

O vídeo, capturas e manifesto em [screenshots](../screenshots/README.md) registram o commit da interface, ambiente e resoluções. Screenshot não demonstra sozinho uma animação nem equivale a aprovação estética.

## Dependências e segurança

Auditoria: 12 alertas moderados na cadeia de desenvolvimento, ligados a minimatch e ferramentas de lint; zero alertas nas dependências de produção. Ver [registro](./performance-sprint05/dependency-audit.json). O npm sugere mudanças de versões principais/retrocessos em parte da cadeia e não oferece correção para todos os pacotes. Não foram usados force, overrides ou atualizações incompatíveis para ocultar alertas. Pacotes e lockfile permanecem iguais.

Sem segredos, dados corporativos, chamadas externas ou alterações de cabeçalhos/hosting. Canais futuros exigem verificação de autorização/destino antes de serem incluídos. Noindex é preservado e não restringe acesso público.

## Desempenho e limites

Mesma metodologia e script da Sprint 04, com nova base medida nesta sessão: 3 carregamentos por viewport, CPU 4×, cache desativado, latência 150ms e 200.000 bytes/s; 3 interações sintéticas de 5s em CPU/rede nativas. Há overhead do benchmark nos dois lados. Arquivos [before](./performance-sprint05/before.json) e [after](./performance-sprint05/after.json) registram ambiente, SHA base no momento, hashes de assets e dados brutos; traces CDP comprimidos ficam ao lado.

| Metrica | Sprint 04 | Sprint 05 |
| --- | ---: | ---: |
| JS gzip (bytes) | 72777 | 72870 |
| CSS gzip (bytes) | 3168 | 3170 |
| LCP desktop mediano (ms) | 1732 | 1676 |
| CLS desktop maximo | 0 | 0 |
| LCP mobile mediano (ms) | 1940 | 1588 |
| CLS mobile maximo | 0 | 0 |
| CPU navegador (% de um nucleo) | 19.16 | 16.96 |
| Script em 5s (ms) | 54.12 | 50.49 |
| Cadencia rAF (Hz) | 60.22 | 60.34 |
| Long tasks (maximo) | 0 | 0 |

As variações de LCP e CPU não demonstram ganho causal. O movimento maior usa o mesmo controlador, sem bibliotecas nem mais nós, e interrompe o agendamento ao assentar. rAF não equivale a frames apresentados; CPU representa a soma dos processos correspondentes do navegador isolado como percentual de um núcleo, não a utilização total do dispositivo. Long tasks e slots estimados não garantem fluidez universal.

Trace adicional no Chrome DevTools: LCP 257ms e CLS 0,00, sem throttling; não comparar essa amostra à série controlada. Recursos locais responderam 200 e console sem erros/avisos. Os insights de render blocking/imagens apontaram economia estimada de LCP de 0ms nessa amostra; não se introduziu otimização especulativa da foto nesta missão.

Auditoria adicional de todas as regras padrão do axe em 320, 375, 768, 1024 e 1440px: zero violações. Registro em [axe-viewports](./performance-sprint05/axe-viewports.json).

Não houve teste com participantes reais, medição de conversão, Safari/Firefox ou hardware móvel físico. A entrega técnica não substitui a confirmação de conteúdo e a revisão pelo proprietário.

## Entrega visual e Git

Capturas desktop 1440×1000/mobile touch 375×900 e vídeo com entrada, deslocamento, repouso, hover e foco por Tab foram registrados sobre o código `13f85394f7cc3a5a8c91d3a7d6c8eaef5751ab15`. O [manifesto](../screenshots/metadata.json) contém dimensões, horário, ambiente e offsets reais. A gravação preserva o cursor nativo, que pode não aparecer no WebM do navegador. A Sprint 04 foi arquivada para comparação sem perder as evidências anteriores.

As capturas foram inspecionadas; foto sem distorção, texto legível, projetos e foco sem sobreposição. O commit posterior registra estas evidências sem alterar a interface. A SHA final da develop e a conferência remota são informadas no relatório de entrega da sessão. Main remota deve permanecer em `e5eb36dbb0e159c9bd46efdc1b83bc8390edcc24`.

## Condição observada na aba integrada do proprietário

Ao final da entrega, a aba compartilhada do navegador integrado em 127.0.0.1:5173 foi inspecionada em modo somente leitura: viewport **536×696**, hover=true, pointer fine=true, **prefers-reduced-motion: reduce=true** e display da constelação=none.

Isso explica concretamente a ausência do efeito nessa aba no momento da conferência, independentemente da amplitude. Não se presume que as mesmas condições tenham existido durante toda a Sprint 04. A preferência não foi alterada nem ignorada. O vídeo foi capturado em contexto de teste desktop elegível; o proprietário pode avaliar conteúdo/mobile na aba atual e observar a animação na gravação. Um desktop maior sem movimento reduzido permite interação ao vivo; a decisão sobre a preferência de acessibilidade é do usuário.
