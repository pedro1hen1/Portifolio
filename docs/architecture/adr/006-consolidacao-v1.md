# ADR-006: Modern Tech e mapa integrado na candidata V1

Status: implementado localmente para avaliação da candidata; sem autorização de publicação.

## Contexto e problema

O proprietário aprovou a paleta Modern Tech. Na versão experimental, o gradiente do Hero ocupava apenas o container central, deixando margens com outro fundo. O mapa e os quatro grupos de ferramentas tinham relação indireta e estado visual separado.

## Decisão

Aplicar tokens Modern Tech ao tema claro padrão. O gradiente passa à superfície introdutória de largura total. As quatro áreas e suas ferramentas são renderizadas juntas por AreasOfExpertise e compartilham preview, foco e seleção persistente. Os controles usam `aria-controls`, e `aria-pressed` continua limitado à seleção.

A geometria é armazenada enquanto válida, com invalidação por ResizeObserver, mudança de idioma e saída. Em navegadores sem ResizeObserver, a geometria é medida a cada movimento. Reduced motion preserva os estados sem depender de animação.

Os movimentos discretos já avaliados são incorporados sem importar o módulo do Lab ou alterar transições do Spotlight. O Lab continua disponível somente no build histórico explícito, conforme o ADR 004; não é carregado pelo build normal.

## Alternativas e consequências

Manter links entre seções exigiria navegação para perceber a correspondência. Duplicar estado nos cards poderia criar divergência visual. O componente único reduz esses riscos, mas requer manter a ordem das quatro áreas sincronizada com as quatro capacidades nos catálogos.

O escuro, conteúdo profissional e PDF permanecem. O build normal e a candidata ainda exigem revisão visual e autorização posterior para promoção. Métricas e limitações ficam no relatório da release, sem atribuir ganhos a partir de poucas amostras.
