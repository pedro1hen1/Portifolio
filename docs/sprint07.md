# Sprint 07 — Formação e credibilidade

## Diagnóstico e proposta anteriores à implementação

Origem: develop e origin/develop em `9788df5928e17caa820db45bd7d55826b43f695e`, árvore limpa. Main e origin/Main em `12bdbc1e6587afc88f1824330942510074349635`. Fetch e referências conferidos no início.

A homepage tem Sobre, Experiência, Competências, Projetos, Serviços e Contato. A formação ainda não aparece. Será inserida após Competências com entrada própria na navegação: uma ação para RH encontrar as qualificações. Layout editorial de duas colunas, sem timeline ou carrossel adicional. Categorias acadêmicas, certificação profissional e treinamentos separados.

Conteúdo: o pedido informa ADS concluída, Ciência de Dados, ITIL 4 Foundation e estudos AZ-104/SQL Server. Instituições acadêmicas, datas, conclusão da pós e do AZ-104 e nome exato do curso Alura ainda exigem confirmação. Campos pendentes não serão inferidos nem exibidos como comprovados. Uma pergunta editorial foi enviada; a implementação dos campos já informados pode avançar independentemente.

Arquitetura: dados tipados em `src/content/education.ts`, textos editoriais PT-BR/EN nos catálogos existentes, componente de seção isolado. Instituições não confirmadas e documentos não serão incluídos em conteúdo público. Sem dependências novas.

Performance: relatório 06.1 revisado. React usa createRoot; não há hidratação SSR. Bootstrap de tema é script local síncrono, Manrope local usa font-display swap, fotografia é eager/high e sua descoberta depende da renderização React. Os catálogos PT/EN integram o bundle inicial. Embla e screenshots já são adiados e serão preservados. O benchmark existente foi ampliado para registrar candidato LCP e waterfall de recursos, mantendo históricos anteriores.

Escopo: modelo editorial, nova seção, catálogos, navegação e numeração; testes e capturas; otimizações apenas quando justificadas pela medição. Não alterar Main, Cloudflare, carrossel ou fotografia original.

## Arquitetura e conteúdo entregues

`EducationEntry` tipa ID estável, categoria, título, instituição opcional, conclusão opcional, data opcional, URL HTTPS opcional, visibilidade e estado editorial. `pendingFields` registra o que precisa de confirmação. Valores ausentes não significam conclusão. A seção filtra entradas draft ou pending; partial expõe apenas os campos já informados, sem preencher os demais. Nenhum dado sensível ou documento completo foi incorporado.

O componente `Education` recebe os dados separadamente de App. A coluna acadêmica destaca ADS e Ciência de Dados. A segunda coluna distingue certificação profissional de cursos/preparação. No mobile as colunas viram uma sequência vertical; não há carrossel, porcentagem, proficiência, badge de fabricante nem novo efeito decorativo.

| Categoria pública | Conteúdo | Estado de conclusão mostrado |
|---|---|---|
| Graduação tecnológica | Análise e Desenvolvimento de Sistemas | Concluída, conforme informação do proprietário |
| Pós-graduação | Ciência de Dados | Não mostrado: pendente de confirmação |
| Certificação profissional | ITIL 4 Foundation; gestão de serviços de TI | Sem datas ou identificador inventado |
| Curso / preparação | Microsoft Azure — AZ-104; administração Azure | Não mostrado: pendente de confirmação; não declara aprovação em exame |
| Curso / preparação | SQL Server — plataforma Alura | Não mostrado: nome exato e conclusão ainda pendentes |

O pedido autoriza preparar esses fatos, mas requer confirmação das instituições acadêmicas antes de exibi-las. Por isso Faculdade Projeção e Gran Faculdade estão somente no [controle editorial](formacao-editorial.md), não nas fichas públicas. ITIL foi informado como certificação pelo proprietário; não houve verificação documental independente. Não foram inventados datas, cargas horárias, links, credenciais Microsoft ou resultados.

## Tradução e navegação

Os dois catálogos possuem as mesmas chaves. Categorias, descrições, rótulos de conclusão e ação opcional de validação estão traduzidos. Nomes oficiais dos cursos e produtos foram preservados; a tradução não transforma graduação tecnológica em bachelor degree nem pós-graduação em master's degree. O título inglês é Education & Professional Development.

Ordem: Sobre → Experiência → Competências → Formação → Projetos → Serviços → Contato. O link Formação/Education leva diretamente a #formacao. Numeração das seções atualizada para 01–07. O cabeçalho reutiliza o grid e wrapping existentes, sem menu novo; testes conferem links, overflow e ausência de sobreposição com idioma/tema em 320, 375, 768, 1024, 1440 e 1920px.

Inspeção heurística para RH: graduação, especialização, certificação e treinamento são encontrados com uma ação de navegação. A categoria é texto explícito, não depende de cor. Não houve teste com recrutadores reais, entrevista ou medição de satisfação/conversão.

## Validação técnica

npm ci, npm run lint, npm run build e npm test aprovados. A suíte final possui **31 testes aprovados**: os 28 anteriores mais três para formação, conteúdo editorial e idiomas/temas/resoluções. Os testes da nova seção falharam antes de ela existir. O experimento de preload teve teste próprio e passou, mas tanto a configuração quanto seu teste foram retirados após medições desfavoráveis; nenhum comportamento removido é anunciado como entrega final.

axe: nenhuma violação nos ensaios automatizados, incluindo nova seção nos dois idiomas e temas, além da suíte da página e projetos. HTML usa section/h2, categorias h3 e títulos h4, com ordem de headings preservada. Links opcionais só existem quando há URL real. Nenhuma URL de validação foi fornecida, portanto nenhum botão fictício aparece.

Regressões verificadas: carrossel Embla, swipe seguido de setas/link, foco, reduced motion, preferências e persistência, fotografia e checksums originais, assets locais/CSP, noindex, console e fallback sem JavaScript. Os componentes e arquivos da fotografia e do carrossel não foram alterados.

## Investigação de performance

O benchmark registra agora o elemento LCP, sua URL e os tempos de cada recurso. O candidato LCP foi o retrato IMG. Na amostra inicial inspecionada, a requisição da foto começou perto de 1,2–1,3s e a fonte depois disso: ambos descobertos quando React criou o Hero. A prioridade high não antecipava a descoberta da imagem no HTML vazio. O bootstrap local é pequeno; não houve requisição antecipada do Embla ou screenshots. Manrope usa swap e arquivo local de aproximadamente 24,5KB. CSS e bundle principal continuam recursos críticos; os catálogos PT/EN estão no bundle.

Experimentos controlados: preload responsivo WebP com atributos idênticos ao Portrait, seguido de um ensaio com preload da Manrope local. A foto passou a ser requisitada em aproximadamente 0,2s, mas isso disputou banda com o bundle e não reduziu o LCP. Foto isolada: 3180/2832ms desktop/mobile; foto+fonte: 3180/3176ms. Os arquivos brutos foram preservados em after-image-only.json e after-image-and-font.json. **Ambos os preloads foram removidos da entrega**; antecipar recursos não equivale a melhorar a pintura. Referência técnica consultada: [preload de imagens responsivas, web.dev](https://web.dev/articles/preload-responsive-images).

Os registros históricos 06/06.1 foram preservados. Uma primeira execução 07 coincidiu parcialmente com a reprodução dos testes; foi mantida como before-concurrent-tests.json e excluída da comparação. O baseline válido foi repetido sem os testes concorrentes. As medições finais usam o mesmo script, três contextos novos por viewport, cache desativado, 150ms RTT, 200000 bytes/s de download e CPU 4×. Não são dados reais de produção nem resultados de usuários.

## Arquivos e dependências

Criados: `src/content/education.ts`, `src/components/Education.tsx`, `e2e/education.spec.ts`, `scripts/capture-education.mjs`, controle editorial, relatório, medições e evidências. Alterados: App, Header, CSS, catálogos PT/EN e benchmark existente. index.html voltou à configuração anterior após os ensaios. Nenhuma biblioteca nova ou atualização de dependência; package.json e lockfile preservados.

## Pendências e recomendação

Confirmar instituições, datas, conclusão da pós/AZ-104 e curso exato Alura antes de completar a ficha. Validações públicas permanecem opcionais e exigem URLs autorizadas. Pendências anteriores de identidade pessoal, histórico corporativo e contato continuam registradas; não foram inferidas por esta sprint.

Revisão visual pertence ao proprietário. Não houve validação física em Android/iOS, Safari ou leitor de tela real; os testes usam Chromium e axe. A entrega é candidata à revisão na develop. Não promover Main nem publicar Cloudflare sem autorização separada.

## Medições finais e interpretação

| Métrica | 06.1 histórica | Baseline 07 válido | Sprint 07 final |
|---|---:|---:|---:|
| LCP desktop, mediana | 2748 ms | 2804 ms | 2544 ms |
| LCP mobile, mediana | 2604 ms | 2704 ms | 2276 ms |
| CLS máximo | 0 | 0 | 0 |
| JavaScript inicial gzip | 95089 bytes | 95089 bytes | 96207 bytes |
| Embla adiado gzip | 7210 bytes | 7210 bytes | 7210 bytes |
| CSS gzip | 4206 bytes | 4206 bytes | 4347 bytes |
| Script de carga desktop/mobile | 518,168 / 475,191 ms | 509,045 / 505,422 ms | 358,535 / 367,004 ms |
| Script de interação, 5s | 53,879 ms | 53,561 ms | 62,837 ms |
| CPU navegador, % de um núcleo | 16,95% | 17,82% | 19,37% |
| Long tasks durante interação | 0 | 0 | 0 |

Sem regressão adicional de LCP/CLS observada no ensaio final. Os valores finais foram menores, mas **não são apresentados como melhoria causal ou garantida**: três amostras, variação de CPU e processos do ambiente limitam a comparação. A nova seção adicionou 1118 bytes gzip ao JS inicial (+1,18%) e 141 bytes ao CSS; nenhum recurso externo, biblioteca ou screenshot antecipado. A CPU de interação variou para cima e merece acompanhamento no aparelho real. Cadência rAF de aproximadamente 60Hz não equivale a comprovar frames apresentados, GPU ou fluidez universal.

Os preloads não sustentaram benefício e foram descartados. O problema de descoberta tardia do retrato/fonte permanece como diagnóstico para futura investigação mais extensa; não foi removida fotografia, internacionalização ou acessibilidade para obter pontuação. Sem alegação de conserto definitivo da regressão histórica.

Dados: [baseline](performance-sprint07/before.json), [final](performance-sprint07/after.json), [imagem isolada](performance-sprint07/after-image-only.json), [imagem + fonte](performance-sprint07/after-image-and-font.json). Traces comprimidos e execução concorrente excluída também foram preservados no diretório. Os hashes de assets identificam o build; o HEAD registrado antes do commit é a origem de trabalho, não uma alegação de árvore limpa durante a medição.

Ambiente: Windows, Node 24.20.0, Vite 8.3.5, React 19.3.1, Playwright 1.64.1/Chromium. Sem atualização de dependências. npm ci informa os 12 alertas moderados já existentes; não foram usadas atualizações forçadas ou overrides para ocultá-los.

## Evidências e revisão

[Galeria Sprint 07](../screenshots/sprint07/README.md): quatro combinações PT-BR/EN e Dark/Light em desktop/mobile, seção, cabeçalho e homepage integrada. Os metadados identificam commit de origem, resolução e ambiente. A comparação da primeira dobra com 06.1 usa captura real arquivada, não uma reconstrução fictícia. A nova seção não existia em 06.1.

Revisão técnica: campos desconhecidos não recebem status padrão; categorias não confundem treinamento e certificação; tradução mantém nomes próprios; sem novas dependências, requisições ou vínculos fictícios; mudanças isoladas do carrossel/fotografia. A aprovação estética/editorial continua separada da aprovação técnica e publicação.

Commit de implementação e origem das capturas: `c4a7ec7fcc9211eaca3952941694a09f6cb024be`. Foram geradas 24 capturas reais (seção, primeira dobra e homepage para oito combinações). Revisão manual das imagens conferiu hierarquia acadêmica/certificação/treinamentos, legibilidade Dark/Light e empilhamento mobile EN/PT. O commit seguinte adiciona evidências e documentação, sem mudança na interface. A SHA final remota será informada na entrega após conferência do push.

Main permanece em `12bdbc1e6587afc88f1824330942510074349635`. Nenhum deploy, force push ou alteração de configuração Cloudflare. Recomendação: revisão do proprietário na develop; confirmar pendências editoriais e avaliar performance em aparelhos reais antes de uma promoção separada.
