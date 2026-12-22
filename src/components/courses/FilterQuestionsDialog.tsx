import { $api } from '@/lib/api'
import type { CourseGroupPublic } from '@/lib/types'
import { Route } from '@/routes/_auth/courses/$courseId/index'
import { useNavigate } from '@tanstack/react-router'
import { Button } from '../ui/button'
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle
} from '../ui/card'
import {
  AccordionItem,
  Accordion,
  AccordionTrigger,
  AccordionContent
} from '../ui/accordion'
import { Label } from '../ui/label'
import { Checkbox } from '../ui/checkbox'
import { useUniqueState } from '@/hooks/hooks'

function FilterQuestionsDialog() {
  const { courseId } = Route.useParams()
  const { data, error, isPending } = $api.useQuery(
    'get',
    '/api/v1/courses/{course_id}/groups',
    { params: { path: { course_id: courseId } } }
  )
  const { unique, toggleItem, toggleItems } = useUniqueState<
    CourseGroupPublic['id']
  >([])
  const navigate = useNavigate()

  if (isPending) return <></>

  if (error) return <>משהו השתבש.</>

  const handleSubmit = () => {
    // const navGroup = group === 'all ? undefined : group
    navigate({
      search: { group: unique.size > 0 ? [...unique] : undefined },
      to: '/courses/$courseId/practice',
      params: { courseId: courseId }
    })
  }

  const groups = data.data.map((major) => {
    const minorsID = major.minor.map((e) => e.id)
    if (major.minor.length == 0) return null

    return (
      <AccordionItem value={major.id} key={major.id}>
        <div className='grid grid-cols-[auto_1fr] items-center ps-4'>
          <Checkbox
            onClick={() => toggleItems(minorsID)}
            value={major.id}
            aria-label={major.name}
            checked={minorsID.every((e) => unique.has(e))}
          />
          <AccordionTrigger>
            <span className='flex flex-1 justify-between gap-4'>
              <span>{major.name}</span>
              <span className='text-muted-foreground no-underline'>
                {major.minor.length}
              </span>
            </span>
          </AccordionTrigger>
        </div>
        <AccordionContent className='space-y-3 ps-8'>
          {major.minor.map((minor) => (
            <Label key={minor.id}>
              <Checkbox
                value={minor.id}
                onClick={() => toggleItem(minor.id)}
                checked={unique.has(minor.id)}
              />
              {minor.name}
            </Label>
          ))}
        </AccordionContent>
      </AccordionItem>
    )
  })

  return (
    <Card className='border-0 shadow-none ring-0 focus-visible:ring-0 focus-visible:ring-offset-0'>
      <CardHeader>
        <CardTitle>מה נתרגל?</CardTitle>
      </CardHeader>
      {/* Pick By Groups! */}
      <CardContent>
        <Accordion type='multiple' className='max-h-[50dvh] overflow-y-auto'>
          {groups}
        </Accordion>
      </CardContent>

      <CardFooter>
        <Button className='p-4' onClick={handleSubmit}>
          נתחיל!
        </Button>
      </CardFooter>
    </Card>
  )
}

export default FilterQuestionsDialog
