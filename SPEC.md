# Contrato vigente da aplicação

Referência local: harmonização 09.2B, base `010d3b3ae68349a417dac7316e1e1c4e3305001a`. Esta organização de engenharia preserva o comportamento abaixo. As [especificações antigas](docs/archive/spec-sprints02-06.md) continuam disponíveis para consulta histórica.

## Conteúdo e interface

- Marca Pedro Silva, foco em SQL Server e infraestrutura Microsoft. Cargos, períodos, estudos e certificações não podem ser ampliados sem confirmação.
- Composição A Editorial, fotografia original à direita no desktop, fonte local e responsividade de 320 a 1920 px.
- PT-BR inicial e EN, temas Sistema/Claro/Escuro e persistência opcional. Bloqueio de armazenamento não impede usar o site.
- Mapa com quatro áreas: varredura geométrica reversível, seleção acumulativa por ativação e limpeza. Hover/foco não alteram `aria-pressed`; toque não depende de hover.
- Timeline com quatro organizações inicialmente recolhidas. Detalhes nativos mostram cargo, período, atuação e tecnologias; o estado resiste à troca de idioma.
- Spotlight com Obsidian, Jarvis Desktop e Portfólio: setas, seleção direta, teclado, arraste e swipe, sem autoplay. Slides inativos não recebem foco; textos mantêm contraste nas transições.
- Formação distingue graduação, pós-graduação, ITIL, preparação AZ-104 e estudos. Power Automate não é apresentado no site; o PDF não foi reescrito para acompanhar essa retirada.
- LinkedIn é o único contato público. Currículo é um download secundário real; nenhum formulário ou canal fictício.

## Limites de engenharia

React/TypeScript/Vite, CSS nativo, i18next e Embla permanecem. A página usa âncoras e não exige backend ou roteador. Conteúdo privado deve ficar fora dos módulos importados e de `public`; filtros editoriais controlam exibição, não confidencialidade de arquivos distribuídos.

O Motion Lab compartilha a aplicação, mas seus controles, paletas e efeitos opcionais só são importados pelo modo `motion-lab`. Uma paleta ou animação só pode ser promovida após revisão; nunca publicar `dist-motion-lab` como se fosse `dist`.

## Validação e publicação

Lint, TypeScript/builds, suítes normal/Lab e verificação de links devem passar. Conferir teclado, toque emulado, arraste, reduced motion, idiomas, temas, assets, currículo e ausência de overflow. Capturas e benchmarks devem identificar o commit e suas limitações; axe não substitui toda a avaliação de acessibilidade.

Main/develop e Cloudflare só mudam mediante autorização explícita para a tarefa. A 09.2C.0 não autoriza push, merge, deploy, alteração do PDF ou novos recursos visuais. Preservar a diretiva `noindex`.
