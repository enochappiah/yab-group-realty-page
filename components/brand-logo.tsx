import { cn } from '@/lib/utils'

interface BrandLogoProps {
  compact?: boolean
  className?: string
}

export function BrandLogo({ compact = false, className }: BrandLogoProps) {
  return (
    <span className={cn('inline-flex flex-col items-start select-none', className)}>
      <span
        className={cn(
          'font-heading font-bold leading-none tracking-[0.18em] text-foreground',
          compact ? 'text-xl' : 'text-2xl',
        )}
      >
        YABGROUP
      </span>
      <span className="my-1 block h-px w-full bg-primary" aria-hidden="true" />
      <span
        className={cn(
          'font-sans font-medium uppercase leading-none text-foreground/80',
          compact
            ? 'text-[0.58rem] tracking-[0.34em]'
            : 'text-[0.62rem] tracking-[0.36em]',
        )}
      >
        PROPERTY MANAGEMENT AND REAL ESTATE
      </span>
    </span>
  )
}
