# Arquitetura

A aplicação é uma SPA estática. `App.tsx` compõe a página a partir de componentes e conteúdo local; não há backend, gerenciador global de estado ou roteador de caminhos. As âncoras permitem chegar às seções sem uma camada de navegação adicional.

```mermaid
flowchart TD
  Entry[main.tsx] --> App[App.tsx]
  Entry --> CSS[site.css + editorial.css]
  App --> Data[content + locales]
  App --> UI[components]
  Entry -. modo motion-lab .-> Lab[experiments/motion-lab]
  Lab --> LabCSS[paletas e efeitos opcionais]
```

## Conteúdo e traduções

[i18n.ts](../../src/i18n.ts) carrega os dois catálogos locais e atualiza idioma/metadados. PT-BR é padrão; a preferência salva é opcional. Os testes também importam App diretamente, por isso a inicialização de i18n permanece alcançável por App, não só pelo entrypoint.

Projetos, competências e serviços estão nos catálogos. [portfolio.ts](../../src/content/portfolio.ts) define contratos e canais aprovados. Experiências e formação têm modelos próprios. A orientação para atualizar cada fonte está no [guia de conteúdo](../development/content-guide.md).

Filtros editoriais impedem exibição indevida, mas não são controle de acesso. Nunca inserir segredos ou detalhes corporativos nos módulos importados esperando que `approved: false` os retire do bundle. [ADR 003](adr/003-conteudo-e-i18n.md).

## Componentes e estado

- [Header](../../src/components/Header.tsx) reúne navegação, idioma e tema.
- [AreasOfExpertise](../../src/components/AreasOfExpertise.tsx) possui o estado usado conjuntamente por ícones, especialidades e ferramentas. Preview geométrico, foco e seleção persistente são distintos; somente a seleção controla `aria-pressed`. Os retângulos são armazenados temporariamente e invalidados por ResizeObserver ou troca de idioma; o fallback mede novamente quando ResizeObserver não existe. Eventos são locais, sem listener global de movimento. Toque alterna seleção sem hover.
- [ExperienceTimeline](../../src/components/ExperienceTimeline.tsx) usa `details/summary`; IDs estáveis preservam o estado nativo quando o idioma muda. O conteúdo permanece no modelo.
- [ProjectCarousel](../../src/components/ProjectCarousel.tsx) compõe CaseStudy e InteractiveProjectCard. A seleção vem da API Embla, não de temporizadores próprios de scroll.
- Education e TechnicalProjects aplicam a política editorial aos dados correspondentes.

Doze componentes não justificam uma árvore de features com pastas de arquivo único. Imports diretos tornam o pequeno grafo visível. [ADR 002](adr/002-organizacao.md).

## Spotlight e imagens

Um IntersectionObserver antecipa o carregamento quando o carrossel se aproxima da viewport. Isso evita disputar a abertura com o retrato prioritário. O import de Embla é dinâmico; até a prontidão, controles ficam indisponíveis. Se o chunk falhar, os projetos permanecem como lista estática.

Imagens do projeto ativo e vizinhos são liberadas sob demanda e as já carregadas permanecem disponíveis. `duration: 26` é um parâmetro da física Embla, não milissegundos. Movimento reduzido usa snap imediato. Slides inativos são retirados da interação; quando necessário, o foco volta ao track antes de deixar um controle inacessível.

Os textos não recebem crossfade do slide inteiro, para preservar contraste. A fotografia original, variantes e dimensões são verificadas por manifesto/testes. Assets de `public` mantêm suas URLs.

## Temas e estilos

[preferences.js](../../public/preferences.js) aplica a preferência antes do React com um script externo compatível com a CSP. [useTheme](../../src/useTheme.ts) controla escolha explícita, sistema e mudanças durante a sessão. Falha de armazenamento não impede a UI.

[site.css](../../src/styles/site.css) contém tokens e comportamento visual. [editorial.css](../../src/styles/editorial.css) vem depois e mantém a composição A sem atributo experimental.

Modern Tech é o tema claro padrão; seu gradiente pertence à superfície introdutória de largura total, evitando uma faixa limitada ao container. O Lab histórico continua opt-in; o tema escuro e as transições do Spotlight permanecem compartilhados. [ADR 004](adr/004-motion-lab.md) e [ADR 006](adr/006-consolidacao-v1.md).

## Build público

`npm run build` produz `dist`; `build:lab` produz `dist-motion-lab`. O teste de distribuição verifica que o primeiro não contém controles/paletas do segundo. Diretórios de docs, originais e evidências não são copiados por estarem fora de `public` e fora do grafo importado. Isso não dispensa conferir a saída antes de publicar.

Main/develop e Cloudflare seguem o [fluxo de publicação](../development/git-workflow.md). A estrutura não implica autorização de release.
