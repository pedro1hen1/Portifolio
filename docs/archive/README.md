# Arquivo histórico

Os arquivos abaixo descrevem versões anteriores. Foram preservados para explicar decisões e reproduzir medições; não definem o comportamento vigente. A entrada atual é o [índice de documentação](../README.md).

## Documentos de entrada arquivados

- [README até Sprint 06](readme-ate-sprint06.md).
- [Especificação das Sprints 02–06](spec-sprints02-06.md).
- [Preparação anterior da Cloudflare](cloudflare-preparacao.md).

Os textos foram mantidos, com aviso de contexto e caminhos corrigidos após o movimento. O README/SPEC atuais ocupam os caminhos originais. `docs/cloudflare.md` continua como ponte para o runbook vigente.

## Relatórios e editoriais

| Registro | Conteúdo e interpretação |
| --- | --- |
| [Validação inicial](../validacao.md) | Fundação em 01/11/2026; não usar seus três testes ou bundle como resultado atual |
| [Sprint 02](../sprint02.md) | Fundação visual e validação |
| [Sprint 03](../sprint03.md) | Fotografia, conteúdo e testes da etapa |
| [Sprint 04](../sprint04.md) | DataFlow antigo; links dos módulos removidos apontam para o commit histórico |
| [Sprint 05](../sprint05.md) | Revisão editorial e interação da época |
| [Sprint 06](../sprint06.md) | Idiomas, temas e carrossel nativo inicial |
| [Sprint 06.1](../sprint06-1.md) | Embla, cards e fotografia |
| [Sprint 07](../sprint07.md) | Formação e medições |
| [Sprint 08](../sprint08.md) | Posicionamento DBA e planejamento de evidências |
| [Contraste do Spotlight](../spotlight-contraste.md) | Diagnóstico que fundamenta a preservação do texto durante transições |
| [09.2A](../ux/implementacao-09-2a.md) | Primeira harmonização local, base 6502947 |
| [09.2B](../ux/implementacao-09-2b.md) | Motion Lab, mapa progressivo e timeline compacta, base 010d3b3 |
| [Backlog inicial](../backlog.md) | Histórico de planejamento; usar o backlog 09.2 para o estado recente |
| [Conteúdo pendente](../conteudo-pendente.md), [formação](../formacao-editorial.md), [DBA](../editorial-dba.md) | Pendências editoriais históricas; dados posteriormente autorizados estão nos modelos atuais |

O [backlog consolidado 09.2](../ux/backlog-consolidado-09-2.md) continua ativo e separa decisões vigentes de seu histórico. O [plano de laboratório](../labs/backup-recovery-sprint09.md) está adiado, não executado. A [pesquisa DBA](../research/dba-portfolio-benchmark.md) permanece como referência, não como evidência de experiência do proprietário.

## Medições preservadas

[Sprint 03](../performance-sprint03.json), [04](../performance-sprint04), [05](../performance-sprint05), [06](../performance-sprint06), [06.1](../performance-sprint06-1), [07](../performance-sprint07) e [08](../performance-sprint08) contêm JSONs, comparações e traces comprimidos. Foram mantidos nos caminhos usados pelos scripts e relatórios.

Alguns JSONs registram o HEAD antes de mudanças não commitadas. Use também hashes de assets, condições e manifestos de captura; não trate a SHA isolada como prova de que aquele build foi publicado. Quando não há origem suficiente, o registro é histórico, não uma referência visual atual.

## Capturas e pacotes locais

Os 131 arquivos de [screenshots](../../screenshots/README.md) permanecem. Aliases e capturas iguais por hash não foram excluídos, pois identificam contextos diferentes. O [inventário](../architecture/inventory-09-2c-0.json) lista os sete grupos idênticos.

Pacotes locais `Portfolio-evidencias-09-2a`, `Portfolio-evidencias-09-2b` e `Portfolio-evidencias-09-2c-0` ficam fora do Git. Seus manifestos e scripts acompanham as entregas locais, mas não existem automaticamente em um clone. Os links externos à árvore nos relatórios são classificados pelo verificador, não ocultados como se fossem assets versionados.

Não mover esses pacotes para `public`. Para compartilhar uma evidência, revisar seu conteúdo e destino antes de autorizar a distribuição. Nenhum trace ou captura foi eliminado nesta organização.
