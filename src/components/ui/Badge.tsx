import { ReactNode } from 'react'

interface BadgeProps {
  children: ReactNode
  variant?: 'default' | 'primary' | 'outline'
  className?: string
}

export default function Badge({ children, variant = 'default', className = '' }: BadgeProps) {
  const variants = {
    default: 'bg-[#ff78bd] text-black border-[3px] border-black',
    primary: 'bg-[#ffef2f] text-black border-[3px] border-black',
    outline: 'border-[3px] border-black text-black bg-white',
  }

  return (
    <span className={`inline-flex max-w-full items-center justify-center whitespace-normal px-[clamp(0.65rem,2vw,0.75rem)] py-1 rounded-full text-xs font-medium overflow-wrap-anywhere ${variants[variant]} ${className}`}>
      {children}
    </span>
  )
}