# Fluxo Git e publicação

## Branches e worktrees

`Main` (M maiúsculo) é a branch de produção. `develop` guarda a base estável de desenvolvimento. Experimentos ficam em branches/worktrees próprias; a manutenção 09.2C.0 continua sobre `experiment/ux-harmonization-09-2a`, sem partir novamente da Main.

Antes de trabalhar, confira `git status --short`, `git worktree list` e o HEAD da worktree. Inspecione referências remotas antes de integrar ou publicar. Não descarte alterações de outra tarefa e não crie uma segunda branch chamada `main`.

## Commits

Use assunto curto em português, com um dos prefixos:

| Tipo | Uso |
| --- | --- |
| `feat:` | Funcionalidade |
| `fix:` | Correção de comportamento |
| `refactor:` | Reorganização sem mudança funcional |
| `docs:` | Documentação |
| `test:` | Cobertura e testes |
| `chore:` | Manutenção e ferramentas |

Exemplos: `refactor: separa estilos estaveis e modulos experimentais`, `docs: atualiza arquitetura e fluxo de publicacao`.

Separe movimentos mecânicos, mudanças funcionais e reescrita editorial quando forem grupos independentes. O corpo do commit pode explicar contexto, motivo e consequência. Não reescreva commits anteriores nem use amend/rebase destrutivo/force push sem autorização.

## Publicação

A integração Git com Cloudflare Pages já foi usada na release 09.1. A referência de produção confirmada é `8aac04bbe82def70f612b03cb6c932c88cba8ee1`; consulte o [índice de releases](../releases/README.md) e confirme o estado atual antes de outra promoção.

| Configuração da aplicação | Valor |
| --- | --- |
| Repositório | `pedro1hen1/Portifolio` |
| Branch de produção | `Main` |
| Comando de build | `npm run build` |
| Saída | `dist` |
| Domínio gratuito | <https://pedro-henrique-portfolio.pages.dev/> |

O site estático não precisa de Worker, binding ou segredo para funcionar. O preview Vite não reproduz os cabeçalhos do edge. Confira `public/_headers`, navegação, conteúdo e PDF no domínio após um deployment autorizado.

Quando houver autorização explícita de publicação:

1. Confirme as referências remotas, o diff exato e o conteúdo autorizado da candidata.
2. Valide os builds normais, testes e revisão visual. Nunca publique `dist-motion-lab` como saída estável.
3. Integre somente o conjunto aprovado à develop e depois à Main, sem sobrescrever trabalho ou usar force push.
4. Acompanhe o deployment real da Cloudflare, confira SHA/status e faça smoke test do domínio. Push não comprova deploy concluído.

Branches experimentais podem disparar previews dependendo da configuração remota. Verifique essa configuração antes de qualquer push autorizado; repositório privado e `noindex` não protegem um URL público. Nesta missão não há push, merge ou deploy.

Mantenha `noindex, nofollow` e o domínio gratuito até decisão específica. Não versionar tokens, credenciais ou configurações pessoais. [ADR de publicação](../architecture/adr/005-publicacao.md).
