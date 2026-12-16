import CourseCard from '@/components/courses/CourseCard'
import { createFileRoute } from '@tanstack/react-router'
import { $api } from '@/lib/api'
export const Route = createFileRoute('/_auth/courses/')({
  component: RouteComponent
})

function RouteComponent() {
  const { data: courses } = $api.useQuery('get', '/api/v1/courses/')

  return (
    <div className='mx-auto w-4/5 space-y-6 py-8'>
      <header className='space-y-1'>
        <h1 className='text-2xl font-bold tracking-tight'>
          Welcome to StudyFlow OpenU
        </h1>
        <p className='text-muted-foreground'>
          Choose a course to start practicing.
        </p>
      </header>

      {/* Fits as many 20rem-wide columns as the screen allows, so it works on any width without breakpoints. */}
      <section className='grid grid-cols-[repeat(auto-fill,minmax(20rem,1fr))] gap-4'>
        {courses?.data.map((course) => (
          <CourseCard
            key={course.id}
            authors={[course.professor_name]}
            examsCount={course.exams_amount}
            title={course.name}
            id={course.id}
            code={course.code}
          />
        ))}
      </section>
    </div>
  )
}
