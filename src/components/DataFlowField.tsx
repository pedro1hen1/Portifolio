import { useEffect, useRef } from 'react'
import { attachDataFlowMotion } from './attachDataFlowMotion'

export function DataFlowField() {
  const field = useRef<SVGSVGElement>(null)
  useEffect(() => {
    if (field.current) return attachDataFlowMotion(field.current)
  }, [])

  return (
    <svg ref={field} className="dataflow-field" data-flow-motion="" viewBox="0 0 520 112" width="520" height="112" aria-hidden="true" focusable="false">
      <text className="dataflow-caption" x="20" y="12">DATAFLOW / CAMADAS CONECTADAS</text>
      <g>
        <path className="dataflow-connection" d="M36 44 166 60 308 36 456 56 M166 60 228 24 308 36 M308 36 378 82 456 56" />
        <g className="dataflow-nodes">
          <circle cx="36" cy="44" r="3" /><circle cx="166" cy="60" r="3" />
          <circle cx="308" cy="36" r="3" /><circle cx="456" cy="56" r="3" />
          <circle className="dataflow-satellite" cx="228" cy="24" r="2" /><circle className="dataflow-satellite" cx="378" cy="82" r="2" />
        </g>
        <g className="dataflow-labels" textAnchor="middle">
          <text x="36" y="104">DADOS</text><text x="166" y="104">INFRA</text>
          <text x="308" y="104">APLICAÇÕES</text><text x="456" y="104">INTEGRAÇÕES</text>
        </g>
      </g>
    </svg>
  )
}
