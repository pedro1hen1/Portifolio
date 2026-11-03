# Benchmark DBA — pesquisa da Sprint 08

Consulta: 2026-11-02. Inspeção de páginas, árvores e documentos públicos; não executamos laboratórios de terceiros. As referências orientam critérios, sem copiar código, interface ou estrutura integral.

| Referência | Observação verificada | Limite da evidência | Aplicação ao portfólio |
|---|---|---|---|
| [Cyningesleh](https://github.com/Cyningesleh/sql-server-dba-portfolio) | README separa infraestrutura, instalação/configuração, backup, performance, segurança, automação, HA, DR e migração. A raiz consultada expõe Project-00-Infrastructure. | O índice lista mais projetos do que a árvore visível comprova. A subpasta não pôde ser aberta pelo fetch web. Não comprova todas as implementações ou validações. | Categorizar áreas técnicas; publicar somente trabalhos com artefatos, não converter um roteiro em entregas. |
| [Fenrirs-Post](https://github.com/Fenrirs-Post/sql-server-dba-engineering-lab) | Pastas de validação, implantação versionada, manutenção, segurança e runbooks. [Registro de execução](https://github.com/Fenrirs-Post/sql-server-dba-engineering-lab/blob/main/docs/verified-run.md) contém transcrições de gates por release. [Plano de rollback](https://github.com/Fenrirs-Post/sql-server-dba-engineering-lab/blob/main/ROLLBACK_PLAN.md) distingue reversão e recuperação. | Transcrição é evidência documental do autor, não execução independente nossa. O exemplo de VERIFYONLY no plano não equivale a demonstrar restore completo. | Registrar ambiente, comandos, saída, versão, rollback e critérios verificáveis. Validar restauração realmente em laboratório próprio. |
| [SQLServerDBA.com](https://sqlserverdba.com/) | Título explicita SQL Server e serviços organizados por necessidade técnica; contato acessível. | Experiência e serviços são declarações do proprietário. A homepage consultada não comprova cada resultado anunciado. | Identidade principal imediatamente reconhecível; escopos claros. Não herdar senioridade ou serviços especializados sem prova. |
| [sqldba.blog](https://sqldba.blog/) | Navegação por scripts, SSMS, waits e erros; conteúdo orientado à pergunta operacional. | Homepage e quantidades anunciadas não validam todo script nem sua segurança em qualquer ambiente. | Biblioteca pequena organizada por problema, com pré-requisitos, riscos, reprodução e data de revisão. Não copiar scripts ou volume editorial. |

## Comunidade: contexto, não autoridade técnica

[Discussão sobre provar competência DBA](https://www.reddit.com/r/SQL/comments/kr0ago/database_administrators_what_does_your_portfolio/): relatos sugerem explicar decisões, escrever artigos e demonstrar contribuições sem expor propriedade intelectual do empregador. São experiências pessoais, não uma regra de recrutamento ou prova de competência do proprietário deste portfólio.

[Organização de projetos SQL](https://www.reddit.com/r/SQL/comments/1wo4wqc/how_do_you_actually_build_and_organize_sql/): a pergunta consultada expõe a dificuldade de transformar scripts soltos em um projeto compreensível. Foi usada como contexto editorial, não como especificação técnica validada ou consenso estatístico.

## Critérios derivados

1. Distinguir administração e operação, desenvolvimento T-SQL, engenharia de dados e aplicações. Aqui, DBA SQL Server é foco; não há evidência própria de pipeline de engenharia de dados.
2. Cada laboratório deve trazer origem dos dados, ambiente, hipótese, procedimento, evidências, limitações e reprodução. README sozinho não promove estado para validado.
3. Resultados medidos precisam de unidade e referência à evidência de execução. Sem execução, sem números.
4. Backup válido exige testar recuperação em outro banco e verificar integridade e dados; VERIFYONLY é etapa adicional, não substituta.
5. Cargos e produção corporativa exigem aprovação editorial individual. Laboratório e projeto autoral permanecem categorias distintas.

## Fontes técnicas primárias para o primeiro laboratório

- [SQL samples — Microsoft](https://learn.microsoft.com/en-us/sql/samples/sql-samples-where-are): origem oficial de AdventureWorks/WideWorldImporters; observar licença de cada artefato.
- [Edições SQL Server 2022](https://learn.microsoft.com/en-us/sql/sql-server/editions-and-components-of-sql-server-2022?view=sql-server-ver16): Developer é destinado a desenvolvimento/teste, não produção. Não usar Evaluation como se fosse licença permanente.
- [SSMS — instalação oficial](https://learn.microsoft.com/en-us/ssms/install/install): cliente de administração; instalação fica para a Sprint 09, com ambiente aprovado.
- [RESTORE VERIFYONLY](https://learn.microsoft.com/en-us/sql/t-sql/statements/restore-statements-verifyonly-transact-sql): verifica o conjunto de backup; não restaura o banco nem substitui teste de recuperação e integridade.

Não foram pesquisados domínios pagos, assinados serviços, criadas contas ou configuradas cobranças.
