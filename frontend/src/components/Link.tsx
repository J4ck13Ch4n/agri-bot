import type { MouseEvent, ReactNode } from 'react'
import { navigate } from '../route'

interface Props {
  to: string
  children: ReactNode
  className?: string
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void
  title?: string
}

export function Link({ to, children, className, onClick, title }: Props) {
  function handleClick(e: MouseEvent<HTMLAnchorElement>) {
    if (onClick) onClick(e)
    if (
      !e.defaultPrevented &&
      e.button === 0 &&
      !e.metaKey &&
      !e.ctrlKey &&
      !e.shiftKey &&
      !e.altKey
    ) {
      e.preventDefault()
      navigate(to)
    }
  }

  return (
    <a href={to} className={className} onClick={handleClick} title={title}>
      {children}
    </a>
  )
}
