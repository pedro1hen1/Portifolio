> Documento hist?rico preservado. Para orienta??es vigentes, consulte o [?ndice de documenta??o](../README.md).

﻿# Especificação — Sprint 02

## Incremento da Missão 04 — DataFlow

Implementar exclusivamente em develop uma constelação SVG autoral no Hero, isolada da foto e do título. Movimento por refs e requestAnimationFrame, sem setState por evento, sem loop em repouso e com cleanup de listeners, observer e frames.
Usar composição estática em movimento reduzido, sem acompanhamento do cursor; ocultar o efeito em touch/ponteiro coarse e em larguras abaixo de 768px. Respeitar mudanças dessas condições durante a sessão.
Cards devem destacar hover/foco e manter ação visível com destino real, sem deslocar o alvo. Não instalar Motion ou GSAP quando o protótipo nativo atender aos requisitos medidos.
Registrar baseline e versão final: bundle, LCP/CLS, script, cadência rAF, long tasks, CPU e traces. Validar teclado, foto original, axe, cinco larguras e cleanup. Não alterar Main nem Cloudflare ou executar deploy. Relatório em docs/sprint04.md.

### Base editorial da Missão 03

Tipar a experiência com organização, atuação/cargo, período, atividades, tecnologias e contribuições comprováveis. Mostrar somente o projeto autoral verificável, sem simular empregos.
Estudos de caso separam contexto, solução e participação pessoal; dimensões da imagem vêm do conteúdo e links externos admitem apenas HTTPS.
Nome proposto (Pedro Henrique), assinatura PH., canais e experiências profissionais dependem de autorização. O adendo aprovou exclusivamente a fotografia oficial: integrar o arquivo local, preservar o original e gerar versões WebP/JPEG sem alterações faciais. Não criar assets fictícios ou linkar arquivos ausentes.
Não promover a Main sem confirmação do nome e aprovação do conteúdo. Relatório atual em docs/sprint03.md; a especificação abaixo registra a base visual preservada.

## Escopo

Reformulação Tech Editorial Premium de um portfólio para recrutadores e clientes. Preservar React, TypeScript, Vite e CSS nativo. Sem deploy, credenciais, migração de stack ou dados profissionais inventados.

Posicionamento: Especialista em Banco de Dados e Infraestrutura | Desenvolvimento de Soluções Tecnológicas.

## Contrato visual

- Grafite `#0B0E14`, superfície `#19222E`, borda `#303743`, texto `#F3F4F6`, texto secundário `#9BA6B6` e acento `#54C6C0`.
- Tokens semânticos para cores, fontes e espaçamento. Títulos Manrope variável local; corpo e detalhes com fontes do sistema.
- Hero editorial com CTA de projetos e CTA de experiência. Sem logo genérico de código.
- Fotografia oficial aprovada em moldura 4:5, sem pessoa fictícia, retoque facial ou efeitos sobre o rosto.
- Navegação sempre visível e com quebra de linhas no celular; não há necessidade de menu JavaScript.
- Sobre, linha do tempo com conteúdo verificável, quatro grupos de competências, estudo de caso reutilizável, serviços e contato.
- Campos editoriais pendentes ficam na documentação e não no conteúdo público.

## Conteúdo

A única experiência e o único estudo de caso verificáveis são o desenvolvimento deste site, identificado como projeto autoral em desenvolvimento. Captura da Sprint 01 identificada como tal.
Não publicar iniciativas planejadas sem conteúdo aprovado. Não usar nome, e-mail ou telefone derivados de configurações privadas.
A identidade pessoal e o contato aguardam informação autorizada; não promover a Main se o requisito obrigatório de nome ou iniciais continuar pendente.

## Arquitetura

`src/App.tsx` compõe as seções. Conteúdo tipado em `src/content/portfolio.ts`; componentes de estudo de caso e retrato em `src/components/`. CSS nativo em `src/styles.css`.
Página única com âncoras, sem backend, roteador de caminhos, analytics, cookies de rastreamento ou formulário. Base `/` para o domínio raiz. Assets estáticos locais e CSP restritiva preparada em `public/_headers`.

## Validação

Executar `npm.cmd ci`, `npm.cmd run lint`, `npm.cmd run build` e `npm.cmd test`.
Playwright testa o preview compilado: teclado, foco, links, cinco larguras (320/375/768/1024/1440), redução de movimento, WCAG A/AA com axe e carregamento de assets sob CSP.
Revisar screenshots desktop/mobile e registrar o commit de origem. Não confundir axe com conformidade completa ou preview Vite com execução na Cloudflare.

## Git

Inspecionar e atualizar referências remotas antes do trabalho. Não sobrescrever alterações de terceiros. Implementar, validar e publicar develop; promover por fast-forward para Main somente com os requisitos atendidos e referências remotas esperadas. Não usar force push nem alterar a branch padrão.

## Limites

Não publicar, não configurar serviços externos, não inventar histórico, foto, projetos ou contatos. Preservar noindex no HTML e nos cabeçalhos até aprovação do conteúdo. Noindex não protege acesso.

## Incremento da Missão 05 — Clareza e percepção

Contrato detalhado e matriz heurística em [Sprint 05](../sprint05.md). Hero com especialidade concreta, no máximo dois CTAs reais, navegação direta à experiência e evidências distintas de alegações profissionais. Identidade/canais só com autorização; ausência não gera botões falsos. Preservar fotografia e noindex.
DataFlow com contraste e amplitude moderados (20×10), convite contextual, mesmo controller nativo e sem loop em repouso. Reveal apenas da imagem do projeto (6px), mantendo alvo do link estável. Reduced motion/touch e cleanup continuam obrigatórios. Registrar vídeo real com entrada, movimento, repouso, card e Tab, comparando CPU/LCP/CLS à Sprint 04. Implementar/publicar apenas develop; não alterar Main ou Cloudflare.

## Incremento da Missão 06

Contrato inicial e decisões finais em [Sprint 06](../sprint06.md). React/TypeScript/Vite/CSS nativo preservados; sem Bootstrap, Tailwind, migração ou deploy. Implementação apenas develop.
Hero com fotografia original 4:5 e faixa transversal Minha atuação / Areas of Expertise, disponível estaticamente em touch/reduced motion. Dois CTAs reais e navegação acessível. i18next/react-i18next com PT-BR inicial, EN americano, recursos locais, persistência opcional, lang/metadados atualizados. Sistema/Claro/Escuro em tokens semânticos; bootstrap externo antes de CSS/React, compatível com CSP existente.
Carrossel Scroll Snap sem autoplay, um projeto por vez, indicador/setas/teclado/swipe, conteúdo inativo inert. Casos Portfólio, Obsidian e Jarvis somente após consulta real às branches/READMEs, sem código privado público nem funcionalidades futuras anunciadas como prontas. Aprovação visual, editorial e promoção à Main são etapas separadas.
Validar npm ci/lint/build/test, seis larguras, quatro combinações idioma/tema, três slides, foto, CSP, preferências, gestos e desempenho. Gravar screenshots/vídeo reais e registrar commit/ambiente. Limites da emulação touch e pendências de conteúdo devem constar no relatório.
