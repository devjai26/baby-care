import type { ButtonHTMLAttributes, ReactNode } from 'react'

import { cn } from './cn'

type ButtonVariant = 'primary' | 'secondary' | 'soft' | 'ghost' | 'danger'
type ButtonSize = 'md' | 'lg'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  children: ReactNode
}

const base =
  'inline-flex select-none items-center justify-center gap-2 rounded-xl font-medium transition duration-200 active:scale-[0.985] disabled:pointer-events-none disabled:opacity-50'

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-white shadow-soft hover:bg-primary-dark',
  secondary: 'border border-line bg-surface text-ink shadow-soft hover:border-primary/35 hover:bg-sage-soft/40',
  soft: 'bg-sage-soft text-primary-dark hover:bg-primary/15',
  ghost: 'text-muted hover:bg-sage-soft/60 hover:text-ink',
  danger: 'bg-urgent-ink text-white shadow-soft hover:bg-urgent-ink/90',
}

const sizes: Record<ButtonSize, string> = {
  md: 'h-11 px-4 text-sm',
  lg: 'h-12 px-5 text-[15px]',
}

export function Button({
  variant = 'primary',
  size = 'md',
  type = 'button',
  className,
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(base, variants[variant], sizes[size], className)}
      {...rest}
    >
      {children}
    </button>
  )
}
