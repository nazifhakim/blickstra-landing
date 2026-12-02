import Image from 'next/image'
import { cn } from '@/lib/utils'

export function Logo({ className, inverse = false }: { className?: string; inverse?: boolean }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <Image src="/brand/blickstra-mark.svg" alt="" width={28} height={28} priority />
      <span className={cn('text-[15px] font-medium tracking-[0.14em]', inverse ? 'text-white' : 'text-ink')}>BLICKSTRA</span>
    </span>
  )
}
