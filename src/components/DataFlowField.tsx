import { useEffect, useRef } from 'react'
import { attachDataFlowMotion } from './attachDataFlowMotion'

export function DataFlowField() {
  const field = useRef<SVGSVGElement>(null)
  useEffect(() => {
    if (field.current) return attachDataFlowMotion(field.current)
  }, [])
  return <svg ref={field} className="dataflow-field" data-flow-motion="" viewBox="0 0 520 128" width="520" height="128" aria-hidden="true" focusable="false">
    <path className="dataflow-connection" d="M40 24 260 64 480 24 M40 104 260 64 480 104" />
    <g className="dataflow-nodes"><circle cx="40" cy="24" r="4" /><circle cx="480" cy="24" r="4" /><circle cx="40" cy="104" r="4" /><circle cx="480" cy="104" r="4" /><circle cx="260" cy="64" r="6" /></g>
  </svg>
}
