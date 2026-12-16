import { cn, getPrecentage } from '@/lib/utils'
import { Progress } from '@/components/ui/progress'

export interface SessionProgressProps {
  courseName: string
  current_question_number: number
  total_questions: number
}

export function SessionProgress({
  className,
  courseName,
  current_question_number,
  total_questions
}: Readonly<SessionProgressProps & { className?: string }>) {
  return (
    <div className={cn('w-full space-y-1.5', className)}>
      <div className='flex items-center justify-between text-sm'>
        <span className='font-medium'>{courseName}</span>
        <span className='text-muted-foreground'>
          Question {current_question_number} of {total_questions}
        </span>
      </div>
      <Progress
        value={getPrecentage(current_question_number, total_questions)}
      />
    </div>
  )
}
