# Sprint 04 — DataFlow Interaction

## Resultado

Protótipo funcional implementado e validado exclusivamente na develop. A assinatura Data Constellation acompanha o cursor com suavização e amplitude curta; os estudos de caso ganham destaque por hover/foco e ação real para a captura existente.

Sem nova dependência, alteração de Main, deployment ou configuração Cloudflare. A aprovação visual do proprietário e a autorização de promoção continuam sendo etapas futuras.

## Diagnóstico inicial

Após fetch, develop e origin/develop estavam limpas em `e5eb36dbb0e159c9bd46efdc1b83bc8390edcc24`. A Main remota já estava nessa mesma SHA, compatível com a promoção da Sprint 03 informada pelo usuário. A Main local permaneceu em `790aa86` e não foi atualizada nesta missão.
A publicação efetiva na Cloudflare foi informada pelo usuário; não foi consultado ou modificado o serviço de hosting.

A interface existente tinha Hero editorial, fotografia oficial 4:5, navegação visível, competências, timeline e um estudo de caso real. O ponto escolhido para o SVG foi abaixo das especialidades do Hero, dentro da coluna textual, sem sobreposição ao título, CTAs ou retrato.

## Soluções consideradas

| Opção | Avaliação |
| --- | --- |
| SVG, CSS, refs e rAF | Atende ao deslocamento curto de uma composição pequena, sem estado React por movimento |
| Motion: useMotionValue e useSpring | Suporta valores fora do ciclo de render e springs, mas adicionaria uma dependência para uma necessidade já atendida |
| GSAP: quickTo/quickSetter | Adequado para atualizar valores/tweens reutilizáveis, porém sem necessidade de timelines ou orquestração neste protótipo |
| Tilt, cursor customizado, partículas contínuas e 3D | Excesso de movimento/custo para a direção editorial e para a fotografia |

Não foram instaladas bibliotecas para compará-las artificialmente nem inventados números de bundle delas. A decisão usa a complexidade exigida e as medições reais da solução nativa.

Fontes consultadas: [Motion values](https://motion.dev/docs/react-motion-value), [useSpring](https://motion.dev/docs/react-use-spring), [GSAP quickTo](https://gsap.com/docs/v3/GSAP/gsap.quickTo()/).

## Arquitetura e composição

- [DataFlowField](https://github.com/pedro1hen1/Portifolio/blob/8f6d550d4aa658dee374db6ea92c86ec50e37764/src/components/DataFlowField.tsx): SVG decorativo com quatro domínios e dois nós secundários, linhas finas e opacidade contida. Não é exposto à árvore de acessibilidade nem ao foco.
- [attachDataFlowMotion](https://github.com/pedro1hen1/Portifolio/blob/8f6d550d4aa658dee374db6ea92c86ec50e37764/src/components/attachDataFlowMotion.ts): controller nativo usado pelo useEffect; refs/variáveis locais, rAF agrupado, interpolação exponencial e limites de 8px horizontal/5px vertical.
- [InteractiveProjectCard](../src/components/InteractiveProjectCard.tsx): article reutilizável com foco/hover, sem tornar todo o card um falso botão.
- [CaseStudy](../src/components/CaseStudy.tsx): mantém conteúdo e semântica e acrescenta o link visível "Ver captura da interface" para a imagem autêntica já disponível. Não há ações de Código ou Explorar sem destino.
- [Tokens CSS](../src/styles/site.css): duração de 180ms, easing, tempo de acompanhamento de 110ms e amplitudes. Cursor nativo preservado.

Os nós se deslocam como uma composição: as conexões permanecem alinhadas e não há animação contínua. Não há setState no movimento nem re-render do App por evento.

O retângulo do Hero é lido na entrada ou após invalidação por ResizeObserver; o loop não lê geometria. Coordenadas de documento evitam depender de listeners globais de scroll. Há três listeners passivos apenas no Hero, um listener da media query e um observer enquanto habilitado.
O cleanup remove listeners, desconecta observer, cancela o frame e remove o transform. A transformação também é removida no repouso, sem will-change permanente ou filtros pesados.

## Dispositivos e acessibilidade

Ativação: largura a partir de 768px, hover, ponteiro fino e prefers-reduced-motion: no-preference.
Em touch/coarse/sem hover ou telas menores, a decoração fica oculta sem reservar uma área vazia. Com movimento reduzido, a composição permanece estática em telas apropriadas e não acompanha o cursor. Mudanças de preferência/dispositivo durante a sessão interrompem e limpam o movimento.

Cards mantêm ação visível, foco de teclado, alvos estáveis e navegação real. A mudança de cor não transmite informação exclusiva. Não há cursor artificial, camada sobre a foto ou interações dependentes apenas de hover.

## Medição e otimização

O protótipo inicial que atualizava o atributo transform de um grupo SVG manteve boa cadência, mas seu trace revelou 306 eventos de Layout em cerca de cinco segundos. Foi substituído por CSS transform no SVG externo. A versão final registrou um evento de Layout nesse intervalo, associado à atualização inicial, em vez de layout a cada movimento.
Os [dados do protótipo](./performance-sprint04/svg-prototype.json) e traces preservam a evidência dessa decisão. Não se afirma aceleração por GPU: a análise registra comportamento do navegador e não certifica o backend físico de composição.

Medição reproduzível por [measure-dataflow.mjs](../scripts/measure-dataflow.mjs): três carregamentos por viewport, 150ms de latência, 200.000 bytes/s, CPU 4× e cache desativado; três interações sustentadas de cinco segundos em condições nativas. O envio de PointerEvents é sintético e o custo do benchmark está incluído em ambos os lados.

| Metrica | Antes | Depois |
| --- | ---: | ---: |
| JS gzip (bytes) | 71566 | 72777 |
| CSS gzip (bytes) | 2861 | 3168 |
| LCP desktop mediano (ms) | 1856 | 1736 |
| LCP mobile mediano (ms) | 1760 | 1676 |
| CLS desktop maximo | 0.000004 | 0 |
| CLS mobile maximo | 0 | 0 |
| Script no carregamento desktop, mediana (ms) | 203.44 | 167.53 |
| Script no carregamento mobile, mediana (ms) | 214.54 | 158.50 |
| Script em 5s de movimento, mediana (ms) | 39.81 | 50.48 |
| Cadencia rAF mediana (Hz) | 60.22 | 60.29 |
| CPU navegador, mediana (% de um nucleo) | 5.31 | 17.17 |
| Long tasks por amostra (maximo) | 0 | 0 |
| Slots 60Hz perdidos estimados (maximo) | 0 | 0 |

A CPU aumenta durante a interação, como custo real de redesenhar/compor a assinatura. Os testes confirmam que o agendamento de frames para quando o alvo é alcançado e após cleanup; o efeito não fica trabalhando continuamente em repouso.
Valores de CPU somam processos correspondentes do navegador isolado e representam percentual de um núcleo, não o uso total da máquina. A cadência rAF não é uma medida de frames apresentados ao monitor; os slots perdidos de 60Hz são estimativas. Não há garantia universal de 60 FPS.

LCP e tempos de script apresentam variabilidade e não demonstram ganho causal. Não houve regressão relevante observada de carregamento nas amostras nem deslocamento de layout atribuível ao efeito. Nenhuma medição de usuários reais foi realizada.

O Chrome DevTools também registrou, em viewport 1889×2045, sem throttling, LCP de 268ms antes e 250ms depois, CLS 0,00. São amostras adicionais de trace, não a série controlada da tabela.

[Before](./performance-sprint04/before.json), [after](./performance-sprint04/after.json) e os traces comprimidos contêm os dados brutos. O HEAD registrado é a base Git no momento da medição; a implementação ainda estava no working tree. Os nomes/hashes dos assets identificam os builds. O commit final da interface está no manifesto de screenshots.

## Testes e revisão

- `npm.cmd run lint`: aprovado.
- `npm.cmd run build`: TypeScript e Vite aprovados.
- `npm.cmd test`: **11 testes aprovados**, preservando os seis anteriores e acrescentando cinco cenários de DataFlow.
- Desktop 1440/1024, tablet 768 e mobile 375/320 sem overflow; navegação e fotografia preservadas.
- Cursor, amplitude, retorno ao repouso e ausência de transform ao sair validados.
- Hover e foco destacam o projeto, a posição de layout do link permanece estável e Enter abre o destino real.
- Reduced motion é alterado durante a sessão; o ponteiro coarse também é emulado dinamicamente. Touch preserva conteúdo e navegação.
- Fixture do controller: cem eventos agrupados em no máximo um frame pendente, poucas leituras de geometria, ausência de frames após assentamento e cleanup; três listeners no Hero passam a zero após remoção do elemento e execução da função retornada pelo efeito. Alternar preferências depois do cleanup não os recria.
- Regressão controlada: inverter a condição de capacidade fez o teste falhar com listeners indevidos em reduced motion. Código restaurado e validação final concluída.
- axe WCAG A/AA sem violações nos testes; revisão adicional em touch sem violações.
- Ausência de erros de console e funcionamento sob a CSP existente. A foto original permanece com checksum, variantes e fallback verificados.
- Capturas reais foram revisadas visualmente, além dos testes; ver [evidências](../screenshots/README.md).

Duas falhas de preparação de teste foram corrigidas: coordenadas fora de um viewport de 720px de altura e medição de posição antes da fonte terminar de carregar. Não foram mascaradas com retries ou remoção de asserts. Um seletor também foi ajustado quando o alvo transformado passou do grupo interno para o SVG externo.

## Git, segurança e publicação

Trabalho e commits apenas em develop. Nenhuma mudança em package.json, lockfile, fotografia, cabeçalhos de segurança, conteúdo profissional ou configuração Cloudflare. Não houve force push, troca de branch padrão, merge na Main ou deploy.
A situação dos alertas de desenvolvimento registrada na Sprint 03 não foi tratada como parte desta interação; não foram adicionadas dependências nem executadas correções forçadas.

A SHA remota final de develop é informada na entrega. A Main remota deve permanecer em `e5eb36dbb0e159c9bd46efdc1b83bc8390edcc24`; as referências são conferidas antes/depois do envio.

## Riscos, limites e recomendação

A qualidade visual do movimento deve ser aprovada pelo proprietário. Validar em hardware modesto e navegadores além de Chromium antes da promoção. O trace de laboratório não garante a mesma composição, GPU, consumo energético ou cadência em outro dispositivo.
A ação do card abre um screenshot real, não uma aplicação concluída nem código público. Pendências editoriais prévias continuam fora do escopo e não foram consideradas aprovadas.

Recomendação técnica: protótipo apto à revisão na develop; promover somente após revisão e autorização explícita. Não alterar Main ou publicar nesta missão.
