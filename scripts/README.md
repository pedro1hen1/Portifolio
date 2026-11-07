# Scripts de manutenção e reprodução

Execute scripts a partir da raiz da worktree. Os comandos oficiais de build/teste estão em `package.json`; esta pasta não executa deploy.

## Verificador ativo

```powershell
npm.cmd run check:docs
node --test scripts/check-doc-links.test.mjs
```

`check-doc-links.mjs` verifica links Markdown locais e âncoras simples. A opção `--json` apresenta dados para o relatório. URLs remotas não são consultadas; pacotes locais fora do Git são classificados separadamente. O verificador não altera documentos.

## Reprodução histórica

| Script preservado | Origem | Destino padrão e cuidado |
| --- | --- | --- |
| `capture-refinement.mjs` | Sprint 06.1 | `screenshots/sprint06-1`, preview 5173 |
| `capture-education.mjs` | Sprint 07 | `screenshots/sprint07`, preview 5173 |
| `capture-dba.mjs` | Sprint 08 | `screenshots/sprint08`, preview 5173 |
| `measure-dataflow.mjs` | Sprints 04–08 | Aceita diretórios históricos específicos; o DataFlow medido não existe mais na aplicação |
| `measure-experience.mjs` | Sprints 06/06.1 | Sobrescreve `feature-costs.json` na pasta permitida |
| `compare-dba-load.mjs` | Comparação 07/08 | Fixa a referência 19b1641 e portas 5174/5173 |

Não executar esses scripts para gerar evidência atual sem revisar os destinos e seletores. Para reproduzir a sprint, use seu commit em ambiente isolado e preserve os resultados originais. Antigo não significa descartável: os scripts explicam as condições das medições versionadas.

Scripts de revisão 09.2B e 09.2C.0 permanecem com seus pacotes externos de evidência, não são copiados para `public` e não fazem parte do build. Consulte o [índice histórico](../docs/archive/README.md).
