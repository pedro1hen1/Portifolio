# Primeiros passos

Use Node.js 24; a versão registrada está em [`.node-version`](../../.node-version). Instale as dependências do [lockfile](../../package-lock.json) sem atualizá-las:

```powershell
npm.cmd ci
npm.cmd run dev
```

Vite informa o endereço disponível, normalmente `http://127.0.0.1:5173`. O site não precisa de segredo, backend, conta paga ou variável de ambiente para executar localmente. Use uma porta livre e confira a worktree atendida antes de comparar versões.

## Build normal

```powershell
npm.cmd run build
npm.cmd run preview -- --port 4200 --strictPort
```

O build gera `dist`. A prévia usa o código compilado, não o servidor de desenvolvimento. Ela não aplica automaticamente os cabeçalhos de Cloudflare em [`public/_headers`](../../public/_headers).

## Laboratório

```powershell
npm.cmd run build:lab
npm.cmd run preview:lab -- --port 4202 --strictPort
```

Abra `http://127.0.0.1:4202/?palette=tech&micro=1&reveal=1&depth=1` e selecione Claro no site. O painel no topo permite comparar `current`, `pearl` e `tech`, além de microinterações, revelação e profundidade. Os parâmetros restauram a revisão local; não são configurações da produção.

Para desenvolver o laboratório com recarga automática, use `npm.cmd run dev -- --mode motion-lab`. O modo explícito é necessário; o hostname localhost sozinho não libera o módulo. [ADR de isolamento](../architecture/adr/004-motion-lab.md).

Não ocupe 4173/4174 com prévias manuais: as suítes de teste reservam essas portas. Se houver conflito, identifique o processo antes de encerrá-lo; não reutilize um servidor de outra worktree.

Próximo passo: [validar a alteração](testing.md).
