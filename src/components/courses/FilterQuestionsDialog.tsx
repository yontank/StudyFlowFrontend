import { $api } from '@/lib/api'
import type { ExamGroupsPublic } from '@/lib/types'
import { Route } from '@/routes/_auth/courses/$courseId/index'
import { useNavigate } from '@tanstack/react-router'
import { useState } from 'react'
import { Button } from '../ui/button'
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle
} from '../ui/card'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '../ui/select'

function FilterQuestionsDialog() {
  const { courseId } = Route.useParams()
  const { data, error, isPending } = $api.useQuery(
    'get',
    '/api/v1/courses/{course_id}/groups',
    { params: { path: { course_id: courseId } } }
  )
  const [group, setGroup] = useState<ExamGroupsPublic['id'] | 'all'>('all')
  const navigate = useNavigate()

  if (isPending) return <></>

  if (error) return <>Something went wrong.</>

  const handleSubmit = () => {
    const navGroup = group === 'all' ? undefined : group
    navigate({
      search: { group: navGroup },
      to: '/courses/$courseId/practice',
      params: { courseId: courseId }
    })
  }

  const items = data.map((e) => (
    <SelectItem value={e.id} key={e.id}>
      {e.group_name}
    </SelectItem>
  ))

  return (
    <Card>
      <CardHeader>
        <CardTitle>בחר סוגי שאלות</CardTitle>
      </CardHeader>
      {/* Pick By Groups! */}
      <CardContent>
        <Select
          value={group}
          defaultValue='all'
          onValueChange={(e) => setGroup(e)}
        >
          <SelectTrigger className='w-45'>
            <SelectValue placeholder='בחר סוגי שאלות' />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value='all'>בחר הכל</SelectItem>
              {items}
            </SelectGroup>
          </SelectContent>
        </Select>
      </CardContent>
      <CardFooter>
        <Button onClick={handleSubmit}>נתחיל!</Button>
      </CardFooter>
    </Card>
  )
}

export default FilterQuestionsDialog
