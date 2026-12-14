import { Button } from '@/components/ui/button'
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from '@/components/ui/card'
import { useNavigate } from '@tanstack/react-router'

interface DueTodayCardProps {
  reviewsCount: number
  minutes: number
}

export default function DueTodayCard({
  reviewsCount,
  minutes
}: Readonly<DueTodayCardProps>) {
  const navigate = useNavigate()

  return (
    <Card className='w-full rounded-xl bg-blue-950 text-slate-50 [--card-spacing:--spacing(7)]'>
      <CardHeader className='gap-2'>
        <CardDescription className='font-mono text-xs tracking-widest text-slate-400 uppercase'>
          Due today
        </CardDescription>
        <CardTitle className='flex items-baseline gap-2 font-bold'>
          <span className='text-5xl'>{reviewsCount}</span>
          <span className='text-2xl'>
            {reviewsCount === 1 ? 'review' : 'reviews'}
          </span>
        </CardTitle>
        <CardDescription className='text-base text-slate-400'>
          About {minutes} {minutes === 1 ? 'minute' : 'minutes'}
        </CardDescription>
      </CardHeader>

      <CardFooter className='flex-wrap gap-3'>
        <Button
          disabled={reviewsCount == 0}
          onClick={() =>
            void navigate({
              from: '/courses/$courseId/',
              to: '/courses/$courseId/practice'
            })
          }
          className='h-12 rounded-lg bg-indigo-400 px-6 text-base font-semibold text-indigo-950 hover:bg-indigo-300'
        >
          Start review
        </Button>
        <Button
          disabled
          className='h-12 rounded-lg border-white/10 bg-neutral-900 px-6 text-base font-semibold text-slate-50 hover:bg-neutral-800'
        >
          Practice weak topics
        </Button>
      </CardFooter>
    </Card>
  )
}
