# SQL Server Backup & Recovery Lab — especificação e Sprint 09

**Estado: planejado, draft, não executado.** Não é evidência de experiência em produção. Esta Sprint 08 não instala SQL Server, restaura bancos ou publica resultados.

## Objetivo e arquitetura proposta

Demonstrar recuperação reproduzível de dados sintéticos com SQL Server, incluindo execução, integridade e comparação de dados restaurados. Uma documentação de backup não equivale a uma recuperação testada.

```mermaid
flowchart LR
  A[SSMS / SQLCMD local] --> B[Instância dedicada PORTFOLIO_LAB]
  B --> C[Banco LAB_BackupSource com dados sintéticos]
  C --> D[Backups FULL / DIFF / LOG em diretório exclusivo]
  D --> E[Restore em LAB_BackupRecovered]
  E --> F[Integridade + marcadores + comparação de dados]
  F --> G[Logs sanitizados + manifesto + runbook]
```

Diagrama de planejamento, não representação de uma instalação existente. Nenhuma conexão com ambiente corporativo.

## Inventário somente leitura da Sprint 08

Serviço local `MSSQL$SQLEXPRESS` encontrado em execução; `SQLAgent$SQLEXPRESS` parado; SQLCMD disponível. Não houve conexão SQL, leitura de tabelas, investigação de dados, alteração de serviço ou identificação da finalidade da instância. Sua existência **não a autoriza como laboratório** e não comprova uma edição Developer. Nenhum banco dessa instância poderá ser aproveitado por inferência.

## Pré-requisitos e decisões antes da execução

1. Proprietário aprova explicitamente instância e diretório exclusivos, sem dados empresariais ou pessoais. Manter SQLEXPRESS existente intocado.
2. Preferência: SQL Server 2022 Developer local em instância nova nomeada PORTFOLIO_LAB, somente desenvolvimento/teste. Confirmar licença aplicável e requisitos oficiais na instalação; não usar Developer em produção. Não instalar nesta sprint.
3. Usar computador e Windows já licenciados do proprietário; nenhuma licença Windows Server, VM paga, conta Azure ou serviço externo é requisito. VM isolada somente se já disponível/licenciada e aprovada. Se hardware não comportar, registrar bloqueio, não contratar cloud.
4. SSMS oficial e SQLCMD/T-SQL; PowerShell para orquestrar verificações e arquivos. Não exigir módulos pagos. Registrar versões reais na execução.
5. Dados: preferir conjunto sintético pequeno, com transações/IDs conhecidos. AdventureWorks2022 é alternativa oficial; WideWorldImporters é alternativa mais extensa. Escolher um, registrar fonte, licença e hash do download; não misturar versões de backup incompatíveis com o servidor de destino.
6. Autenticação Windows quando adequada. Credenciais nunca em Git, capturas, URLs ou linha de comando gravada. ACL do diretório de backup deve permitir apenas operador e conta de serviço necessárias; não conceder acesso genérico.
7. SQL Server Agent: etapa opcional se disponível na edição/instância escolhida e autorizado. Express não deve ser tratado como edição com Agent funcional. A reprodução principal por T-SQL/PowerShell deve funcionar independentemente de agendamento.
8. Verificar espaço, diretórios de dados/log/backup e limites do ambiente antes de iniciar. Valores de capacidade e tempos só serão publicados após medição real.

Fontes: [edições SQL Server 2022](https://learn.microsoft.com/en-us/sql/sql-server/editions-and-components-of-sql-server-2022?view=sql-server-ver16), [SSMS](https://learn.microsoft.com/en-us/ssms/install/install), [samples Microsoft](https://learn.microsoft.com/en-us/sql/samples/sql-samples-where-are).

## Limites e barreiras de segurança

- Orquestrador aborta se o destino não for exatamente a instância/diretório aprovados. Nomes de bancos devem começar com LAB_; esse prefixo sozinho não basta: conferir também instância e manifesto autorizado.
- Restaurar em outro nome e arquivos novos usando MOVE. Não usar REPLACE no fluxo principal. Banco original permanece intacto.
- Não apagar arquivos, DROP DATABASE, forçar SINGLE_USER ou encerrar conexões automaticamente. Limpeza fica separada, explicitamente revisada, limitada aos nomes e caminhos do laboratório.
- Backups com nomes exclusivos por execução, sem sobrescrever arquivos preexistentes. Paths absolutos verificados antes de qualquer gravação futura.
- SQLCMD deve retornar erro ao processo quando uma verificação falhar; a execução não segue após falha. PowerShell valida códigos de saída e gera manifesto somente quando o conjunto de etapas exigidas passar.
- Logs não devem conter credenciais, nome da estação, usuários reais, caminhos pessoais ou dados de trabalho. Repositório contém scripts/dados sintéticos e evidências sanitizadas, não backups binários grandes nem segredos.

## Cenários e critérios de aceite

| Cenário | Procedimento planejado | Evidência necessária para aprovar |
|---|---|---|
| FULL | Criar marcadores sintéticos; backup FULL com CHECKSUM; restore em outro banco | Log do backup e restore concluídos, banco ONLINE, CHECKDB sem erros e marcadores/contagens comparados |
| FULL + DIFF | Inserir novo marcador após FULL; gerar diferencial; restaurar base e diferencial | Demonstração da base diferencial correta, dados esperados presentes; evidência de execução |
| Cadeia LOG | Definir FULL recovery e iniciar cadeia com backup de dados; registrar transações entre logs | Restore na ordem correta, cadeia documentada, ausência de perda dos marcadores esperados |
| Recuperação pontual | Registrar instantes reais e marcadores antes/depois; STOPAT com cadeia aplicável | Marcador anterior presente e posterior ausente, horário escolhido e precisão explicitados; sem prometer RPO de produção |
| VERIFYONLY | Executar verificação do backup como etapa auxiliar | Sucesso é apenas pré-checagem: não aprova o cenário sem restore real |
| Backup/base incompatível | Apontar deliberadamente para base diferencial ou ordem incorreta em cenário isolado | Erro esperado, processo com saída não zero, fonte intacta e falha registrada |
| Caminho/destino não aprovado | Simular tentativa contra outra instância ou diretório | Abort antes de conectar/escrever; nenhuma modificação no destino |
| Repetição | Executar novamente com nomes exclusivos e novo destino recuperado | Sem sobrescritas e com resultados/manifestos independentes |
| Agent opcional | Criar job exclusivamente no lab após validar execução manual | Evidência de histórico da execução; não altera aceite principal se Agent indisponível |

Não confundir [RESTORE VERIFYONLY](https://learn.microsoft.com/en-us/sql/t-sql/statements/restore-statements-verifyonly-transact-sql) com restore integral. CHECKDB verifica integridade, mas também não substitui conferência lógica dos dados esperados. Comparar marcadores, esquema, contagens e valores determinísticos; checksum simples sozinho não prova identidade de todos os dados.

## Plano de recuperação do próprio laboratório

O cenário conserva a origem e restaura para destino separado. Em falha, parar o fluxo, guardar a evidência sanitizada e diagnosticar; não tentar corrigir bancos externos. Só recriar o destino descartável depois de autorização e conferência de instância, banco e paths. Uma cópia-base do conjunto sintético permite reiniciar sem recuperar dados de produção. Não prometer reversão automática segura para incidentes reais.

## Repositório e evidências propostos

Escolher na Sprint 09 um diretório/repositório de laboratório autorizado, sem obrigar novo serviço. Estrutura mínima sugerida: README de reprodução, especificação, scripts numerados T-SQL, um orquestrador PowerShell, testes de validação, runbook de recuperação, manifesto e logs de execução sanitizados. Nenhuma dessas implementações foi criada nesta sprint.

Manifesto futuro: commit, versão/edição do SQL Server, OS e ferramentas, dados de origem/licença/hash, configuração de recuperação, ordem de backups, comandos/procedimentos, critérios e resultados reais, evidências associadas, tempos medidos e limites. Hostnames e credenciais devem ser omitidos. Registrar duração com relógio monotônico no orquestrador; não reutilizar estimativas como resultados.

Screenshots futuros devem mostrar somente o laboratório real e seus nomes sintéticos. Gráficos só após coleta de dados, com unidade e amostras. Query plans/indexes e tuning ficam fora do primeiro escopo; o modelo de estudo técnico já permite documentá-los posteriormente.

## Backlog Sprint 09 e dependências

1. **S09-01 — Aprovação do ambiente:** proprietário confirma instância nova, diretórios e dados. Aceite: manifesto de autorização e inventário sem conexão corporativa. Bloqueia as demais tarefas de execução.
2. **S09-02 — Provisionamento local:** instalar/configurar edição e ferramentas compatíveis, sem cobrança. Aceite: versões e permissões verificadas; SQLEXPRESS existente preservado.
3. **S09-03 — Dataset reproduzível:** criar/importar dados sintéticos aprovados. Aceite: origem/licença, esquema e marcadores documentados.
4. **S09-04 — FULL e restore:** implementar primeiro fluxo e verificações. Depende 02/03. Aceite: ONLINE, CHECKDB e comparação lógica após restore em outro banco.
5. **S09-05 — DIFF e LOG/STOPAT:** ampliar cenários após FULL aprovado. Aceite: cadeia, ponto temporal e falhas esperadas documentados.
6. **S09-06 — Orquestração e testes negativos:** acrescentar PowerShell, guards e códigos de saída. Aceite: destinos inválidos abortam antes da escrita, repetição não sobrescreve artefatos.
7. **S09-07 — Evidências e revisão:** executar, sanitizar logs/capturas, medir tempos, revisar runbook e reprodução do zero. Sem execução, estudo continua em desenvolvimento.
8. **S09-08 — Integração editorial:** após aprovação técnica e do proprietário, associar fonte e evidências ao TechnicalCaseStudy. Só então considerar lab-validated; aprovação para publicação continua separada. Nenhuma promoção automática à Main.

**Definição de pronto:** recuperação executada, critérios rastreáveis passando, reprodução documentada, dados não sensíveis, revisão editorial e limites explícitos. Um README ou execução apenas de VERIFYONLY não satisfaz o aceite.
