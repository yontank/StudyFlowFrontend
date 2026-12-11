import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

interface ExamCountdownCardProps {
  // e.g. "Moed A"
  label: string
  examDate: Date
  onTrack: boolean
  projectedMastered: number
  totalQuestions: number
}

const MS_PER_DAY = 24 * 60 * 60 * 1000

// Whole calendar days from today until the exam (0 on exam day)
function daysUntil(date: Date) {
  const today = new Date()
  const start = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate())
  const end = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())
  return Math.max(0, Math.round((end - start) / MS_PER_DAY))
}

// "Sun 15 Nov 2026"
function formatExamDate(date: Date) {
  return date
    .toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })
    .replace(',', '')
}

export default function ExamCountdownCard({
  label,
  examDate,
  onTrack,
  projectedMastered,
  totalQuestions
}: Readonly<ExamCountdownCardProps>) {
  const days = daysUntil(examDate)
  const status = onTrack
    ? { text: 'On track', className: 'bg-green-500/15 text-green-400' }
    : { text: 'Behind', className: 'bg-amber-500/15 text-amber-400' }

  return (
    <Card className='w-full gap-3 rounded-xl bg-zinc-900 text-slate-50 ring-white/10 [--card-spacing:--spacing(7)]'>
      <CardHeader className='gap-2'>
        <CardDescription className='font-mono text-xs tracking-widest text-slate-400 uppercase'>
          {label}
        </CardDescription>
        <CardTitle className='flex items-baseline gap-2 font-bold'>
          <span className='text-5xl'>{days}</span>
          <span className='text-2xl'>{days === 1 ? 'day' : 'days'}</span>
        </CardTitle>
        <CardDescription className='text-base text-slate-400'>{formatExamDate(examDate)}</CardDescription>
      </CardHeader>

      <CardContent className='space-y-3'>
        <Badge className={`h-6 gap-1.5 px-2.5 text-sm font-semibold ${status.className}`}>
          <span aria-hidden className='size-1.5 rounded-full bg-current' />
          {status.text}
        </Badge>
        <p className='text-sm text-slate-400'>
          At this pace, about {projectedMastered} of {totalQuestions} questions will be mastered by exam day.
        </p>
      </CardContent>
    </Card>
  )
}
