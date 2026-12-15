import React from 'react'
import Link from 'next/link'
import styles from './button.module.scss'

type Props = {
  children: React.ReactNode
  href?: string
  variant?: 'light' | 'primary'
  size?: 'sm' | 'md' | 'lg'
  block?: boolean
  className?: string
  onClick?: React.MouseEventHandler<HTMLElement>
  type?: 'button' | 'submit'
}

/** The one button of the site: hard shadow + press-in hover. Renders a link when `href` is given. */
const Button = ({
  children,
  href,
  variant = 'light',
  size = 'md',
  block = false,
  className = '',
  onClick,
  type = 'button',
}: Props) => {
  const cls = [styles.btn, styles[variant], styles[size], block ? styles.block : '', className]
    .filter(Boolean)
    .join(' ')

  if (href) {
    return (
      <Link href={href} prefetch={false} className={cls} onClick={onClick}>
        {children}
      </Link>
    )
  }
  return (
    <button type={type} className={cls} onClick={onClick}>
      {children}
    </button>
  )
}

export default Button
