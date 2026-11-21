import CourseCard from '@/components/courses/CourseCard'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_auth/courses/')({
  component: RouteComponent
})

// Placeholder data until the courses API is wired up.
const courses = [
  {
    id: '848d126b-10c1-4e1c-85a4-91a71df814a1',
    title: 'מבוא למדעי המחשב',
    edition: '3rd Edition',
    code: '9784822282660',
    authors: ['David A. Patterson', 'John L. Hennessy'],
    examsCount: 6032
  },
  {
    id: '9cd12f7b-ceb5-4a69-bcdf-999a35ba0641',
    title: 'חשבון אינפיניטסימלי 2',
    authors: ['Thomas Finney'],
    examsCount: 1840
  },
  {
    id: 'b165f3e0-7419-466e-9dd7-a258bd208a94',
    title: 'מבני נתונים ומבוא לאלגוריתמים',
    authors: ['Thomas H. Cormen', 'Charles E. Leiserson'],
    examsCount: 2715
  }
]

function RouteComponent() {
  return (
    <div className='mx-auto w-4/5 space-y-6 py-8'>
      <header className='space-y-1'>
        <h1 className='text-2xl font-bold tracking-tight'>Welcome to StudyFlow OpenU</h1>
        <p className='text-muted-foreground'>Choose a course to start practicing.</p>
      </header>

      {/* Fits as many 20rem-wide columns as the screen allows, so it works on any width without breakpoints. */}
      <section className='grid grid-cols-[repeat(auto-fill,minmax(20rem,1fr))] gap-4'>
        {courses.map((course) => (
          <CourseCard key={course.id} {...course} />
        ))}
      </section>
    </div>
  )
}
