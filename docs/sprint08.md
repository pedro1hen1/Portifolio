# Sprint 08 — DBA-first

## Diagnóstico anterior às mudanças

Árvore limpa em develop `19b1641d838eda263606114860d829b6b77ebf45`. Após fetch, origin/develop **e origin/Main** apontam essa mesma SHA: Main avançou desde a sessão anterior, fora desta missão. Essa é a referência de produção a preservar. Não houve checkout ou alteração de Main.

| Critério observado | Sprint 07 | Proposta Sprint 08 |
|---|---|---|
| Primeira identificação | Banco de Dados/Infraestrutura genéricos | SQL Server e Infraestrutura Microsoft no H1; foco DBA explícito |
| Atuação | Quatro áreas com peso semelhante | Administração SQL Server primeiro; infraestrutura e operações; desenvolvimento complementar |
| Experiência | Um projeto autoral ocupa a timeline principal | Profissional aprovada separada; projeto autoral em expansão identificada |
| Evidências | React abre o carrossel; somente aplicações | Categoria técnica prioritária, sem fingir laboratório pronto; aplicações complementares com Obsidian primeiro e portfólio por último |
| Formação | Categorias já separadas e pendências protegidas | Preservar estrutura e estados |
| Conversão | Nome/canais/currículo não aprovados | Preservar ausência de destinos fictícios e ampliar configuração tipada |

As seis lacunas sugeridas pelo proprietário foram confirmadas no código. Não há laboratório SQL executado, biblioteca técnica ou histórico corporativo autorizado. A aplicação atual possui temas, idiomas, foto, Embla e acessibilidade; não será recriada.

## Decisão anterior à implementação

Manter sete destinos: Sobre, Atuação, Experiência, Projetos, Formação, Serviços, Contato. Consolidar projetos técnicos e autorais na mesma seção, com categorias e prioridade explícitas. Ordem do corpo: Sobre → Atuação → Experiência → Projetos → Formação → Serviços → Contato. As áreas do Hero continuam conectadas sem representar sequência temporal.

Hero usa linguagem de foco e especialização, sem atribuir senioridade ou tarefas corporativas comprovadas. Dois CTAs reais: atuação e projetos técnicos. Modelos tipados de experiência e estudo técnico, quatro propostas draft ocultas, planejamento detalhado do Backup & Recovery Lab e biblioteca futura somente documental. Nenhuma operação SQL, conta paga, domínio ou deploy.

## Pesquisa e decisões editoriais

[Benchmark comparativo](research/dba-portfolio-benchmark.md): quatro referências profissionais e dois tópicos de comunidade inspecionados. O primeiro repositório apresenta índice mais amplo do que a árvore visível comprova. O segundo inclui transcrições e rollback, que são evidências documentais do autor, sem reprodução nossa. Sites e comunidade orientam clareza/categorias, sem herdar senioridade ou resultados. Fontes Microsoft sustentam o planejamento de samples, edição Developer e validação de restore.

H1 PT-BR: Banco de Dados SQL Server e Infraestrutura Microsoft. H1 EN: SQL Server Databases & Microsoft Infrastructure. Descrições expressam foco, não experiência avançada já comprovada. Ordem das áreas: Administração SQL Server → Infraestrutura Microsoft → Automação de Operações → Desenvolvimento de Soluções. A primeira tem destaque de superfície/borda; não há porcentagens ou sequência operacional obrigatória. A foto, temas, Manrope e interação do cursor foram preservados.

Navegação consolidada em sete destinos. Os IDs antigos de seções continuam utilizáveis; #atuacao identifica o bloco do Hero. Serviços passam a descrever avaliação e escopo de sustentação/diagnóstico SQL Server, infraestrutura Microsoft e soluções complementares, sem SLA ou promessa de resultado.

## Experiências, contatos e projetos

Experience tipa organização, cargo, período, categoria, área, atividade, responsabilidades, tecnologias, desafios e contribuições. Visibilidade e aprovação filtram o HTML. A lista profissional está vazia, sem cargo inventado; o único registro existente permanece autoral, em expansão separada. Não se declarou que o proprietário não tem experiência: somente que a trajetória aprovada ainda não foi fornecida.

TechnicalCaseStudy cobre contexto/problema, ambiente, objetivo, ferramentas, diagnóstico, procedimento, evidências, resultados com unidade/fonte, limitações, aprendizados, segurança, documentação, status, fonte e validação. Quatro propostas permanecem planned/draft/approved=false e não aparecem como entregas. Mensagem vazia é explícita. O guard central não aceita README como evidência de execução e não libera números sem validação e fonte correspondente. Estados publicados e validados não são sinônimos.

Categoria Banco de Dados e Infraestrutura aparece antes das Aplicações e Projetos Autorais. O carrossel existente foi reutilizado na ordem Obsidian → Jarvis → Portfólio. A estrutura Embla/gestos permanece; somente dados/semântica dos títulos foram adaptados à nova hierarquia h2/h3/h4/h5. O próprio React não ocupa mais o primeiro destaque.

Rechecagem autenticada dos projetos: repositórios continuam privados; Jarvis main é documental, develop contém protótipo local sem IA conectada/instalador público; Obsidian main descreve a aplicação em desenvolvimento. Página pública Obsidian inspecionada no navegador, sem teste integral do motor ou funcionalidades. Screenshots, links e descrições existentes preservados. Endereço gratuito do portfólio respondeu HTTP 200 em HEAD. Nenhum código privado foi exposto.

Contato configura tipo, rótulo, URL, idioma opcional e aprovação fora dos componentes. Permite currículos PT/EN específicos, mas não há arquivos/destinos reais fornecidos. Nome e assinatura seguem nulos. [Controle editorial DBA](editorial-dba.md) lista aprovações necessárias; formação conserva [pendências anteriores](formacao-editorial.md).

## Sprint 09 e biblioteca

[Plano detalhado Backup & Recovery Lab](labs/backup-recovery-sprint09.md): especificação, arquitetura planejada, pré-requisitos, isolamento, FULL/DIFF/LOG/STOPAT, validações de dados/integridade, falhas esperadas, permissões, evidências e backlog com dependências. SQL Server Developer é opção de teste local; não há cloud ou licença paga como requisito. Instalação e escolha do ambiente dependem de autorização na próxima sprint.

Inventário 08 limitou-se a serviços e executáveis locais: MSSQL$SQLEXPRESS em execução, SQLAgent$SQLEXPRESS parado, SQLCMD no PATH. Não houve conexão ou consulta SQL, nem confirmação da edição/purpose da instância. Ela não foi presumida descartável ou autorizada. Nenhum serviço foi iniciado/parado. SQL Server Agent é opcional no laboratório futuro; VERIFYONLY não equivale ao restore integral testado.

A biblioteca Notas de Administração SQL Server foi proposta documentalmente, com artigos associados a casos reais e classificação estudo/laboratório/implementação/orientação. Nenhum texto técnico genérico em massa foi publicado.

## SEO, privacidade e custos

Títulos e descrições atualizados no HTML inicial e i18next PT/EN; fallback sem JavaScript cita SQL Server/Microsoft. Endereço gratuito Cloudflare Pages preservado. Canonical, og:url e imagem social seguem condicionados à aprovação editorial/artefatos autorizados. O plano não trata idiomas SPA como páginas indexáveis distintas. noindex,nofollow e CSP preservados; noindex não é controle de acesso.

Nenhum domínio comprado, cobrança, serviço de analytics, biblioteca ou hospedagem contratada. package.json e lockfile não mudaram. npm ci conserva os 12 alertas moderados de desenvolvimento já registrados; sem force/overrides.

## Qualidade e limites

npm ci, lint, TypeScript/build e **35 testes Playwright aprovados** na versão final corrigida. A suíte anterior foi ajustada às novas categorias, ordem do carrossel e headings; os testes não foram removidos para ocultar regressões. Quatro novos testes cobrem posição DBA, plano versus evidência/validação, ausência de dados não autorizados/cenários vazios e equilíbrio do Hero/símbolos legíveis. Casos sintéticos de validação só existem nos testes, sem métricas fictícias no site.

axe sem violações nos ensaios da página/projetos e formação; PT/EN, Dark/Light/System, persistência, 320/375/768/1024/1440/1920px, teclado, foco, touch emulado, swipe/setas/link, reduced motion, console, fotografia/checksums, assets/CSP e links vazios foram exercitados. Não houve teste com recrutadores reais, leitor de tela real, aparelho físico ou execução SQL.

## Investigação de carregamento e controle de variáveis

O baseline foi reavaliado antes da mudança. O primeiro ensaio 08 sem preload apresentou regressão grande, preservada em after-without-font-preload.json, e mudou o candidato LCP de IMG para H1. Não foi descartado como ruído sem investigação.

Para controlar o ambiente, foi criado um build temporário isolado a partir de git archive da SHA exata da Sprint 07, sem checkout de Main, branch nova ou alteração dos arquivos atuais. Seus assets coincidiram com os hashes antigos. Ele foi servido em localhost:5174; candidato em 5173. compare-dba-load.mjs alterna três pares por viewport, contextos novos, cache desativado, mesma rede/CPU 4× e sem testes concorrentes. A preparação do arquivo temporário foi concluída antes das medições pareadas.

O controle antigo também variou fortemente: na primeira comparação, desktop 4612ms contra candidato 5992ms; mobile 3652ms contra 3628ms. Isso mostra variação de ambiente, mas não inocenta automaticamente a página nova. O novo título maior tornou a Manrope parte direta do caminho LCP.

Um preload da Manrope foi testado, sem downloads duplicados. A inspeção visual posterior encontrou a causa concreta da composição inadequada: uma regra .hero h1 antiga, mais abaixo no CSS, sobrescrevia o tamanho proposto e mantinha o novo título em até quatro linhas grandes no desktop. A regra duplicada foi eliminada, o tamanho foi corrigido no ponto já existente e o preload experimental foi retirado. Também foi corrigida a seta que aparecia como entidade HTML literal no CTA. A nova verificação reproduziu a altura excessiva antes da correção. **A entrega não inclui preloads experimentais.**

| Ensaio intermediário com preload | Controle 07 | Candidato 08 |
|---|---:|---:|
| LCP desktop | 3092ms | 2904ms |
| LCP mobile | 2552ms | 2604ms |
| CLS | 0 | 0 |
| Script desktop | 638,283ms | 567,564ms |
| Script mobile | 417,811ms | 428,554ms |

Esse ensaio intermediário não é a base de aprovação da interface final, que recebeu a correção de CSS. Não se afirma ganho causal de 6% nem redução de 5992 para 2904ms: o controle também mudou, há apenas três amostras e condições ambientais variáveis. CPU4× é emulação, não um aparelho específico. O título/candidato LCP diferente limita ainda mais comparações diretas com históricos de uma imagem.

Registros: [baseline inicial](performance-sprint08/before.json), [primeiro candidato](performance-sprint08/after-without-font-preload.json), [pares antes da fonte](performance-sprint08/paired-without-font-preload.json), [experimento com fonte](performance-sprint08/after-font-experiment.json), [pares com fonte](performance-sprint08/paired-font-experiment.json). Os arquivos after.json e paired-load.json são da versão final corrigida, sem preload. Traces são preservados no mesmo diretório. Não foram removidos Embla, fotografia, traduções, seções úteis ou movimento acessível para melhorar pontuação.

### Comparação pareada da versão final, após correção do Hero

| Métrica | Controle 07 | Candidato 08 final |
|---|---:|---:|
| LCP desktop | 2176ms | 2320ms (+144ms; +6,6%) |
| LCP mobile | 2108ms | 2304ms (+196ms; +9,3%) |
| CLS máximo | 0 | 0 |
| Script desktop | 296,001ms | 375,778ms |
| Script mobile | 288,033ms | 345,353ms |

Há custo adicional observado, não ganho de performance. A regressão grave inicial não se reproduziu nessa comparação: diferenças finais abaixo de 200ms, sem CLS. Isso não estabelece um orçamento universal nem prova ausência de regressão em aparelhos reais. A amostra é pequena e deve ser acompanhada antes da promoção; a investigação descartou os preloads e corrigiu a composição, preservando as funcionalidades. [Dados pareados finais](performance-sprint08/paired-load.json).

### Benchmark convencional final

Mesmas condições do histórico: Chromium/Windows, Node 24.20.0, três contextos novos por viewport, cache desativado, rede 150ms/200000 bytes/s e CPU 4×. Medição separada dos testes, builds, preparação do controle e capturas.

| Medida | Baseline 07 reavaliado | Sprint 08 final |
|---|---:|---:|
| LCP desktop | 2380ms | 2376ms |
| LCP mobile | 2636ms | 2528ms |
| CLS máximo | 0 | 0 |
| JS inicial gzip | 96207 bytes | 97775 bytes (+1568; +1,63%) |
| Embla adiado gzip | 7210 bytes | 7210 bytes |
| CSS gzip | 4347 bytes | 4490 bytes (+143) |
| Script de carga desktop/mobile | 367,616 / 472,981ms | 387,531 / 442,549ms |
| Script na interação de 5s | 48,798ms | 70,592ms |
| CPU do navegador, % de um núcleo | 16,73% | 22,40% |
| Long tasks durante interação | 0 | 0 |

O ensaio convencional isolado não mostra a mesma piora que os pares, portanto não foi escolhido um deles como prova de ganho. A comparação pareada tem melhor controle temporal e registra custo adicional; os dois resultados e a variação de ambiente permanecem visíveis. O custo de CPU/interação aumentou nesta amostra e deve ser observado em aparelho real. Cadência rAF próxima de 60Hz não equivale a FPS apresentado nem comprovação de GPU. [Medição final e waterfall](performance-sprint08/after.json).

Não há nova biblioteca, requisição externa ou screenshot de projeto na abertura. React, i18next e Manrope continuam locais; Embla é adiado por proximidade. Descoberta do retrato/fonte e custo do bundle continuam oportunidades futuras, sem promessa de resolução definitiva da regressão histórica.

## Arquivos, evidências e recomendação

Criados: TechnicalProjects, modelos Experience/TechnicalCaseStudy, testes DBA, script de comparação pareada e captura, pesquisa, controle editorial e plano Sprint 09. Atualizados: App, Header, AreasOfExpertise, ExperienceTimeline, CaseStudy (semântica), Education (numeração), dados/contatos, CSS, catálogos PT/EN, HTML/SEO, benchmark e testes existentes. package.json, lockfile, fotografia, configuração Cloudflare e núcleo do carrossel permaneceram intactos.

[Galeria](../screenshots/sprint08/README.md): Hero Dark/Light, atuação, experiência, categorias de projetos, formação, mobile, inglês, homepage e navegação. Comparação com imagens reais arquivadas de Sprint 07; vídeo de navegação real. Metadados identificam código de origem, ambiente e resoluções; não se apresentam capturas de SQL inexistente.

Recomendação: pronta para revisão visual/editorial na develop; não promover à produção nesta missão. Confirmar identidade, contato/currículos, experiências e formação; medir comportamento em aparelho real. A Sprint 09 depende da aprovação do ambiente de laboratório e executará a primeira evidência DBA real, não uma promessa de trabalho já concluído.

## Origem das evidências e estado Git

Implementação e código das capturas: `0122050da5d3b9758ece057edbda9407db7993d0`. Foram gerados 30 PNGs e um vídeo real, com PT/EN, Dark/Light e desktop/mobile. A revisão visual confirmou o Hero corrigido, a prioridade SQL Server, a mensagem técnica sem laboratório fictício e a separação das aplicações. O commit seguinte acrescenta apenas evidências e documentação.

Main remota de referência: `19b1641d838eda263606114860d829b6b77ebf45`. A branch Main local permaneceu em `12bdbc1e6587afc88f1824330942510074349635`, sem sincronização ou checkout, conforme a restrição de não modificá-la. A produção segue a referência remota, não essa cópia local antiga. A SHA remota final da develop será conferida e informada na entrega após push sem force.
