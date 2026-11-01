# Evidências — Missão 06.1

Capturas reais do build compilado em preview local, sem deploy. [Metadados](metadata.json) identificam o commit de origem e o ambiente. As capturas estáticas usam movimento reduzido; os vídeos usam movimento normal.

| Combinação | Hero desktop 1440 × 1000 | Carrossel desktop | Hero mobile 375 × 900 | Carrossel mobile |
|---|---|---|---|---|
| PT-BR Dark | [Hero](pt-BR-dark-desktop-hero.png) | [Projetos](pt-BR-dark-desktop-carousel.png) | [Hero](pt-BR-dark-mobile-hero.png) | [Projetos](pt-BR-dark-mobile-carousel.png) |
| PT-BR Light | [Hero](pt-BR-light-desktop-hero.png) | [Projetos](pt-BR-light-desktop-carousel.png) | [Hero](pt-BR-light-mobile-hero.png) | [Projetos](pt-BR-light-mobile-carousel.png) |
| EN Dark | [Hero](en-US-dark-desktop-hero.png) | [Projetos](en-US-dark-desktop-carousel.png) | [Hero](en-US-dark-mobile-hero.png) | [Projetos](en-US-dark-mobile-carousel.png) |
| EN Light | [Hero](en-US-light-desktop-hero.png) | [Projetos](en-US-light-desktop-carousel.png) | [Hero](en-US-light-mobile-hero.png) | [Projetos](en-US-light-mobile-carousel.png) |

Projetos: [Portfólio](project-01.png), [Obsidian](project-02.png), [Jarvis](project-03.png).

## Comparações reais

- Carrossel: [antes — Sprint 06](../sprint06/project-01.png) / [depois — Sprint 06.1](project-01.png).
- Fotografia Dark: [antes](../sprint06/pt-BR-dark-desktop-hero.png) / [depois](pt-BR-dark-desktop-hero.png).
- Fotografia Light: [antes](../sprint06/pt-BR-light-desktop-hero.png) / [depois](pt-BR-light-desktop-hero.png).

O screenshot utilizado dentro do card é a captura autêntica do Hero da Sprint 06, com a versão identificada na legenda; não representa uma interface fictícia nem uma captura recursiva deste novo carrossel.

## Vídeos

- [Desktop: idiomas, tema, movimento, três projetos e expansão por teclado](carousel-navigation.webm).
- [Touch: swipe, seta seguinte e retorno](touch-navigation.webm).

Touch emulado em Chromium via CDP, não teste físico. O fluxo de abertura do link após swipe e setas está coberto por Playwright; a navegação externa é interceptada somente no teste para conferir o destino. Os vídeos registram a interface real e não incluem cursores artificiais sobrepostos.

[Relatório e desempenho](../../docs/sprint06-1.md).
