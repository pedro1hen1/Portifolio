# ADR-002: organização pequena com limites explícitos

Status: aplicada localmente na 09.2C.0; publicação não incluída.

## Contexto e problema

O inventário da 09.2B encontrou 26 arquivos em `src`, 12 componentes e um grafo de imports direto. O CSS editorial estável se chamava `components/experiment.css`, enquanto o laboratório possuía seu próprio módulo opcional. A nomenclatura confundia o que é estável e experimental.

## Decisão

Agrupar os dois estilos estáveis em `src/styles/site.css` e `editorial.css`, mantendo ordem e conteúdo. Colocar o par TSX/CSS do laboratório em `src/experiments/motion-lab`. Manter App, i18n, useTheme e os componentes simples nos locais existentes. Não criar barrels, aliases ou wrappers.

Documentação ativa ganha índice e guias; relatórios e evidências históricas mantêm os caminhos, exceto os documentos de entrada obsoletos explicitamente arquivados. [Inventário e justificativas](../repository-inventory.md).

## Alternativas consideradas nesta missão

- Uma pasta feature por seção criaria vários diretórios com um único arquivo e exigiria muitos ajustes sem simplificar o grafo.
- Mover experimentos para fora de `src` exigiria ampliar a cobertura React Hooks/Refresh do ESLint e não melhoraria o isolamento do bundle.
- Mover todas as capturas e relatórios quebraria scripts e referências históricas. Um índice é suficiente para separar sua finalidade.

## Consequências

O projeto continua fácil de percorrer. Se uma funcionalidade ganhar vários módulos e consumidores, poderá justificar agrupamento próprio. A pasta não é uma barreira de distribuição: o gate do Lab continua obrigatório.
