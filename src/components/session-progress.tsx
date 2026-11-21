import { cn } from '@/lib/utils'
import { Progress } from '@/components/ui/progress'

export function SessionProgress({ className }: Readonly<{ className?: string }>) {
  return (
    <div className={cn('w-full space-y-1.5', className)}>
      <div className='flex items-center justify-between text-sm'>
        <span className='font-medium'>Calculus 2</span>
        <span className='text-muted-foreground'>Question 8 of 8</span>
      </div>
      <Progress value={56} />
    </div>
  )
}
