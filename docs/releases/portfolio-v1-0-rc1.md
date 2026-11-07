# Candidata local — portfólio V1.0

## Escopo e decisão

A candidata parte da harmonização `209f15ee478bc67a5882f4367b251ac73e7aafdf`. Na conferência remota, `Main` e `develop` estavam em `8aac04bbe82def70f612b03cb6c932c88cba8ee1`. Nenhuma publicação foi executada. A recomendação é **GO para avaliação visual**, com promoção condicionada à aprovação do proprietário e à repetição dos gates na revisão de release.

## Entrega

- Modern Tech é o tema claro padrão; a identidade escura foi preservada. O gradiente da introdução agora ocupa toda a largura: antes era limitado pelo Hero de 1200 px, deixando margens de 120 px em 1440 e 360 px em 1920.
- O mapa mantém quatro especialidades e liga cada uma às suas ferramentas. Prévia, foco e seleção persistente compartilham o destaque visual; apenas seleção persistente altera `aria-pressed`. A limpeza reserva espaço e devolve o foco próximo do controle.
- A geometria da varredura é armazenada e invalidada por mudanças de tamanho; há fallback quando `ResizeObserver` não está disponível. A seleção acumulativa e o movimento reduzido continuam disponíveis.
- Timeline compacta, Spotlight, retrato, idiomas, temas, LinkedIn e currículo foram preservados. Textos de contribuição não verificados foram removidos dos projetos Obsidian e Jarvis e permanecem como pendência editorial.
- O build normal não contém o painel Motion Lab. O laboratório histórico permanece em build separado, com seus controles de comparação.

## Verificação

Instalação limpa, lint, build normal e build do laboratório passaram. A aplicação passou **55 testes Playwright**; o laboratório passou **6**. A suíte inclui axe, contraste durante as transições do Spotlight, mouse, toque emulado, teclado, temas, idiomas, movimento reduzido, download e seis larguras. O verificador encontrou 402 links locais válidos; seu teste unitário passou. Links externos não foram requisitados pelo verificador.

A instalação informou **10 vulnerabilidades moderadas** no conjunto de dependências; elas exigem triagem antes da promoção. Não houve atualização automática. Uma execução anterior de testes simultâneos mostrou colisão de traces em um diretório compartilhado; os resultados do laboratório agora usam diretório próprio. As suítes finais rodaram separadamente, sem ampliar tempos de espera.

O PDF permaneceu inalterado: SHA-256 `6eb751b9f7361c11cc749ebaa2cf3c6408872c4d20dd4d417912da3effb7c841`. A configuração `noindex` foi preservada. Conteúdo empresarial não aprovado e arquivos privados não foram incorporados ao build.

## Medições locais

Chromium 156, CPU simulada em 4×, latência de 100 ms, download de 400.000 bytes/s e cache desabilitado. São três amostras por configuração; os valores abaixo são medianas e não representam usuários reais.

| Largura | Versão | LCP | Script durante interação |
| --- | --- | ---: | ---: |
| 375 px | 09.1 | 2516 ms | 346 ms |
| 375 px | candidata | 2352 ms | 544 ms |
| 1440 px | 09.1 | 2484 ms | 358 ms |
| 1440 px | candidata | 2568 ms | 518 ms |

O CLS foi zero nas 18 amostras, incluindo a comparação com a 09.2B. O JavaScript principal gzip medido foi 98.632 bytes na 09.1 e 99.132 bytes na candidata; o chunk adiado do Embla foi 7.210 bytes nas duas. A interação da candidata custou mais CPU que a 09.1 nessas amostras: é uma limitação a acompanhar, não prova de ganho. Não foram medidos INP de campo, GPU ou leitores de tela reais.

## Revisão e evidências

As jornadas de recrutador, gestor DBA e cliente foram avaliadas heuristicamente: experiência, formação, projetos e contato estão localizáveis; os quatro pares do mapa tornam a relação com ferramentas explícita. Não se trata de pesquisa com usuários reais. Revisões independentes encontraram problemas de foco e de desligamento dos efeitos no laboratório, corrigidos e cobertos por testes.

O pacote local de evidências está em `C:/Users/pedro/Documents/Portfolio-v1-0-rc1/`: contém 24 capturas de página completa, recortes por seção, dois vídeos reais de navegação e interação, resultados visuais e as 18 medições. As capturas verificaram ausência de erros de página e overflow. O vídeo mobile usa toque emulado; swipe também foi exercitado pelo Playwright, não em aparelho físico. O pacote é externo ao Git e pode não estar disponível em outro computador.

## Antes de promover

1. Obter aprovação visual da candidata e confirmar a situação editorial das contribuições pendentes.
2. Triar os 10 alertas moderados e confirmar se afetam o build publicado.
3. Revalidar a SHA candidata, referências remotas, testes, PDF e `noindex`.
4. Integrar apenas após autorização e confirmar o deployment da Cloudflare e o site público.

O laboratório DBA e novas animações permanecem fora desta release.
