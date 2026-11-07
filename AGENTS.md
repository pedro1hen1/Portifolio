# Orientações do projeto

- Leia README e SPEC antes de alterar comportamento. Os guias vigentes estão em `docs/development`; decisões em `docs/architecture/adr`.
- Inspecione branch, worktrees e alterações locais. Preserve arquivos não rastreados. Não use reset destrutivo, amend, force push ou rebase do histórico sem autorização.
- `Main` publica produção; `develop` é a base estável. Não execute push, merge ou deploy sem autorização explícita da tarefa. Não remova `noindex` por iniciativa própria.
- Use os comandos de `package.json`: `npm.cmd ci`, `npm.cmd run lint`, `npm.cmd run build`, `npm.cmd test`, `npm.cmd run build:lab`, `npm.cmd run test:lab`, `npm.cmd run check:docs`. Execute build antes de cada suíte que dependa de assets compilados. Portas de teste: 4173/4174.
- Preserve React/TypeScript, CSS nativo, i18next e Embla. Não instale dependências ou skills para mudanças pequenas. Use as skills disponíveis apenas quando pertinentes.
- Mantenha imports diretos. Não crie aliases, barrels, pastas de arquivo único ou abstrações sem benefício demonstrável. Comentários explicam motivos e restrições, não narram operações óbvias.
- `src/styles/site.css` precede `editorial.css`. `src/experiments/motion-lab` é opcional e só pode ser importado pelo gate explícito do modo de build. Não importe seu CSS no caminho estável.
- Preserve fotografia, composição, mapa, carrossel, idiomas, temas, foco, reduced motion e interação por toque. TypeScript aprovado não comprova ausência de regressão visual.
- Atualize conteúdo e traduções juntos. Não invente cargos, métricas, certificações ou contribuições. Não altere o PDF sem instrução específica.
- Nunca coloque documentos corporativos, credenciais ou dados não autorizados em `src`/`public`. `approved: false` não remove dados do bundle. Não versionar rascunhos privados nem pacotes locais de evidências.
- Ao mover arquivos, corrija imports e links na mesma mudança. Preserve relatórios históricos e suas medições; classifique-os por índice, sem reescrever resultados antigos.
- Commits devem ser coerentes e descritivos: `feat:`, `fix:`, `refactor:`, `docs:`, `test:` ou `chore:`. Separe movimentos mecânicos de mudanças funcionais e de reescrita editorial quando possível.
- Registre comandos executados e limitações reais. Não declare testes físicos, ganho de performance ou publicação sem evidência.
