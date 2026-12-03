import { Link } from 'react-router-dom'

const variants = {
  'neon-cyan': 'button-neon-cyan',
  'neon-purple': 'button-neon-purple',
  'neon-blue': 'button-neon-blue',
  'neon-gradient': 'button-neon-gradient',
  'solid-neon': 'button-solid-neon',
  outline: 'button-outline',
  ghost: 'button-ghost',
  danger: 'button-danger',
  success: 'button-success',
}

const sizes = {
  sm: 'button-size-sm',
  md: 'button-size-md',
  lg: 'button-size-lg',
}

const radii = {
  soft: 'button-radius-soft',
  rounded: 'button-radius-rounded',
  pill: 'button-radius-pill',
}

export function Button({
  as: Component,
  to,
  href,
  variant = 'neon-gradient',
  size = 'md',
  radius = 'soft',
  fullWidth = false,
  iconOnly = false,
  loading = false,
  disabled = false,
  type = 'button',
  className = '',
  onClick,
  children,
  ...props
}) {
  const Element = Component ?? (to ? Link : href ? 'a' : 'button')
  const isNativeButton = Element === 'button'
  const isUnavailable = disabled || loading
  const classes = [
    'button',
    variants[variant] ?? variants['neon-gradient'],
    sizes[size] ?? sizes.md,
    radii[radius] ?? radii.soft,
    fullWidth && 'button-full',
    iconOnly && 'button-icon-only',
    loading && 'button-is-loading',
    className,
  ].filter(Boolean).join(' ')

  const handleClick = (event) => {
    if (isUnavailable && !isNativeButton) {
      event.preventDefault()
      return
    }
    onClick?.(event)
  }

  return (
    <Element
      {...(to ? { to } : {})}
      {...(href ? { href } : {})}
      {...props}
      className={classes}
      type={isNativeButton ? type : undefined}
      disabled={isNativeButton ? isUnavailable : undefined}
      aria-disabled={!isNativeButton && isUnavailable ? true : props['aria-disabled']}
      aria-busy={loading || props['aria-busy'] || undefined}
      tabIndex={!isNativeButton && isUnavailable ? -1 : props.tabIndex}
      onClick={handleClick}
    >
      {loading && <span className="button-spinner" aria-hidden="true" />}
      {children}
    </Element>
  )
}
