import { ReactNode } from 'react'

interface ButtonProps {
  children: ReactNode
  href: string
  variant?: 'primary' | 'secondary' | 'small'
}

export default function Button({ children, href, variant = 'primary' }: ButtonProps) {
  const baseClasses = 'inline-block rounded-lg font-semibold transition-colors'
  const variantClasses = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700 px-6 py-3',
    secondary: 'bg-white text-blue-600 hover:bg-blue-50 border border-blue-600 px-6 py-3',
    small: 'bg-blue-600 text-white hover:bg-blue-700 px-4 py-2 text-sm',
  }

  return (
    <a href={href} className={`${baseClasses} ${variantClasses[variant]}`}>
      {children}
    </a>
  )
}

