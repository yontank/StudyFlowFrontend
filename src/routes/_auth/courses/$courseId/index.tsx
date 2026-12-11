import DueTodayCard from '@/components/courses/DueTodayCard'
import ExamCountdownCard from '@/components/courses/ExamCountdownCard'
import { $api } from '@/lib/api'
import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/_auth/courses/$courseId/')({
  component: RouteComponent
})

function RouteComponent() {
  const { courseId } = Route.useParams()

  const { data } = $api.useSuspenseQuery('get', '/api/v1/courses/{course_id}', {
    params: { path: { course_id: courseId } }
  })
  const { data: course } = $api.useSuspenseQuery(
    'get',
    '/api/v1/courses/',
    {},
    { select: (courses) => courses.data.find((e) => e.id === courseId) }
  )

  return (
    // Same centered 4/5-width container as the courses list page.
    <div className='mx-auto w-4/5 space-y-6 py-8'>
      <header className='space-y-2'>
        <Link to='/courses' className='text-sm text-muted-foreground transition-colors hover:text-foreground'>
          ← Back to all courses
        </Link>
        <h1 className='text-2xl font-bold tracking-tight'>{course?.name}</h1>
        <h3 className='text-muted'>{course?.code}</h3>
      </header>

      <section className='grid gap-4 lg:grid-cols-2'>
        <DueTodayCard reviewsCount={data.session_cards_due} minutes={6} />

        <ExamCountdownCard
          label='Moed A'
          examDate={new Date(2026, 10, 15)}
          onTrack
          projectedMastered={96}
          totalQuestions={data.total_cards_due}
        />
      </section>
    </div>
  )
}
