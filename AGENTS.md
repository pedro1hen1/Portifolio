# Orientações do projeto

- Consulte README e o guia de conteúdo antes de alterar a aplicação. Preserve arquivos locais e não use reset destrutivo ou force push.
- Use `npm ci`, `npm run lint`, `npm run build`, `npm test` e `npm run check:docs`. O Playwright testa o build compilado na porta 4173.
- Preserve idiomas, temas, navegação por teclado e toque, foco, contraste, movimento reduzido e responsividade. Mantenha a ordem dos estilos `site.css` e `editorial.css`.
- Atualize conteúdo e traduções juntos. Não inclua credenciais, documentos internos ou dados corporativos não autorizados em `src` ou `public`; filtros de interface não protegem dados distribuídos.
- Preserve o currículo e `noindex` salvo instrução explícita. Evite dependências e abstrações sem necessidade.
- Use commits pequenos com prefixos `feat`, `fix`, `refactor`, `docs`, `test` ou `chore`. Não publique nem altere `Main` ou `develop` sem autorização explícita.
