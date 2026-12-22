import DueTodayCard from '@/components/courses/DueTodayCard'
import { $api } from '@/lib/api'
import { createFileRoute, Link } from '@tanstack/react-router'
import { MostPopularGroupQuestionsBar } from '@/components/courses/BarChartBestGroupQuestions'
import { PracticeRateChart } from '@/components/courses/PracticeRateChart'
import MajorGroupsProgress from '@/components/courses/MajorGroupsProgress'

export const Route = createFileRoute('/_auth/courses/$courseId/')({
  component: RouteComponent
})

function RouteComponent() {
  const { courseId } = Route.useParams()

  const { data, error, isPending } = $api.useQuery(
    'get',
    '/api/v1/courses/{course_id}',
    {
      params: { path: { course_id: courseId } }
    }
  )

  const { data: course } = $api.useSuspenseQuery(
    'get',
    '/api/v1/courses/',
    {},
    { select: (courses) => courses.data.find((e) => e.id === courseId) }
  )

  if (isPending) return <>Loading</>

  if (error) return <>Error</>

  return (
    // Same centered 4/5-width container as the courses list page.
    <div className='mx-auto w-4/5 space-y-6 py-8'>
      <header className='space-y-2'>
        <Link
          to='/courses'
          className='text-sm text-muted-foreground transition-colors hover:text-foreground'
        >
          → חזרה לכל הקורסים
        </Link>
        <h1 className='text-2xl font-bold tracking-tight'>{course?.name}</h1>
        <h3>{course?.code}</h3>
      </header>

      <section className='grid gap-4 lg:grid-cols-2'>
        <div>
          <DueTodayCard hasQuestions={data.session_cards_due > 0} />
          <PracticeRateChart practice_log={data.practice_log} />
        </div>
        <div>
          <MajorGroupsProgress />
          <MostPopularGroupQuestionsBar best_groups={data.best_groups} />
        </div>
      </section>
    </div>
  )
}
