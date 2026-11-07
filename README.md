# Portfólio de Pedro Silva

Portfólio profissional com foco em SQL Server e infraestrutura Microsoft. Reúne trajetória, formação, projetos autorais e contato pelo LinkedIn, em português e inglês. A interface usa a composição A Editorial, temas Sistema/Claro/Escuro e recursos de teclado e movimento reduzido.

A produção está em <https://pedro-henrique-portfolio.pages.dev/>. Esta branch prepara a candidata V1.0 local; ela ainda não foi promovida à produção.

## Executar

Use Node.js 24, conforme [.node-version](.node-version), e npm. No PowerShell, os executáveis `.cmd` evitam conflitos com a política de scripts.

```powershell
npm.cmd ci
npm.cmd run dev
```

[Primeiros passos](docs/development/getting-started.md) explica builds, prévias e portas. React 19, TypeScript e Vite compõem a aplicação; CSS nativo define os estilos, i18next gerencia traduções e Embla controla o Spotlight. Playwright e axe verificam o build compilado. As versões exatas ficam em [package.json](package.json) e [package-lock.json](package-lock.json).

## Validar

```powershell
npm.cmd run lint
npm.cmd run build
npm.cmd test
npm.cmd run build:lab
npm.cmd run test:lab
npm.cmd run check:docs
```

Os testes normais usam a porta 4173; os do Lab usam 4174. Ambos iniciam seus próprios servidores. Consulte o [guia de testes](docs/development/testing.md) para instalar o navegador quando necessário, executar casos isolados e interpretar evidências.

## Organização

| Caminho | Responsabilidade |
| --- | --- |
| [src/App.tsx](src/App.tsx) | Composição da página |
| [src/components](src/components) | Seções e elementos compartilhados |
| [src/content](src/content) e [src/locales](src/locales) | Conteúdo aprovado, tipos e traduções |
| [src/styles](src/styles) | Tokens, estilos base e composição editorial estável |
| [src/experiments/motion-lab](src/experiments/motion-lab) | Paletas e efeitos opcionais de revisão |
| [public](public) | Assets servidos pelo site, incluindo o currículo autorizado |
| [e2e](e2e) | Testes funcionais e de acessibilidade |
| [docs](docs/README.md) | Guias, decisões, relatórios e índices históricos |

Para adicionar um projeto ou atualizar uma experiência, siga o [guia de conteúdo](docs/development/content-guide.md). A [visão de arquitetura](docs/architecture/overview.md) explica os fluxos; os [ADRs](docs/architecture/adr) registram suas restrições e consequências.

## Motion Lab

```powershell
npm.cmd run build:lab
npm.cmd run preview:lab -- --port 4202 --strictPort
```

O painel histórico permite comparar variantes em um build explícito `motion-lab`. A candidata normal já usa Modern Tech no tema claro e não carrega o painel ou seus parâmetros. O histórico do laboratório permanece disponível; sua saída não é a candidata de publicação. [Decisão de isolamento](docs/architecture/adr/004-motion-lab.md) e [consolidação V1](docs/architecture/adr/006-consolidacao-v1.md).

## Contribuir e publicar

Use commits pequenos com prefixos `feat`, `fix`, `refactor`, `docs`, `test` ou `chore`. As regras estão em [contribuição](docs/development/contributing.md) e [fluxo Git](docs/development/git-workflow.md).

Cloudflare Pages publica a branch `Main`; `develop` é a base estável de desenvolvimento. Push, integração e deploy exigem autorização para a tarefa e validação da candidata. Preserve `noindex, nofollow` até decisão específica. Não coloque dados privados em `src` ou `public`, mesmo com um campo `approved: false`.

O [índice histórico](docs/archive/README.md) preserva relatórios, medições e capturas. Eles descrevem versões anteriores; não devem ser usados como instruções atuais. A [especificação vigente](SPEC.md) delimita o comportamento que a manutenção deve preservar.

Manrope é servida localmente sob [licença OFL](public/fonts/OFL-Manrope.txt). O [manifesto do retrato](assets/originals/portrait-manifest.json) permite verificar que a imagem aprovada não foi alterada.
