# Promoção seletiva para produção

`develop` mantém instruções, especificações e decisões internas. A árvore de `Main` contém a aplicação, testes, recursos públicos, configurações e README. Não integre `develop` integralmente à `Main`.

1. Atualize as referências remotas e confira as alterações locais. Crie uma branch de release a partir da `Main` remota atual.
2. Transfira somente alterações de aplicação, recursos públicos, testes e configurações aprovadas. Revise cada diff, inclusive remoções, e mantenha os commits e a documentação interna de `develop` intactos. Resolva conflitos individualmente.
3. Antes de publicar, execute `npm ci`, lint, build, testes e verificação de links. Inspecione o conteúdo público e preserve `noindex`.
4. Após criar o commit da candidata, execute o verificador de árvore do projeto contra a SHA candidata: `node scripts/check-production-tree.mjs <sha>`. Ele falha se encontrar instruções de agentes, especificações, documentação interna ou evidências de revisão na árvore. Confirme também manualmente o diff completo e os recursos públicos.
5. Obtenha aprovação para a candidata. Confira novamente a `Main` remota e promova somente o commit validado sem force push. Confirme o deployment da Cloudflare e teste o domínio público.

Não copie segredos, documentos corporativos ou dados não autorizados para a candidata. Um arquivo omitido da interface ainda pode ser incluído no build.
