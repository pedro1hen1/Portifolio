import type { ComponentProps } from 'react'

type Props = ({ href: string } & ComponentProps<'a'>) | ({ href?: never } & ComponentProps<'button'>)
export function Button(props: Props) {
  if (props.href !== undefined) return <a {...props as ComponentProps<'a'>} className={`button ${props.className ?? ''}`} />
  return <button type="button" {...props as ComponentProps<'button'>} className={`button ${props.className ?? ''}`} />
}
