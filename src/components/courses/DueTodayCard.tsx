import { Button } from '@/components/ui/button'
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { Dialog, DialogContent, DialogTrigger } from '../ui/dialog'
import FilterQuestionsDialog from './FilterQuestionsDialog'
import { useNavigate } from '@tanstack/react-router'
import { Route } from '@/routes/_auth/courses/$courseId/index'

interface DueTodayCardProps {
  hasQuestions: boolean
}

export default function DueTodayCard({
  hasQuestions
}: Readonly<DueTodayCardProps>) {
  const navigate = useNavigate()
  const { courseId } = Route.useParams()
  return (
    <Card
      className={cn(
        'w-full rounded-xl text-slate-50 [--card-spacing:--spacing(7)]',
        hasQuestions ? 'bg-blue-950' : 'bg-green-950'
      )}
    >
      <CardHeader className='gap-2'>
        <CardDescription className='font-mono text-xs tracking-widest text-slate-400 uppercase'>
          לחזרה היום
        </CardDescription>
        <CardTitle className='text-3xl font-bold'>
          {hasQuestions ? 'שאלות מחכות לך' : 'סיימת הכל'}
        </CardTitle>
        <CardDescription className='text-base text-slate-400'>
          {hasQuestions
            ? 'יש לך שאלות מוכנות לפתרון.'
            : 'אין מה לפתור כרגע. כדאי לחזור מאוחר יותר.'}
        </CardDescription>
      </CardHeader>

      <CardFooter className='flex-wrap gap-3'>
        <Button
          disabled={!hasQuestions}
          className='h-12 rounded-lg bg-indigo-400 px-6 text-base font-semibold text-indigo-950 hover:bg-indigo-300'
          onClick={() =>
            void navigate({
              to: '/courses/$courseId/practice',
              params: { courseId }
            })
          }
        >
          התחל חזרה
        </Button>
        <Dialog>
          <DialogTrigger asChild>
            <Button
              disabled={!hasQuestions}
              className='h-12 rounded-lg border-white/10 bg-neutral-900 px-6 text-base font-semibold text-slate-50 hover:bg-neutral-800'
            >
              תרגל נושאים מסוימים
            </Button>
          </DialogTrigger>
          <DialogContent>
            <FilterQuestionsDialog />
          </DialogContent>
        </Dialog>
      </CardFooter>
    </Card>
  )
}
