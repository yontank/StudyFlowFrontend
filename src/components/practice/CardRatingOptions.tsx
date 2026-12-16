import type React from 'react'
import { Button } from '../ui/button'
import { type Progress } from '@/hooks/hooks'
import { RatingOptions } from '@/lib/types'
import { type Rating, $api } from '@/lib/api'
import { useQueryClient } from '@tanstack/react-query'

interface CardRatingOptionsProps {
  progress: Pick<
    Progress,
    'isSolved' | 'isReviewed' | 'updateAnswer' | 'getNext'
  >
  question_id: string
}

function CardRatingOptions({
  className,
  progress,
  question_id,
  ...props
}: CardRatingOptionsProps & React.ComponentProps<'div'>) {
  const { mutate } = $api.useMutation(
    'post',
    '/api/v1/questions/{question_id}/review'
  )

  const { isSolved, updateAnswer, getNext, isReviewed } = progress
  const queryClient = useQueryClient()

  const handleClick = (rating: Rating) => {
    updateAnswer('submitted')
    // Implement API Call to submit question.
    mutate(
      { params: { path: { question_id }, query: { rating } } },
      {
        onSuccess: () =>
          void queryClient.invalidateQueries({
            queryKey: ['get', '/api/v1/courses/{course_id}']
          })
      }
    )
    getNext()
  }

  const buttons = Object.entries(RatingOptions).map(
    ([key, { label, className }]) => (
      <Button
        className={className}
        disabled={isSolved}
        onClick={() => handleClick(Number(key) as Rating)}
        key={key}
      >
        {label}
      </Button>
    )
  )

  return (
    <>
      {!isReviewed ? (
        <div className='w-full '>
          <Button
            color='green'
            className='w-full py-6'
            onClick={() => updateAnswer('reviewing')}
          >
            Review Answer
          </Button>
        </div>
      ) : (
        <div className={className} {...props}>
          {buttons}
        </div>
      )}
    </>
  )
}

export default CardRatingOptions
