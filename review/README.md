# Revisão UX da V1.1

Commit testado: `424dbd7c2e30db134db43c16655f1aa786899770`. Esta branch contém evidências de revisão; ela não deve ser integrada à produção.

O cabeçalho de Projetos tinha três mensagens concorrentes. A versão revisada usa uma introdução abaixo do título. O card do Spotlight tinha cantos inferiores arredondados junto a uma barra com bordas retas; os cantos agora formam um contorno contínuo. Os títulos dos projetos e seus detalhes foram ajustados para preservar a hierarquia semântica.

O arraste iniciado sobre o texto foi reproduzido no Chromium e não gerou seleção no cenário testado. Nenhum bloqueio global de seleção foi adicionado. A comparação [antes](screenshots/projetos-antes.png) e [depois](screenshots/projetos-depois.png) mostra a mudança; há capturas do Spotlight [claro](screenshots/spotlight-light.png) e [escuro](screenshots/spotlight-dark.png).

## Cobertura

| Funcionalidade | Cobertura existente | Complemento nesta revisão | Resultado |
| --- | --- | --- | --- |
| Header, Hero, idiomas e temas | clarity, experience, portfolio | Navegação gravada | Aprovado |
| Mapa e ferramentas | expertise-interaction, map-sweep, v1 | Seleção e percurso nos vídeos | Aprovado |
| Timeline | harmonization, ux-experiment | Expansão gravada | Aprovado |
| Projetos e Spotlight | refinement, spotlight-contrast, experience | projects-polish: hierarquia, arraste sobre texto e expansão por teclado | Aprovado |
| Formação, serviços e contato | education, clarity, portfolio | Navegação gravada | Aprovado |
| Responsividade e acessibilidade | experience, education, portfolio, harmonization | Capturas e vídeos | Aprovado com limitações abaixo |

`npm ci`, lint, build, 57 testes Playwright e verificação de 12 links locais passaram. A suíte inclui axe, idiomas, temas, movimento reduzido, seis larguras, mouse e toque emulado. Os testes não comprovam compatibilidade com todos os dispositivos ou tecnologias assistivas.

Uma auditoria complementar abriu e fechou os detalhes dos três projetos em 24 combinações de largura, idioma e tema, sem erro de página ou overflow horizontal.

## Revisões heurísticas

- **Design:** a introdução única reduz a repetição; a junção entre slide e controles está mais coerente. A percepção de acabamento deve ser confirmada pelo proprietário.
- **Front-end:** Embla e estado do carrossel foram preservados; não foram adicionadas dependências. O arraste sobre texto foi testado em um cenário, sem provar todos os padrões possíveis de seleção.
- **Acessibilidade:** títulos foram corrigidos para não saltar de nível; foco, detalhes por teclado, contraste e movimento reduzido têm cobertura automatizada. Não foi realizado teste com leitor de tela físico.
- **Recrutador simulado:** SQL Server, histórico, formação e contato continuam localizáveis; projetos ficam diretamente após uma única apresentação.
- **Cliente simulado:** serviços e projetos continuam acessíveis. Não foram realizadas entrevistas com recrutadores ou clientes.

Os vídeos são gravações locais reais: [desktop](videos/desktop.webm), [mobile](videos/mobile.webm) e [detalhes visuais](videos/detalhes-ux.webm). O toque no vídeo mobile é emulado. Os arquivos permanecem também na worktree local.
