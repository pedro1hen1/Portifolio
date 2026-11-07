# ADR-001: manter React, TypeScript e Vite

Status: registro descritivo da decisão vigente, confirmado na organização 09.2C.0.

## Contexto e problema

O portfólio já possui componentes, testes e estilos aprovados nessa stack. A organização do repositório não demanda nova plataforma. Migrar acrescentaria risco visual e trabalho sem um requisito correspondente.

## Decisão

Manter React 19, TypeScript, Vite, CSS nativo, i18next, Embla e Playwright/axe. Versões e resolução de dependências permanecem no manifesto e lockfile. Não adicionar framework CSS, aliases ou biblioteca de arquitetura.

## Alternativas

Next.js, Bootstrap e Tailwind foram excluídos explicitamente pelo escopo das missões. Não houve nova comparação técnica entre frameworks nesta missão; este registro não inventa uma avaliação anterior.

## Consequências

A organização deve ser compatível com o build estático e preservar a suíte existente. Recursos que exigirem servidor ou outras condições precisam de requisito próprio. [Contrato vigente](../../../SPEC.md).
