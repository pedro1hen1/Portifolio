# Missão 06.1 — diagnóstico e plano

Estado inicial: develop 9c048e7aa3499a8eeb741e9c33255680a0800f55; Main 12bdbc1e6587afc88f1824330942510074349635. Árvore limpa, referências remotas conferidas em 2026-11-01.

## Diagnóstico anterior à implementação

- O contêiner horizontal expõe scrollbar e usa scroll-snap. Cinco listeners, um temporizador e correções de scrollLeft mantêm a seleção: responsabilidade duplicada e fragilidade após gestos.
- Os estudos de caso exibem problema, solução e contribuição integralmente, aumentando altura e dificultando leitura do resumo.
- A imagem do Portfólio ainda representa a Sprint 01.
- O pseudo-elemento inferior do retrato aplica a cor de fundo sobre a imagem. No tema claro produz a faixa branca relatada.

## Decisão proposta

Embla React **8.6.0 estável**, sem plugins: viewport recortado, seleção derivada da API, controles fora da área de gesto, sem loop/autoplay, arraste por mouse desativado e toque habilitado. React 19 está contemplado no peer dependency. O wrapper faz cleanup no unmount. Teclado, inert e anúncios continuam responsabilidade da aplicação.

Comparação: a solução nativa dispensa dependência, mas exige sincronização manual de scroll e foco; React + CSS controlado seria menor para navegação exclusivamente por botões, porém deixaria os gestos a cargo da aplicação. Keen oferece hook React e controle de drag; Swiper oferece módulos de navegação, teclado e acessibilidade, ampliando a configuração para apenas três projetos. Embla permite manter nosso CSS e substituir a lógica manual sem novos estilos de biblioteca. Apenas Embla será instalado. O custo efetivo será medido no build, sem atribuir tamanhos de pacote não medidos às alternativas.

Os detalhes serão preservados em details/summary nativos e traduzidos. O fade do retrato será removido nos dois temas, mantendo borda e sombra externa. A fotografia original não será editada.

Fontes oficiais consultadas:
- https://www.embla-carousel.com/docs/v8/get-started/react
- https://keen-slider.io/docs
- https://swiperjs.com/react
- https://www.w3.org/WAI/ARIA/apg/patterns/carousel/

Escopo: componentes do carrossel/estudo de caso, CSS, catálogos PT/EN, asset autêntico recente, testes, medições e evidências. Main e publicação permanecem fora desta entrega.

## Implementação e revisão

- `ProjectCarousel`: Embla core 8.6.0, importado dinamicamente na proximidade da seção; sem plugins, loop, autoplay ou drag por mouse. `watchDrag` permite somente touchstart. Scroll Snap, scrollend, temporizador e correções de scrollLeft removidos. A seleção vem de selectedScrollSnap e eventos select/reInit. O cleanup destrói a instância, listeners e observers; a importação pendente é ignorada após desmontagem.
- Controles ficam no rodapé do card, fora do viewport de gesto. Nos extremos, aria-disabled sinaliza indisponibilidade e a API limita o índice, preservando o foco no botão. Setas do teclado continuam disponíveis, sem aprisionamento. Slides inativos mantêm aria-hidden e article inert.
- Movimento reduzido: duração zero por breakpoint e salto imediato nos comandos e no encerramento do toque. A preferência é consultada durante a sessão.
- `CaseStudy`: resumo, tecnologias e ações permanecem expostos. Problema, solução/objetivo e contribuição foram preservados em details/summary, traduzidos e utilizáveis pelo teclado.
- Captura do Portfólio substituída por imagem real do Hero da Sprint 06, código fonte 6c2a6e2b7ef5050efa3b2feaf02b25ea83e47dac, 1440 × 1000. Legenda informa a versão. Obsidian mantém captura autêntica e demonstração pública; Jarvis permanece protótipo local com ilustração conceitual identificada, sem IA ou download anunciado. Nenhum código privado foi publicado.
- Fotografia: removido o pseudo-elemento inferior nos dois temas. Borda discreta e sombras externas sem mudança nos arquivos da fotografia. Tema claro mantém nitidez até a borda; tema escuro preserva grafite e turquesa.
- Mantidos idiomas, persistência, metadados, noindex, CSP e fallback noscript com acesso útil aos projetos.

### Problema encontrado no protótipo

O posicionamento relativo do antigo track criava um referencial de offset diferente do viewport e deslocava o destino em 24px no mobile. A regra foi removida, sem compensações artificiais. O teste agora compara os retângulos reais do slide e do viewport. A sequência CDP swipe → tap na seta → tap no link passou sem sintetizar cliques como remendo. A rota do destino é interceptada apenas nesse teste para verificar navegação sem depender da disponibilidade externa; não equivale a testar o aplicativo Obsidian.

## Validação

- npm ci, lint e build aprovados com Node 24.20.0, React 19.3.1, Vite 8.3.5 e Embla 8.6.0.
- **28 testes Playwright aprovados**. Novos testes reproduziram os dois problemas antes da implementação. A validação final inclui a alternativa em lista quando falha o download do chunk do carrossel.
- axe sem violações nas quatro combinações de idioma/tema e nos três slides; viewports 320, 375, 768, 1024, 1440 e 1920 sem overflow.
- Verificados: setas/extremos, indicador, teclado/foco, ausência de autoplay, arraste por mouse desativado, alinhamento final, toque e swipe seguido de seta/link, troca de idioma/tema no segundo projeto, reduced motion, assets/CSP/console, fotografia e checksums do original.
- Screenshots dos projetos continuam bloqueados até a proximidade da seção (IntersectionObserver de 400px), sem competir com a fotografia no carregamento do Hero.
- Inspeção visual manual das capturas: composição desktop equilibrada; imagem nítida em Light e Dark; card simplificado e rodapé de controles integrado. Capturas mobile e vídeo integram a galeria abaixo. Inspeção de engenharia, sem afirmar teste com usuários reais.
- Auditoria npm: **12 alertas moderados de desenvolvimento**, relacionados à cadeia de lint/minimatch já existente; **zero vulnerabilidades de produção**. Sem force/overrides para ocultar alertas.

## Evidências e limites

Galeria: [Sprint 06.1](../screenshots/sprint06-1/README.md). Metadados registram commit de origem, ambiente, resolução e momento da captura. Comparações anteriores usam capturas reais arquivadas da Sprint 06, preservadas.

Touch foi exercitado em Chromium emulado via CDP e gravado; não houve teste físico em Android/iOS nem validação Safari/WebKit. A aprovação visual pertence ao proprietário. Nome público, assinatura, histórico corporativo e canais de contato continuam sujeitos à confirmação editorial, sem inferências novas.

Recomendação: entregar para revisão na develop; não promover à Main ou realizar deploy nesta missão. Reavaliar alertas de desenvolvimento e conferir toque em aparelho real antes da aprovação para produção.

## Desempenho medido

Mesmas condições do script existente: três contextos novos por viewport, Chromium/Windows, cache desativado, RTT 150ms, download 200000 bytes/s, CPU 4×. Medianas de laboratório, não dados de visitantes reais.

| Medida | Antes (Sprint 06, medido novamente) | Depois (06.1) |
|---|---:|---:|
| LCP desktop | 2552 ms | 2748 ms (+7,7%) |
| LCP mobile | 2512 ms | 2604 ms (+3,7%) |
| CLS máximo | 0 | 0 |
| JS inicial gzip | 94408 bytes | 95089 bytes (+681) |
| JS adiado Embla gzip | — | 7210 bytes |
| JS total gzip | 94408 bytes | 102299 bytes (+8,4%) |
| CSS gzip | 4195 bytes | 4206 bytes |
| Script no carregamento desktop/mobile | 390,436 / 431,031 ms | 518,168 / 475,191 ms |
| Script na interação DataFlow, 5s | 55,791 ms | 53,879 ms |
| CPU do navegador, percentual de um núcleo | 18,12% | 16,95% |
| Long tasks durante interação | 0 | 0 |

Não houve ganho de LCP: o aumento residual está registrado, assim como o maior tempo de script. Três amostras não permitem atribuir causalidade nem significância estatística. A cadência rAF permaneceu próxima de 60 Hz, sem representar garantia de frames apresentados ou aceleração por GPU. CLS zero se refere ao carregamento observado.

O protótipo com wrapper React importado na abertura apresentou LCP 2988/2852 ms e JS gzip 101654 bytes. Está preservado em `after-eager.json`. Por isso a entrega usa somente Embla core, com importação dinâmica na proximidade da seção. Não foram mantidos wrapper React, Keen ou Swiper como dependências. Nenhum screenshot de projeto ou chunk Embla consta das requisições iniciais do Hero.

Custo de script para avançar do primeiro ao segundo projeto: mediana 6,65 ms neste ensaio, contra 21,04 ms no registro da Sprint 06. Inclui instrumentação/automação, não é INP nem teste físico. Idioma: 12,773 ms; tema: 3,039 ms, mesmas ressalvas.

Arquivos brutos: [antes](performance-sprint06-1/before.json), [depois](performance-sprint06-1/after.json), [protótipo antecipado](performance-sprint06-1/after-eager.json), [custos e rede](performance-sprint06-1/feature-costs.json), [auditoria completa](performance-sprint06-1/dependency-audit.json), [produção](performance-sprint06-1/production-audit.json). Traces de interação comprimidos estão no mesmo diretório. Os hashes dos assets identificam exatamente os builds medidos; o HEAD registrado nas medições anteriores ao commit aponta o ponto de partida, não uma alegação de árvore limpa.

Há um risco residual de carregamento a avaliar no ambiente publicado após aprovação: LCP de laboratório ainda acima do baseline. Esta entrega é candidata a revisão, não autorização de produção.

## Versionamento e evidências finais

Implementação: `930a416e0bfc002f0d613198b735cc7be22e53f7`. Ajuste do script de captura e origem das evidências: `5ec9b2b` (SHA completa nos metadados). As evidências foram geradas desse build sem alterações adicionais na interface. O commit seguinte adiciona apenas documentação e arquivos de evidência.

Foram gerados 16 screenshots das quatro combinações em desktop/mobile, três capturas individuais de projeto e dois vídeos reais: desktop e touch emulado. Revisão visual das imagens conferiu foto Dark/Light, cards dos três projetos e composição mobile. Main permanece na SHA `12bdbc1e6587afc88f1824330942510074349635`. A SHA remota final da develop acompanha o relatório de entrega na conversa, após push sem force e conferência das referências.
