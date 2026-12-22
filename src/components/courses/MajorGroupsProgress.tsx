import { $api } from '@/lib/api'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Route } from '../../routes/_auth/courses/$courseId/index'
import { Progress } from '../ui/progress'
import { Field, FieldLabel } from '../ui/field'

function MajorGroupsProgress() {
  const { courseId } = Route.useParams()
  const { data, error } = $api.useQuery(
    'get',
    '/api/v1/courses/{course_id}/completed',
    { params: { path: { course_id: courseId } } }
  )

  if (error) return undefined

  const progressBars = data?.data.map((e) => (
    <Field key={e.major_group} dir='rtl'>
      <FieldLabel className='my-2 flex justify-between' htmlFor={e.id}>
        <p>{e.major_group}</p>
        <p>
          {e.completed}/{e.total} | {e.precentage}%
        </p>
      </FieldLabel>
      <Progress className='w-full' dir='rtl' value={e.precentage} key={e.id} />
    </Field>
  ))

  return (
    <Card>
      <CardHeader>
        <CardTitle>רמת תרגול בכל נושא</CardTitle>
      </CardHeader>
      <CardContent>{progressBars}</CardContent>
    </Card>
  )
}

export default MajorGroupsProgress
