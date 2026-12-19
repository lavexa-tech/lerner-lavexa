import { Link } from 'react-router-dom'
import { Icon } from './Icon'

const variants = {
  primary:
    'border border-primary bg-primary text-on-primary hover:border-electric-blue-bright hover:bg-electric-blue-bright',
  secondary:
    'border border-outline-variant bg-surface-container-lowest text-on-surface hover:border-secondary hover:bg-surface-container-low',
  secondaryDark:
    'border border-outline-variant bg-white text-on-surface hover:border-secondary hover:bg-surface-container-low',
  icon: 'h-10 w-10 border border-outline-variant bg-surface-container-lowest text-on-surface hover:border-secondary',
}

const base =
  'motion-button inline-flex items-center justify-center gap-2 rounded-full font-label text-label-lg transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary disabled:cursor-not-allowed disabled:opacity-60'

export function Button({
  as,
  to,
  href,
  variant = 'primary',
  icon,
  iconPosition = 'end',
  className = '',
  children,
  type = 'button',
  ...props
}) {
  const padding = variant === 'icon' || className.includes('px-') ? '' : 'px-6 py-3'
  const classes = `${base} ${variants[variant] || variants.primary} ${padding} ${className}`

  const content =
    variant === 'icon' ? (
      children
    ) : (
      <>
        {icon && iconPosition === 'start' ? <Icon name={icon} className="text-[18px]" /> : null}
        {children ? <span>{children}</span> : null}
        {icon && iconPosition === 'end' ? <Icon name={icon} className="text-[18px]" /> : null}
      </>
    )

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    )
  }

  const Tag = as || 'button'
  return (
    <Tag type={Tag === 'button' ? type : undefined} className={classes} {...props}>
      {content}
    </Tag>
  )
}
