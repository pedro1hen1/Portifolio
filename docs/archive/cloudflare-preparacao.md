> Documento hist?rico preservado. Para orienta??es vigentes, consulte o [?ndice de documenta??o](../README.md).

﻿# Preparação para Cloudflare Pages

Esta é uma preparação local. Nenhum projeto, domínio, credencial ou deployment foi criado na Cloudflare.

## Configuração a usar quando a publicação for autorizada

| Campo | Valor |
| --- | --- |
| Repositório GitHub | `pedro1hen1/Portifolio` (privado) |
| Branch de produção | `Main` (M maiúsculo) |
| Diretório raiz | Raiz do repositório |
| Build command | `npm run build` |
| Output directory | `dist` |
| Node.js | `24.20.0`, fixado em `.node-version` |
| Instalação local reproduzível | `npm.cmd ci` |

O build é uma aplicação React/Vite estática. Não exige adapter, Worker, Function, binding ou variável secreta.

## Conexão futura pelo painel

1. Após aprovação do conteúdo e da versão em Main, acessar Workers & Pages e escolher criação de um projeto Pages com integração Git.
2. Autorizar o acesso do aplicativo GitHub da Cloudflare somente ao repositório necessário, se desejado.
3. Selecionar `pedro1hen1/Portifolio` e a branch de produção `Main`.
4. Preencher o build e a saída conforme a tabela. Usar uma imagem de build que leia `.node-version`; alternativamente, definir `NODE_VERSION=24.20.0` na configuração do build.
5. Revisar os controles de branches de preview. Um repositório privado não torna os URLs Pages privados; desabilitar previews automáticos ou configurar acesso quando necessário, em uma ação futura autorizada.
6. Somente salvar e iniciar o deployment após decidir publicar. Essa ação efetivamente publica o site e não faz parte desta sprint.
7. No deployment, conferir SHA, assets, fontes locais, favicon, navegação, política CSP e cabeçalhos nas respostas HTTP. Domínio personalizado fica para uma decisão separada.

Não é necessário alterar a branch padrão do GitHub. Não criar `main` nem adicionar tokens ao código.

## Rotas e assets

- O site usa `/` e âncoras como `/#projetos`; não há roteador de caminhos nem rotas de servidor.
- Vite usa base `/`, apropriada para o domínio raiz no Pages.
- `public/` é copiado para `dist/`; JavaScript e CSS recebem nomes com hash em `dist/assets/`.
- Não há `_redirects` ou catch-all manual. Sem um `404.html` no topo, Pages aplica o comportamento padrão de SPA para caminhos desconhecidos. Se surgirem rotas reais ou a necessidade de 404 estrito, definir essa política antes de expandir o site.
- O preview local (`npm.cmd run preview`) verifica o build compilado; não emula o edge do Pages.

## Segurança

O arquivo [public/_headers](../../public/_headers) prepara cabeçalhos para as respostas estáticas:

- CSP restrita a recursos da mesma origem, sem scripts/estilos inline e sem frames, objetos ou formulários.
- `X-Content-Type-Options: nosniff` e `X-Frame-Options: DENY`.
- Referrer policy e bloqueio de câmera, microfone e localização.
- `X-Robots-Tag: noindex, nofollow`, além da meta robots no HTML.

A política CSP foi aplicada pelo teste à resposta HTML do preview para verificar compatibilidade com os recursos reais. Vite não interpreta `_headers`; a aplicação automática dos cabeçalhos deve ser conferida na Cloudflare após um deployment autorizado.

Não foi acrescentado HSTS com `includeSubDomains`/preload sem conhecer o domínio e seus subdomínios. Não há analytics nem dependências de rede de terceiros na página. Se futuramente forem adicionados formulários, serviços externos, Functions ou analytics, revisar a política em vez de liberar origens genericamente.

## SEO e aprovação de conteúdo

Título, descrição, idioma, tema, Open Graph e favicon estão definidos. URL canônica, `og:url` e imagem social absoluta dependem do domínio real; nome e metadados pessoais dependem de autorização.

**`noindex, nofollow` não protege o acesso público.** Não publicar conteúdo confidencial. Remover a diretiva do HTML e de `_headers` somente após aprovação. Aplicações React renderizadas no navegador têm limitações de indexação; avaliar pré-renderização quando SEO passar a ser prioridade, sem migrar a stack nesta sprint.

## Fontes consultadas

- [React no Pages](https://developers.cloudflare.com/pages/framework-guides/deploy-a-react-site/)
- [Versões do ambiente de build](https://developers.cloudflare.com/pages/configuration/build-image/)
- [Cabeçalhos de assets estáticos](https://developers.cloudflare.com/pages/configuration/headers/)
- [Rotas e comportamento de SPA](https://developers.cloudflare.com/pages/configuration/serving-pages/)

Documentação consultada em 01/11/2026. A conexão e a publicação permanecem ações futuras.
