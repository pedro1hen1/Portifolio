# Conteúdo, traduções e aprovação

Os dados abaixo são incorporados à aplicação. Filtros de visibilidade controlam o que é renderizado, mas não tornam os módulos privados: dados de `src` podem entrar no JavaScript distribuído, e tudo em `public` é copiado para o build.

| Informação | Fonte |
| --- | --- |
| Marca e canais aprovados | [portfolio.ts](../../src/content/portfolio.ts) |
| Experiências profissionais PT/EN | [experience.ts](../../src/content/experience.ts) |
| Formação e estado editorial | [education.ts](../../src/content/education.ts) |
| Projetos autorais, competências, serviços e textos da UI | [pt-BR.json](../../src/locales/pt-BR.json) e [en-US.json](../../src/locales/en-US.json) |
| Estudos técnicos e critérios de evidência | [technicalProjects.ts](../../src/content/technicalProjects.ts) |

## Adicionar um projeto autoral

1. Atualize `content.projects` nos dois catálogos, com o mesmo ID estável e posição.
2. Preencha nome, resumo, contexto, solução, tecnologias e status conforme `CaseStudy`. Inclua contribuição somente quando estiver confirmada; caso contrário, deixe-a ausente e registre a pendência editorial. Não transforme uma descrição do aplicativo em autoria individual confirmada.
3. Use imagem real com origem, dimensões e legenda. Uma ilustração deve ser identificada como conceitual. Preserve URLs públicas existentes quando atualizar o asset.
4. Adicione links somente para destinos reais. O contrato atual de links de projeto aceita HTTPS; não é um formulário de entrada arbitrária.
5. Verifique seleção, setas, arraste, swipe, detalhes, idioma, imagens e foco. A quantidade/ordem atual de três projetos tem expectativas explícitas na suíte e deve ser atualizada deliberadamente se o escopo mudar.

## Experiência e formação

Mantenha o mesmo ID entre idiomas para preservar estado de expansão. Organização, cargo oficial, período e responsabilidades devem ser autorizados. O marcador `current` destaca a posição atual, mas não abre automaticamente o disclosure.

Graduação, pós-graduação, certificação, treinamento e estudo são categorias distintas. `editorialState: pending` não é exibido; ausência de conclusão não significa curso concluído. AZ-104 é preparação. Não atribua certificação Microsoft por inferência.

## Evidência técnica

Um laboratório planejado permanece separado do histórico profissional. `isPublicTechnicalCase` exige aprovação, visibilidade e fonte; resultados ou estado validado também precisam de evidências de execução e checks. Um README e `RESTORE VERIFYONLY` isolado não comprovam restauração integral.

Os planos atualmente no código são propostas públicas não sensíveis. Informações corporativas, nomes de servidores/bancos, credenciais e documentos privados nunca devem ser adicionados para depois serem “ocultados” por flags. Use material local fora de `src`/`public` e não o versione.

## Contato e currículo

LinkedIn é o único canal autorizado. O PDF é um download secundário, não um canal adicional. Não criar botão sem arquivo nem alterar o documento por uma revisão de texto do site. Power Automate foi retirado da UI na 09.2B, mas permanece no PDF; essa divergência aguarda instrução documental específica.

## Traduções

Preserve nomes oficiais e a mesma informação factual. O teste verifica paridade de chaves; a revisão humana verifica significado. PT-BR é o padrão e EN usa `en-US`. As duas opções da SPA não são páginas indexáveis separadas. [ADR de conteúdo e publicação editorial](../architecture/adr/003-conteudo-e-i18n.md).
