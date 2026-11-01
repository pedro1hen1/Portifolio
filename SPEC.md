# Fundação do portfólio

## Escopo autorizado

Site público em português, destinado a recrutadores de TI e potenciais clientes.
Posicionamento fornecido: Especialista em Banco de Dados e Infraestrutura | Desenvolvimento de Soluções Tecnológicas.
Implementação autorizada após o relatório da Missão 00. Git será inicializado depois do código, com Main e develop.

## Arquitetura

React, TypeScript estrito, Vite e CSS nativo. Conteúdo local tipado; página única, sem backend, formulário, rastreamento ou fontes externas.
O projeto é independente de Sites e não inclui deploy. Versões exatas e dependências transitivas são registradas no lockfile.
Sem SSR: reavaliar pré-renderização se SEO se tornar prioridade.

## Contrato visual

Hierarquia editorial: apresentação, sobre, competências, serviços, projetos, contato.
Fundo claro e texto escuro; azul principal e painel técnico escuro. Tipografia do sistema.
Ação principal: explorar competências; ação secundária: acessar a seção de contato.
Navegação visível que quebra linhas em telas pequenas, sem menu que dependa de JavaScript.
Estados pendentes de projetos e contato explícitos. Sem métricas, depoimentos, foto ou currículo fictícios.
Responsividade a partir de 320px, foco visível, link de salto e movimento reduzido.

## Critérios de aceite

- Uma única h1 e seções semânticas identificadas.
- Competências limitadas às informadas pelo usuário.
- Links internos válidos e navegação por teclado funcional.
- Sem contatos inventados, segredos ou dados corporativos.
- Sem rolagem horizontal em 320, 768, 1024 e 1440px.
- Nenhuma violação automatizada WCAG A/AA nas regras executadas pelo axe.
- Build, lint e testes concluídos.

## Verificação

`npm.cmd run build`, `npm.cmd run lint`, `npm.cmd test`.
Testes de integração em Chromium com Playwright e axe, próximos do fluxo real.
CSS com tokens semânticos, componentes em PascalCase, conteúdo separado em TypeScript.
Não adicionar testes unitários sem lógica própria que justifique essa camada.

## Limites e pendências

Nome público, biografia, experiências, projetos, certificações, currículo, contato e domínio aguardam confirmação.
Manter noindex até revisão; isso não é controle de acesso.
Não publicar o site nem configurar domínio nesta etapa.
Não coletar ou incluir informações privadas obtidas da configuração Git no conteúdo do site.
