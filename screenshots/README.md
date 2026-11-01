# Evidências visuais — Sprint 05

Capturas reais do build compilado em Chromium/Windows. Código da interface: `13f85394f7cc3a5a8c91d3a7d6c8eaef5751ab15`. O commit posterior acrescenta apenas documentação e evidências.

[Manifesto](./metadata.json): data, ambiente, resoluções, commit e deslocamentos observados. A foto oficial permanece intacta.

| Evidência | Viewport | Arquivo |
| --- | --- | --- |
| Desktop atual, página inteira | 1440×1000 | [Desktop](./desktop.png) |
| Mobile touch atual, página inteira | 375×900 | [Mobile](./mobile.png) |
| Hero em movimento | 1440×1000 | [Ativo](./sprint05/hero-active.png) |
| Hero após saída do cursor | 1440×1000 | [Repouso](./sprint05/hero-rest.png) |
| Projeto em hover | 1440×1000 | [Hover](./sprint05/project-hover.png) |
| Link do projeto após Tab | 1440×1000 | [Teclado](./sprint05/project-keyboard.png) |
| Vídeo completo da interação | 1440×1000 | [DataFlow e teclado — WebM](./sprint05/dataflow-keyboard.webm) |
| Sprint 04 — comparação | Desktop/mobile | [Desktop](./sprint04/desktop.png), [mobile](./sprint04/mobile.png), [manifesto](./sprint04/metadata.json) |
| Sprint 03 | Desktop/mobile | [Desktop](./sprint03/desktop.png), [mobile](./sprint03/mobile.png) |
| Sprint 02 | Desktop/mobile | [Desktop](./sprint02/desktop.png), [mobile](./sprint02/mobile.png) |
| Sprint 01 | Desktop/mobile | [Desktop](./sprint01/desktop.png), [mobile](./sprint01/mobile.png) |

## Como avaliar o vídeo

1. O cursor entra no Hero e percorre a apresentação da esquerda para a direita. A constelação acompanha com suavização; foram observados -16,8 a +16,8px nesses pontos.
2. O cursor sai pelo topo e a constelação volta ao repouso.
3. A página vai ao projeto; hover destaca a borda e desloca apenas a imagem em 6px.
4. Shift+Tab e Tab demonstram o foco de teclado no link, com contorno visível e o mesmo reveal.

O cursor nativo pode não aparecer no arquivo WebM capturado pelo navegador; não foi desenhado um cursor artificial. O deslocamento e os estados reais aparecem no vídeo e nas capturas.

## Comparação com a Sprint 04

Título concreto substitui o slogan. Experiência ganha seção e navegação próprias; a barra redundante foi removida. Competências distinguem especialidade declarada de ferramentas demonstradas; os casos usam Problema, O que foi desenvolvido e Minha contribuição. O contato deixa de retornar para Serviços, mas permanece sem canal autorizado.

O DataFlow ganha moldura, contraste e instrução contextual; mobile/touch não mostra decoração vazia. Reduced motion mantém composição estática em desktop elegível e desativa reveal. Fotos, imagens de projetos e status reais foram preservados.

Inspeção visual e testes técnicos não equivalem à aprovação estética/editorial do proprietário. Nome/assinatura, experiências reais, canais e currículo ainda precisam ser confirmados antes da divulgação como versão final. Main e Cloudflare não foram alteradas.
