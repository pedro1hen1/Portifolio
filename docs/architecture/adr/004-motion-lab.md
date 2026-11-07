# ADR-004: laboratório opcional no mesmo aplicativo

Status: gate existente preservado; localização explicitada na 09.2C.0.

## Contexto e problema

Paletas e efeitos precisam de comparação local sem publicar controles de revisão. Duplicar a página criaria duas versões de conteúdo, componentes e correções. Verificar apenas localhost não impediria distribuição acidental dos módulos.

## Decisão

Compartilhar App e seus componentes. O único import do módulo em `src/experiments/motion-lab` é dinâmico e protegido por `import.meta.env.MODE === 'motion-lab'`. Os estilos opcionais são importados pelo próprio módulo, nunca pelo CSS estável. O build normal elimina esse ramo; testes verificam o resultado.

O painel reserva seu espaço antes de carregar o chunk para evitar deslocamento do Hero. Parâmetros de URL controlam somente a revisão. A seleção/varredura funcional do mapa permanece no componente estável; não depende do painel.

## Alternativas consideradas

- Clonar toda a aplicação duplicaria manutenção e conteúdo.
- Condicionar somente ao hostname manteria o código experimental distribuído.
- A mudança de pasta sozinha não altera o grafo do build; por isso o gate e seus testes são preservados.

## Consequências

São necessários dois builds e duas configurações de teste. A promoção de uma variante deve copiar apenas tokens/efeito aprovados para o módulo estável, atualizar testes e remover sua dependência do painel. Não promover o diretório experimental inteiro nem publicar `dist-motion-lab` automaticamente. Não foi implementada uma ferramenta de promoção, pois essa decisão continua humana.
