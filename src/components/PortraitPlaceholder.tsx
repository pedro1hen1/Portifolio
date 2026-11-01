export function PortraitPlaceholder() {
  return (
    <figure className="portrait" aria-label="Espaço reservado para fotografia profissional">
      <div className="portrait-grid" aria-hidden="true" />
      <div className="portrait-topline"><span>Perspectiva técnica</span><span aria-hidden="true">01 / PESSOAL</span></div>
      <div className="portrait-composition" aria-hidden="true">
        <span className="orbit orbit-one" /><span className="orbit orbit-two" />
        <span className="portrait-type">Dados.<br />Infra.<br /><em>Soluções.</em></span>
        <span className="coordinate">DADOS × INFRAESTRUTURA</span>
      </div>
      <figcaption><span>Espaço para retrato profissional</span><span aria-hidden="true">↗</span></figcaption>
    </figure>
  )
}
