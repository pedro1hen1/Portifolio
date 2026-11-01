# Sprint 06 — Portfolio Experience 2.0

## Auditoria e proposta antes da implementação

Base verificada após fetch: develop e Main remotas em `12bdbc1e6587afc88f1824330942510074349635`, árvore limpa. Trabalhar apenas em develop; não alterar Main/Cloudflare. Preservar original do retrato, conteúdo autorizado e noindex.

Hero da Sprint 05: texto em coluna longa, foto centralizada verticalmente e painel DataFlow dentro da coluna esquerda. O painel não integra a composição e só aparece em desktop elegível. Rótulos pequenos explicam pouco a atuação. Header precisa acomodar preferências sem esmagar a navegação.

Referências: screenshots reais da Sprint 05 e design system atual; sem template externo. Proposta: uma composição editorial em duas colunas alinhadas no topo, fotografia com moldura própria por tema, e faixa de atuação transversal abaixo das duas colunas. Informação estática em todos os dispositivos; somente o diagrama decorativo acompanha o mouse. Isso reduz a competição com a foto e dá uma base comum à composição.

Minha atuação: comparar linha de especialidades e mapa central. Escolha de mapa central abstrato com quatro áreas ao redor, sem setas nem ordem obrigatória. Rótulos/descrições em HTML legível, SVG decorativo separado. Touch e movimento reduzido preservam o conteúdo integral.

Internacionalização: i18next 26.6.0 e react-i18next 17.1.10 consultados no npm, compatíveis com React >=16.8, TypeScript 5/6/7. Dois recursos locais, sem detector/backend ou chamadas a serviços de tradução. PT-BR inicial; idioma manual persistido, html lang/metadados atualizados. Sem URLs localizadas/hreflang nesta SPA noindex.

Tema: tokens semânticos em data-theme, preferência sistema/claro/escuro, inicialização externa síncrona antes do CSS para cumprir CSP e evitar flash. Storage indisponível não pode impedir o acesso. Ouvir mudança do sistema somente quando selecionado. Controles com texto e ícones, sem depender de tooltip.

Carrossel: CSS Scroll Snap nativo, três slides, sem autoplay; anterior/próximo/teclado e swipe. Slide ativo acompanhado por IntersectionObserver, inativos inert, foco nunca escondido em slide ao trocar. Indicador discreto e live region apenas no estado final. Sem Swiper: os requisitos não exigem loop, autoplay ou virtualização. Sem JavaScript, aviso compreensível com os três projetos no HTML de fallback.

Escopo: App/header, preferências, conteúdos PT/EN, Portrait/ExperienceTimeline/CaseStudy, novo carrossel e faixa de atuação, estilos, bootstrap de tema, testes e evidências. Não alterar fotografia original, instalar framework CSS, inventar nome, canais, empresas ou contribuições individuais.

## Investigação dos projetos

Consulta autenticada pelo conector GitHub: Obsidian e Jarvis privados. Nenhum link de código-fonte será publicado.

- Obsidian: main/dev e branch de direção visual existentes. README main `2d86383ad06e41ee714eeaf5aae0dc4d5c48f76d`; dev `7723999338ea96fe48f8e460d53e82e3b0d89749`; package main `1a9b20ffdc6e8f09b8e93259f12a00a754310d1f`. React, TypeScript, Vite, chess.js, react-chessboard e Stockfish documentados. Aplicação pública abre como candidata 0.2.0-beta.1 com jogar/analisar/revisar. Não alegar multiplayer ou validação móvel física.
- Jarvis: main README `1f4734488ee35c9b8e3d19e1b8a143ae4a43bf6a` ainda documental; develop README `7a9d7f497d8fd9a405923d6fe33ecbb7baa3588e` já descreve Electron/TypeScript e chat local determinístico. Não há IA conectada, captura funcional nem instalador público confirmado. Mostrar protótipo local com simulação; visual conceitual explicitamente identificado, sem screenshot fictício.

Nome Pedro Henrique/PH., histórico empregatício e canais continuam pendentes. A missão autoriza descrever os projetos investigados, não inferir autoria individual de suas implementações.

## Solução final e componentes

Hero em duas colunas com fotografia de 380px no desktop e 280px no celular, mantendo a proporção original 4:5. Moldura, sombra e transição somente na borda inferior integram a imagem ao fundo; os pixels do arquivo e o rosto não foram alterados. No Light Mode a sombra é suave e a transição usa o fundo claro; no Dark Mode usa grafite. sizes foi ajustado à largura real: em mobile 2×, o navegador seleciona WebP de 640px em vez de carregar 768px sem necessidade.

A faixa Minha atuação / Areas of Expertise atravessa a composição e mantém quatro descrições em HTML em todos os dispositivos. Links de cada área levam à competência correspondente. O SVG central não tem setas, datas ou numeração: não representa etapas obrigatórias. Mouse fino em tela elegível desloca apenas o diagrama; em touch/reduced motion a apresentação continua estática e compreensível. Não é necessário ativar animações do Windows para acessar qualquer informação.

Componentes: Header, Button (link para navegação, button para ação), LanguageSwitcher, ThemeSwitcher, AreasOfExpertise e ProjectCarousel. Reutilizados/adaptados Portrait, ExperienceTimeline, CaseStudy/InteractiveProjectCard e controller DataFlow. O App permanece composição de seções. Sem Bootstrap, Tailwind, migração de stack ou biblioteca de animação/carrossel.

## Internacionalização e conteúdo

Dois catálogos locais completos em [pt-BR](../src/locales/pt-BR.json) e [en-US](../src/locales/en-US.json), incluindo navegação, botões, metadados, estados, alt/legendas, áreas, casos e serviços. Nomes de produtos e tecnologias são preservados. A captura autêntica de um produto pode conter o idioma da aplicação original; isso não é texto de interface misturado pela tradução.

[i18n](../src/i18n.ts): inicialização síncrona dos recursos, PT-BR padrão mesmo que o navegador use inglês, preferência manual em portfolio-language, troca sem reload, atualização de html lang, title, description e Open Graph. Storage bloqueado deixa a troca funcional na sessão. Não há chamadas a serviços de tradução, detector externo ou backend.

Sem URLs localizadas e sem alegação de SEO bilíngue indexável. Estratégia futura: definir domínio/URLs estáveis por idioma, conteúdo pré-renderizado e alternates/hreflang após aprovação editorial e de indexação. noindex permanece no HTML e nos cabeçalhos; não é controle de acesso.

## Temas e tokens

[useTheme](../src/useTheme.ts) mantém Sistema/Claro/Escuro em portfolio-theme. Quando Sistema está escolhido, um listener acompanha prefers-color-scheme; escolhas manuais deixam de acompanhar o sistema. Cleanup remove o listener. Em armazenamento indisponível, o modo funciona durante a sessão.

[preferences.js](../public/preferences.js) é um script externo próprio, síncrono, antes dos estilos/React. Ele resolve data-theme antes da primeira pintura com CSS, sem liberar inline na CSP. Essa estratégia custa uma requisição local pequena e elimina a espera pelo bundle React para resolver o tema. O teste aborta o bundle e ainda observa o tema correto; isso verifica a ordem de inicialização, não garante ausência universal de flash em qualquer falha de rede ou dispositivo.

| Token | Dark | Light |
| --- | --- | --- |
| background | #0B0E14 | #F7F8F6 |
| surface | #19222E | #FFFFFF |
| surface-soft | #10161E | #EDF1EE |
| text | #F3F4F6 | #17212B |
| text-secondary | #9BA6B6 | #526171 |
| accent | #54C6C0 | #106D69 |
| border | #303743 | #C6D0CF |
| focus-ring | accent | accent |

O turquesa sugerido #147D79 apresentou contraste 4,34:1 sobre a superfície clara secundária em texto pequeno, abaixo de AA. Foi escurecido no token compartilhado, em vez de corrigir elementos isoladamente. color-scheme acompanha data-theme; theme-color também é atualizado. Tipografia Manrope local e escala editorial preservadas.

## Carrossel e estados reais

Três casos orientados a dados; um por vez, setas de 48px, indicador 01/03, foco de teclado, ArrowLeft/ArrowRight e swipe. Sem autoplay, captura de cursor ou bloqueio de scroll vertical. Slides têm altura comum pela composição flex/grid, sem altura fixa que corte texto. Inativos mantêm aria-hidden e conteúdo inert, sem links no Tab.

O protótipo com IntersectionObserver mudava o ativo enquanto o gesto ainda acontecia. A versão final confirma a seleção ao fim da rolagem usando scrollend e um fallback passivo/debounced para scroll/touch. O timer não assenta o card enquanto há toque ativo; ao soltar, garante o ponto de alinhamento. Listeners/timer locais são removidos no cleanup. Foco em conteúdo que ficará inativo é levado ao trilho, sem aprisionamento. A [documentação de scrollend](https://developer.mozilla.org/en-US/docs/Web/API/Element/scrollend_event) descreve a distinção entre movimento em andamento e gesto concluído.

A mudança de inert para o conteúdo do card preserva o elemento de snap. Não foi instalado Swiper: Scroll Snap e poucos controles atendem ao escopo sem autoplay, loop ou virtualização. Sem JavaScript há um fallback HTML bilíngue com os três estados e o link real do Obsidian.

Portfólio: Publicado / em evolução, conforme publicação da Sprint 05 informada pelo proprietário e integração Main verificada. URL pública do portfólio não foi fornecida/validada; não há botão para um domínio inventado.
Obsidian: aplicação web em desenvolvimento, candidata pública observada; screenshot real 1440×900 capturado da homepage, HTTP 200. Jarvis: protótipo local/demonstração na develop, main ainda documental, sem IA conectada ou download público. O visual é autoral em HTML/CSS e explicitamente Ilustração conceitual, sem simular uma tela funcional. Não foram anunciados multiplayer, Android, IA ou captura de tela como concluídos. Participação individual adicional não foi inferida.

## Validação e limitações de teste

npm.cmd ci aprovado após parar o preview que bloqueava o binding nativo do Vite no Windows. Não foi necessário elevar permissões, apagar trabalho ou forçar dependências.
Lint e build TypeScript/Vite aprovados. **24 testes Playwright passaram**, preservando as coberturas anteriores e ampliando idiomas, persistência, Sistema/Light/Dark, storage bloqueado, bootstrap antes de React, carrossel, gestos, sem JavaScript e catálogos completos.

Axe padrão sem violações nas quatro combinações idioma/tema e nos três slides. Overflow verificado em 320, 375, 768, 1024, 1440 e 1920px em cada combinação. Mantidos foco, navegação, checksum do original, variantes/fallback da foto, CSP injetada no preview, assets, console e movimento reduzido/capacidade dinâmica. Os seletores antigos de card único foram atualizados para o slide ativo; o teste antes chamado ocultar decoração agora verifica a composição estática visível em touch.

Limitação explícita: o swipe bruto via CDP foi validado até o segundo card/alinhamento; os controles foram validados por toque antes desse gesto. Na sequência bruta CDP → tap, o Chromium de teste recebeu touchend mas não gerou click de compatibilidade. Essa sequência não foi declarada aprovada em hardware físico nem contornada forçando clicks no produto. Validar swipe seguido de toque em Android/iOS antes de aprovar a versão para produção.

Não houve testes com recrutadores reais, Safari/Firefox, tela física de toque ou medição de conversão. Preferências e conteúdo foram avaliados em Chromium em laboratório. Aprovação visual/editorial permanece com o proprietário.

## Dependências e segurança

Adicionadas somente i18next 26.6.0 e react-i18next 17.1.10, mais suas dependências transitivas no lock. Compatibilidade verificada no npm antes da instalação. Nenhum backend, biblioteca de slider ou CSS framework. As duas traduções são empacotadas localmente; seu custo está incluído nas medições.

Auditoria atual: 12 alertas moderados de desenvolvimento, zero de produção. [Registro](./performance-sprint06/dependency-audit.json). Sem force/overrides para esconder alertas. Cabeçalhos e configuração Cloudflare preservados; bootstrap externo compatível com script-src self. Não há código-fonte dos repositórios privados nem dados corporativos copiados para o portfólio.

## Desempenho

Medições antes/depois com o mesmo [benchmark](../scripts/measure-dataflow.mjs): três carregamentos por viewport, cache desativado, 150ms, 200.000 bytes/s e CPU 4×. Interação: três sessões de 5s com ponteiro sintético, CPU/rede nativas. Antes usava o dark fixo da Sprint 05; depois foi explicitado colorScheme dark para manter a comparação. HEAD nos JSONs é a base Git durante o working tree; hashes dos assets identificam cada build.

| Metrica | Sprint 05 | Sprint 06 |
| --- | ---: | ---: |
| JS gzip (bytes) | 72870 | 94408 |
| CSS gzip (bytes) | 3170 | 4195 |
| LCP desktop mediano (ms) | 2100 | 2536 |
| CLS desktop maximo | 0 | 0 |
| Script desktop mediano (ms) | 297.77 | 413.59 |
| LCP mobile mediano (ms) | 1840 | 2308 |
| CLS mobile maximo | 0 | 0 |
| Script mobile mediano (ms) | 221.84 | 399.39 |
| CPU navegador (% de um nucleo) | 17.56 | 16.82 |
| Script em 5s de movimento (ms) | 50.67 | 54.49 |
| Cadencia rAF (Hz) | 60.27 | 60.28 |
| Long tasks (maximo) | 0 | 0 |

O custo total inclui traduções, bibliotecas, controles, conteúdo dos novos projetos e carrossel. Não atribuir a diferença inteira a uma única biblioteca. [Custos de recursos e interações](./performance-sprint06/feature-costs.json) registram trocas de idioma/tema e navegação em três contextos; são tempos de script/task com overhead de automação, não INP. O gzip de JSON fonte é uma referência de volume, não contribuição isolada ao bundle final.

LCP e CPU variam entre execuções e não demonstram ganho causal. rAF não mede frames apresentados ao monitor. CPU é percentual agregado dos processos correspondentes do navegador isolado em relação a um núcleo; não utilização total do aparelho. Não há garantia de GPU ou 60 FPS universais. Traces brutos comprimidos e dados ficam em [performance-sprint06](./performance-sprint06/).

## Pendências e recomendação

Nome Pedro Henrique/PH., histórico empregatício, formação, certificações, currículo e contatos continuam sem confirmação pública. publicIdentity/contactChannels permanecem vazios; nenhum botão inventado foi criado. Confirmar participação individual nos novos casos antes de detalhá-la. O link do Obsidian está público e verificado; o código permanece privado.

Entrega somente na develop, sem alterar Main, sem deploy e sem mudanças no ambiente Cloudflare. Recomendar revisão das oito combinações visuais e do vídeo, além do gesto em dispositivo físico, antes de promover. Implementação/teste não equivalem à aprovação estética, editorial ou publicação.

### Otimização e custo observado

O primeiro build medido chegou a LCP 2.572ms/2.392ms e carregava as duas capturas de projetos durante a abertura. A implementação final adia src das imagens até o carrossel ficar a 400px do viewport; dimensões são preservadas. Um teste de rede falhou antes e passou depois dessa mudança. O catálogo estruturado é lido diretamente do resource bundle já selecionado pelo i18next, evitando resolver cada frase estática repetidamente via returnObjects.

[Primeira medição](./performance-sprint06/initial-i18n.json) preservada. A série final registra 2.536ms desktop e 2.308ms mobile, ainda acima de 2.100ms/1.840ms da Sprint 05. Não foi uma otimização suficiente para neutralizar o custo das novas funções; não afirmar ganho de LCP. Há +21.538 bytes gzip de JS e +1.025 bytes gzip de CSS pelo mesmo compressor do script. A requisição antecipada de preferências é uma escolha consciente para evitar flash sem abrir a CSP.

Custos medianos nativos medidos: troca PT→EN 10,20ms de script, Dark→Light 1,99ms, primeiro→segundo projeto 21,04ms. São amostras com overhead da automação, não tempo percebido garantido ou INP. A rede inicial final contém somente bootstrap, JS/CSS, retrato e fonte; as capturas carregam na aproximação dos projetos. O aumento de carregamento deve entrar no orçamento de performance antes de promover a produção.

Fontes técnicas: [react-i18next hooks](https://react.i18next.com/latest/using-with-hooks), [scrollend](https://developer.mozilla.org/en-US/docs/Web/API/Element/scrollend_event). Estados dos projetos vieram dos READMEs/branches consultados e do site público, sem divulgação dos fontes privados. A revisão do código cobriu correção, legibilidade, arquitetura, segurança e performance; os limites de laboratório e dados pendentes permanecem explícitos.

## Evidências visuais e Git

Oito capturas de página inteira (PT-BR/EN × Dark/Light × desktop/mobile), oito vistas do Hero, três cards, atuação estática/interativa, navegação mobile e vídeo real foram capturados sobre `6c2a6e2b7ef5050efa3b2feaf02b25ea83e47dac`. [Galeria](../screenshots/README.md) e [manifesto](../screenshots/metadata.json) registram ambiente e resolução. As capturas foram inspecionadas; a comparação com a Sprint 05 foi preservada. O vídeo comprova estados reais, sem render conceitual usado como prova.

Consulta adicional estática no Jarvis develop confirmou o provedor fake e o renderer de chat (blobs `7e6e6a86def9649f32d3b70555acbfc227800256` e `380c7b3a5cea0861fb3862bf727e05ecf88b692a`). Não foi executado o aplicativo desktop nesta missão nem publicado seu código-fonte.

Main remota preservada em `12bdbc1e6587afc88f1824330942510074349635`. A entrega final informa a SHA verificada da develop após o envio. Não houve force push, alteração de branch padrão, promoção, deploy ou configuração Cloudflare.
