# Portfólio profissional — Tech Editorial Premium

React + TypeScript + Vite e CSS nativo. Portfólio de Banco de Dados, Infraestrutura Microsoft, Automação, Aplicações Web e Soluções Empresariais.

## Desenvolvimento

Node.js `24.20.0` (arquivo `.node-version`), npm e Chromium para os testes.
No PowerShell com política restrita, usar `npm.cmd` e `npx.cmd`.

```powershell
npm.cmd ci
npm.cmd run dev
```

## Verificação do build real

```powershell
npx.cmd playwright install chromium
npm.cmd run lint
npm.cmd run build
npm.cmd test
```

Os testes iniciam o preview de `dist/` na porta 4173, sem reutilizar um servidor desconhecido. Executar build antes dos testes e não ocupar essa porta.
Para inspeção manual:

```powershell
npm.cmd run preview
```

## Organização

- [Aplicação](./src/App.tsx): composição da página.
- [Estudo de caso](./src/components/CaseStudy.tsx): contexto, solução, participação, tecnologias, status, captura autêntica e links opcionais verificados.
- [Linha do tempo](./src/components/ExperienceTimeline.tsx): organização, atuação, período, tecnologias e contribuições verificáveis.
- [Retrato oficial](./src/components/Portrait.tsx): fotografia aprovada com WebP responsivo e fallback JPEG.
- [Conteúdo](./src/content/portfolio.ts): competências, experiência verificável, projetos e serviços.
- [Estilos](./src/styles.css): tokens, fonte local e layouts adaptativos.
- [Testes](./e2e/portfolio.spec.ts): teclado, foco, axe, cinco larguras, assets e compatibilidade CSP.
- [Especificação](./SPEC.md): escopo atual.
- [Screenshots](./screenshots/README.md): evidências com resolução e commit de origem.
- [Cloudflare](./docs/cloudflare.md): conexão futura, rotas, assets, SEO e segurança.
- [Conteúdo pendente](./docs/conteudo-pendente.md): informações ainda não autorizadas; fora do bundle.
- [Sprint 03](./docs/sprint03.md): implementação parcial, verificações e condições para release candidate.

## Design e fontes

Direção Tech Editorial Premium: grafite, texto claro e acento turquesa. Manrope variável local apenas para títulos; corpo usa fontes do sistema e detalhes técnicos usam monospace do sistema. Sem requisições a Google Fonts durante a visita.
[Licença OFL da Manrope](./public/fonts/OFL-Manrope.txt). O arquivo latino WOFF2 tem aproximadamente 24 kB e `font-display: swap`.
Origem: [Google Fonts / Manrope](https://github.com/google/fonts/tree/main/ofl/manrope); binário distribuído por fonts.gstatic.com.

## Git e publicação

`develop` é a branch de trabalho. `Main`, com M maiúsculo, recebe somente a versão que cumprir os critérios autorizados. Não criar uma branch adicional chamada `main`.

Não há deploy ou credenciais Cloudflare configurados. O build gera `dist/` para hospedagem no domínio raiz. Manter `noindex, nofollow` no HTML e no arquivo de cabeçalhos até aprovação; essa diretiva não impede acesso público.

A auditoria de desenvolvimento continua com alertas moderados, detalhados na [validação da Sprint 02](./docs/sprint02.md). Não aplicar atualizações forçadas para silenciá-los.
