# ADR-005: promoção explícita para Cloudflare Pages

Status: registro do fluxo usado na release 09.1; sem publicação nesta missão.

## Contexto e problema

A branch experimental contém propostas que não foram todas aprovadas para produção. Um merge indiscriminado pode publicar controles, conteúdo ou efeitos ainda em avaliação. Um repositório privado não garante que um preview Pages seja privado.

## Decisão

Manter `develop` como base estável e `Main` como branch de produção, com promoção apenas do conjunto autorizado e validado. Cloudflare recebe o build normal `dist`. O domínio gratuito e `noindex, nofollow` permanecem até decisão específica.

Verificar referências, diff, conteúdo, testes e revisão visual antes da integração. Após publicação autorizada, conferir status real do deployment, SHA e comportamento no domínio; push não é evidência suficiente de sucesso.

## Alternativas

Merge automático de toda a experimental e force push foram excluídos pelas instruções do proprietário. Não houve avaliação de outra hospedagem nesta missão.

## Consequências

As branches experimentais podem evoluir sem mudar produção. É necessário conferir a configuração de previews antes de um push autorizado. Não há segredos em arquivos versionados nem permissão de deploy implícita nos scripts de build. O [runbook](../../development/git-workflow.md) concentra comandos e configurações para evitar duplicação.
