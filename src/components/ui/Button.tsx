import { Link } from 'react-router-dom'
import type { ComponentPropsWithoutRef, ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost' | 'light' | 'outline-light'
type Size = 'sm' | 'md' | 'lg'

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap transition-[background-color,color,border-color,box-shadow,transform] duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60'

const variants: Record<Variant, string> = {
  primary: 'bg-brand text-white shadow-soft hover:bg-brand-dark',
  secondary: 'border border-ink/15 bg-card text-ink hover:border-ink/40',
  ghost: 'text-ink hover:bg-ink/5',
  light: 'bg-white text-ink shadow-soft hover:bg-surface',
  'outline-light': 'border border-white/50 text-white hover:border-white hover:bg-white/10',
}

const sizes: Record<Size, string> = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-6 text-[0.95rem]',
}

export const buttonClass = (variant: Variant = 'primary', size: Size = 'md', extra = '') =>
  [base, variants[variant], sizes[size], extra].filter(Boolean).join(' ')

interface Common {
  variant?: Variant
  size?: Size
  className?: string
  children: ReactNode
}

/** Internal route link styled as a button. */
export function ButtonLink({ to, variant, size, className, children }: Common & { to: string }) {
  return (
    <Link to={to} className={buttonClass(variant, size, className)}>
      {children}
    </Link>
  )
}

/** External / file link styled as a button. */
export function ButtonAnchor({
  variant,
  size,
  className,
  children,
  ...rest
}: Common & Omit<ComponentPropsWithoutRef<'a'>, 'className' | 'children'>) {
  return (
    <a className={buttonClass(variant, size, className)} {...rest}>
      {children}
    </a>
  )
}

export function Button({
  variant,
  size,
  className,
  children,
  type = 'button',
  ...rest
}: Common & Omit<ComponentPropsWithoutRef<'button'>, 'className' | 'children'>) {
  return (
    <button type={type} className={buttonClass(variant, size, className)} {...rest}>
      {children}
    </button>
  )
}
