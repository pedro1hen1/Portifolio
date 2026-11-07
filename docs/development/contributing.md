# Contribuição

Comece pela [SPEC](../../SPEC.md), pelo estado Git e pelo [guia de conteúdo](content-guide.md) quando a mudança envolver informações profissionais. Identifique quem importa o arquivo e quais testes, traduções e links precisam acompanhar a alteração.

## Código

- Use componentes e tokens existentes. Separe responsabilidades quando houver um problema concreto, não para reproduzir uma árvore de pastas idealizada.
- Prefira HTML nativo para links, botões e disclosure. Preserve foco, teclado, toque, reduced motion e contraste durante as transições.
- Mantenha TypeScript estrito e imports diretos. Não adicione barrel, alias ou dependência para evitar poucas linhas claras.
- Preserve a ordem dos estilos em `main.tsx`. O CSS editorial estável não é uma proposta do Motion Lab.
- Ao mover um arquivo, atualize imports e referências juntos. Evite misturar o movimento com alteração funcional.
- Comente restrições e motivos que o código não revela: por que existe um guard, uma ordem de inicialização ou uma regra de acessibilidade. Não narre loops ou repita tipos. Git registra a história da mudança.

## Documentação

Escreva em PT-BR direto. Mantenha nomes, comandos, versões, caminhos, hashes e limites técnicos. Exemplos devem corresponder ao código; não invente resultados para tornar a redação convincente.

Atualize o documento vigente em vez de criar outro com a mesma finalidade. Decisões que afetam arquitetura ou distribuição podem precisar de [ADR](../architecture/adr); ajustes pequenos não exigem um registro separado. Relatórios históricos permanecem como eram, exceto avisos de contexto e reparos de links.

Skills de documentação/humanização são auxiliares. Não devem modificar identificadores ou dados aprovados nem impor refatoração, instalação ou aprovação adicional fora da tarefa.

## Entrega

Execute os [checks aplicáveis](testing.md), confira o diff e produza evidência visual quando houver risco de layout. Informe falhas e limites de medição. Siga o [fluxo Git](git-workflow.md) para commits coerentes; não publique automaticamente.
