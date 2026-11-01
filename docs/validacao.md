# Validação da fundação

Executada em 1 de novembro de 2026, Windows x64, Node.js 24.20.0 e npm 11.19.0.

## Resultados

- TypeScript e build Vite: aprovados. JavaScript comprimido com gzip: aproximadamente 71 kB.
- ESLint: aprovado.
- Playwright/Chromium: três testes aprovados.
- Navegação por teclado: link de salto e foco no conteúdo aprovados.
- Navegação e ausência de rolagem horizontal: 320, 768, 1024 e 1440px.
- axe: nenhuma violação nas regras WCAG A/AA executadas.
- Inspeção visual: capturas desktop e mobile revisadas localmente.
- HTTP da prévia: 200; sem erros de console ou âncoras internas inexistentes.
- Auditoria de dependências de produção: nenhum alerta.

O primeiro teste falhou na página provisória antes da implementação. Após a implementação, um seletor de SQL Server foi restringido à seção de competências porque o termo aparece legitimamente em outras seções.

## Dependências de desenvolvimento

A auditoria completa encontrou 12 alertas moderados, derivados de um único advisory de minimatch na cadeia ESLint/TypeScript ESLint.
O npm não ofereceu correção compatível para toda a cadeia. Não foi aplicado override de versão principal nem downgrade arbitrário.

Referência: [GHSA-g3hv-75wg-m249](https://github.com/advisories/GHSA-g3hv-75wg-m249).
A correção indicada pelo advisory é minimatch 11.0.1. O problema envolve consumo excessivo de recursos ao processar padrões glob controlados por terceiros.
Essas ferramentas não integram o bundle do site; a limitação permanece no ambiente de desenvolvimento. Não executar lint com configuração ou padrões glob não confiáveis.
Reavaliar as atualizações compatíveis do ESLint e TypeScript ESLint antes de integrar código de terceiros ou criar CI que processe entradas externas.

## Limites

Não foram medidos Core Web Vitals em tráfego real, nem realizados testes manuais com leitor de tela, Firefox ou Safari.
O site ainda não está pronto para divulgação: identidade, projetos e contato permanecem pendentes.
Não houve deploy, configuração de domínio ou liberação para indexação.
