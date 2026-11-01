# Portfólio profissional

Fundação de um portfólio de Banco de Dados, Infraestrutura Microsoft, Automação, Aplicações Web e Soluções Empresariais.

## Desenvolvimento

Requer Node.js 24 e npm. No PowerShell com política restrita, use `npm.cmd`.

```powershell
npm.cmd ci
npm.cmd run dev
```

## Verificação

```powershell
npx.cmd playwright install chromium
npm.cmd run lint
npm.cmd run build
npm.cmd test
```

O teste inicia seu próprio servidor local na porta 4173. Para inspecionar o build:

```powershell
npm.cmd run preview
```

## Organização

- [Aplicação](./src/App.tsx): estrutura e seções da página.
- [Conteúdo](./src/content/portfolio.ts): competências e áreas de serviço fornecidas.
- [Estilos](./src/styles.css): tokens, layout e responsividade.
- [Testes](./e2e/portfolio.spec.ts): navegação, teclado, responsividade e axe.
- [Especificação](./SPEC.md): escopo, decisões e critérios de aceite.

## Conteúdo antes da publicação

Confirmar nome público, resumo profissional, experiências, formação, certificações, projetos divulgáveis, links e contato.
O site informa as pendências sem inventar resultados ou credenciais. Serviços são áreas propostas, a confirmar.
Revisar título, descrição e metadados sociais. Definir domínio antes de acrescentar URL canônica e imagem social.
Remover a meta robots `noindex, nofollow` somente após aprovação do conteúdo. Ela não restringe acesso a um site publicado.

## Git

- `Main`: base estável (nome com M maiúsculo, conforme solicitado).
- `develop`: trabalho de desenvolvimento.

As duas branches começam no mesmo commit. Faça as próximas alterações em develop e integre em Main após validação.
Não criar também `main`: diferenças apenas de maiúsculas causam problemas em sistemas de arquivos Windows.

## Publicação futura

O build produz `dist/` e usa caminhos relativos. Não há backend ou deploy configurado.
Na hospedagem, definir HTTPS e cabeçalhos de segurança compatíveis com o provedor.
React renderiza o conteúdo no navegador; avaliar pré-renderização para SEO.
Não há analytics, cookies de rastreamento ou envio de formulários.
Auditorias automáticas não substituem revisão com leitor de tela nem testes em outros navegadores.
