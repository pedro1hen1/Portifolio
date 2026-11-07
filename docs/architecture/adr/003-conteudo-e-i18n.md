# ADR-003: conteúdo local, tradução e aprovação editorial

Status: registro da política existente; documentação consolidada na 09.2C.0.

## Contexto e problema

O site apresenta qualificações e experiência reais, projetos autorais e propostas técnicas em estados distintos. Essas categorias não podem ser confundidas. A mesma informação deve aparecer em PT-BR e EN sem ampliar responsabilidades ou resultados na tradução.

## Decisão

Manter tipos e modelos em `src/content` e catálogos em `src/locales`. IDs permanecem estáveis entre idiomas. Experiência exige aprovação e visibilidade pública; formação respeita seu estado editorial. Casos técnicos com resultados exigem evidências de execução vinculadas e validação, não apenas documentação descritiva.

Não usar sessionStorage como fonte da trajetória pública. Não colocar dados corporativos confidenciais em módulos importados ou `public`: filtros de exibição não são controle de acesso e não asseguram eliminação dos dados do JavaScript.

## Alternativas

Não foi avaliado CMS novo nesta missão. Reutilizou-se a arquitetura local existente. A preparação de estudos em rascunho continua possível apenas com conteúdo não sensível; os planos não são apresentados como entregas realizadas.

## Consequências

Atualizações exigem revisão dos dois idiomas e das fontes aprovadas. Power Automate foi retirado do site, mas permanece no PDF; uma revisão documental separada é necessária antes de alterar esse arquivo. O mesmo registro reúne internacionalização e evidência pública para evitar dois ADRs repetindo a política. [Guia de conteúdo](../../development/content-guide.md).
