import DueTodayCard from '@/components/courses/DueTodayCard'
import ExamCountdownCard from '@/components/courses/ExamCountdownCard'
import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/_auth/courses/$courseId')({
  component: RouteComponent
})

function RouteComponent() {
  return (
    // Same centered 4/5-width container as the courses list page.
    <div className='mx-auto w-4/5 space-y-6 py-8'>
      <header className='space-y-2'>
        <Link to='/courses' className='text-sm text-muted-foreground transition-colors hover:text-foreground'>
          ← Back to all courses
        </Link>
        <h1 className='text-2xl font-bold tracking-tight'>Calculus 2</h1>
      </header>

      <section className='grid gap-4 lg:grid-cols-2'>
        <DueTodayCard reviewsCount={8} minutes={6} />
        <ExamCountdownCard
          label='Moed A'
          examDate={new Date(2026, 10, 15)}
          onTrack
          projectedMastered={96}
          totalQuestions={120}
        />
      </section>
    </div>
  )
}
