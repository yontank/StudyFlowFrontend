import CardRatingOptions from '@/components/practice/CardRatingOptions'
import AccordionHints from '@/components/practice/AccordionHints'
import FinishedQuestionsDialog from '@/components/practice/FinishedQuestionsDialog'
import { SessionProgress } from '@/components/session-progress'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader
} from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { useProgress } from '@/hooks/hooks'
import { $api } from '@/lib/api'
import { Excalidraw } from '@excalidraw/excalidraw'
import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowBigLeftIcon, ArrowBigRightIcon } from 'lucide-react'
// eslint-disable-next-line import-x/no-unresolved
import '@excalidraw/excalidraw/index.css'
import { Badge } from '@/components/ui/badge'
import { z } from 'zod'

const practiceSchema = z.object({
  group: z.uuidv4().array().optional()
})

export const Route = createFileRoute('/_auth/courses/$courseId/practice')({
  component: RouteComponent,
  validateSearch: practiceSchema
})

function RouteComponent() {
  const { courseId } = Route.useParams()
  const { group } = Route.useSearch()

  const { data: questions } = $api.useSuspenseQuery(
    'get',
    '/api/v1/questions/due',
    {
      params: { query: { course_id: courseId, group } }
    },
    { gcTime: 0 }
  )

  const {
    data: course,
    isLoading,
    error
  } = $api.useQuery(
    'get',
    '/api/v1/courses/',
    {},
    { select: (courses) => courses.data.find((e) => e.id === courseId) }
  )
  const progress = useProgress(questions.data)

  if (isLoading) return <>Loading</>

  if (error) return <>Error</>

  const {
    isSessionFinished,
    isSolved,
    getNext,
    getPrev,
    index,
    isReviewed,
    current,
    count
  } = progress

  if (count == 0) return <>אין שאלות</>

  return (
    <>
      <Card
        size='sm'
        className='grid shrink-0 grid-cols-[1fr_minmax(0,36rem)_1fr] items-center gap-4 rounded-none px-4 py-3'
      >
        <div>
          <Link to='..'>
            <Button>סיום תרגול</Button>
          </Link>
        </div>
        <div className='flex items-center justify-evenly gap-6'>
          <Button variant={'ghost'} onClick={getPrev} disabled={index <= 0}>
            <ArrowBigRightIcon />
          </Button>
          <SessionProgress
            courseName={course?.name ?? 'Course name'}
            total_questions={count}
            current_question_number={index + 1}
          />
          <Button disabled={!isSolved} variant={'ghost'} onClick={getNext}>
            <ArrowBigLeftIcon />
          </Button>
        </div>
        <div />
      </Card>

      <div className='flex min-h-0 flex-1 gap-4 p-4'>
        <Card className='w-2/5 max-w-3xl min-w-80'>
          <CardHeader className='border-b'>
            <CardDescription className='flex flex-wrap gap-1.5 pt-1'>
              {/* <Badge className='bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-400'>Medium</Badge> */}
              <Badge variant='outline'>{current.exam_semester}:סמסטר</Badge>
              <Badge variant='outline'>{current.exam_year}</Badge>
              <Badge variant='outline'>{current.exam_moed}:מועד</Badge>
            </CardDescription>
          </CardHeader>

          <CardContent className='min-h-0 flex-1 overflow-y-auto'>
            <div dir='auto' className='text-base leading-relaxed'>
              <img src={current.question_url} />
              <Separator />
              <AccordionHints hints={current.hints} />
              {isReviewed && <img src={current.answer_url} />}
            </div>
          </CardContent>
          <CardRatingOptions
            progress={progress}
            className='flex w-full flex-row-reverse items-center justify-evenly'
            question_id={current.id}
          />
        </Card>

        {/* Excalidraw sizes itself to its parent, so pin it to the card's edges. */}
        <Card className='relative flex-1 gap-0 py-0'>
          <div className='absolute inset-0'>
            <Excalidraw langCode='he-IL' />
          </div>
        </Card>
      </div>

      <FinishedQuestionsDialog
        open={isSessionFinished}
        courseId={courseId}
        questionCount={count}
      />
    </>
  )
}
