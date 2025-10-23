import * as React from 'react'

function cx(...classes: (string | undefined | false)[]) {
  return classes.filter(Boolean).join(' ')
}

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'default' | 'outline'
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', ...props }, ref) => {
    const base = "inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-2 text-sm font-medium shadow-sm transition-colors focus:outline-none"
    const styles = variant === 'outline'
      ? "border bg-white hover:bg-slate-50"
      : "bg-slate-900 text-white hover:bg-slate-800"
    return <button ref={ref} className={cx(base, styles, className)} {...props} />
  }
)
Button.displayName = 'Button'
