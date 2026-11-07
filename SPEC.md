# Contrato vigente da aplicação

Referência local: candidata V1.0 derivada da organização `209f15ee478bc67a5882f4367b251ac73e7aafdf`. As [especificações antigas](docs/archive/spec-sprints02-06.md) continuam disponíveis para consulta histórica.

## Conteúdo e interface

- Marca Pedro Silva, foco em SQL Server e infraestrutura Microsoft. Cargos, períodos, estudos e certificações não podem ser ampliados sem confirmação.
- Composição A Editorial, fotografia original à direita no desktop, fonte local e responsividade de 320 a 1920 px.
- PT-BR inicial e EN, temas Sistema/Claro/Escuro e persistência opcional. Modern Tech é o claro padrão sem flags. Bloqueio de armazenamento não impede usar o site.
- Mapa com quatro áreas e ferramentas correspondentes integradas: varredura geométrica reversível, seleção acumulativa por ativação e limpeza. Ícones, cards e capacidades usam o mesmo estado visual. Hover/foco não alteram `aria-pressed`; toque não depende de hover.
- Timeline com quatro organizações inicialmente recolhidas. Detalhes nativos mostram cargo, período, atuação e tecnologias; o estado resiste à troca de idioma.
- Spotlight com Obsidian, Jarvis Desktop e Portfólio: setas, seleção direta, teclado, arraste e swipe, sem autoplay. Slides inativos não recebem foco; textos mantêm contraste nas transições.
- Formação distingue graduação, pós-graduação, ITIL, preparação AZ-104 e estudos. Power Automate não é apresentado no site; o PDF não foi reescrito para acompanhar essa retirada.
- LinkedIn é o único contato público. Currículo é um download secundário real; nenhum formulário ou canal fictício.

## Limites de engenharia

React/TypeScript/Vite, CSS nativo, i18next e Embla permanecem. A página usa âncoras e não exige backend ou roteador. Conteúdo privado deve ficar fora dos módulos importados e de `public`; filtros editoriais controlam exibição, não confidencialidade de arquivos distribuídos.

O Motion Lab histórico compartilha a aplicação, mas seus controles e propostas opcionais só são importados pelo modo `motion-lab`. Modern Tech e os movimentos selecionados são independentes dele; nunca publicar `dist-motion-lab` como se fosse `dist`.

## Validação e publicação

Lint, TypeScript/builds, suítes normal/Lab e verificação de links devem passar. Conferir teclado, toque emulado, arraste, reduced motion, idiomas, temas, assets, currículo e ausência de overflow. Capturas e benchmarks devem identificar o commit e suas limitações; axe não substitui toda a avaliação de acessibilidade.

Main/develop e Cloudflare só mudam mediante autorização explícita para a tarefa. A preparação da candidata V1.0 não autoriza push, merge, deploy ou alteração do PDF. Preservar a diretiva `noindex`.
