import { cn } from '@/lib/utils'
import Link from 'next/link'
import { ButtonHTMLAttributes, AnchorHTMLAttributes, forwardRef } from 'react'

type BaseProps = {
  variant?: 'primary' | 'secondary' | 'outline'
  size?: 'sm' | 'md' | 'lg'
}

type ButtonAsButton = BaseProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: never }
type ButtonAsLink = BaseProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }

export type ButtonProps = ButtonAsButton | ButtonAsLink

const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', children, ...props }, ref) => {
    const baseStyles = cn(
      'inline-flex items-center justify-center rounded-lg font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed',
      {
        // Variants
        'bg-accent text-white hover:bg-accent-600 focus:ring-accent-500':
          variant === 'primary',
        'bg-primary text-white hover:bg-primary-800 focus:ring-primary-500':
          variant === 'secondary',
        'border-2 border-primary text-primary hover:bg-primary hover:text-white focus:ring-primary-500':
          variant === 'outline',
        // Sizes
        'px-4 py-2 text-sm': size === 'sm',
        'px-6 py-3 text-base': size === 'md',
        'px-8 py-4 text-lg': size === 'lg',
      },
      className
    )

    if ('href' in props && props.href) {
      const { href, ...linkProps } = props as ButtonAsLink
      return (
        <Link
          ref={ref as any}
          href={href}
          className={baseStyles}
          {...linkProps}
        >
          {children}
        </Link>
      )
    }

    return (
      <button
        ref={ref as any}
        className={baseStyles}
        {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}
      >
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'

export default Button
