import { Book02Icon, CheckmarkBadge01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { Link } from '@tanstack/react-router'
import { Badge } from '@/components/ui/badge'
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from '@/components/ui/card'

interface CourseCardProps {
  id: string
  title: string
  authors: string[]
  examsCount: number
  edition?: string
  code?: string
  coverUrl?: string
}

export default function CourseCard({
  id,
  title,
  authors,
  examsCount,
  edition,
  code,
  coverUrl
}: Readonly<CourseCardProps>) {
  // e.g. "3rd Edition • Code: 20474", skipping whichever part is missing
  const details = [edition, code && `Code: ${code}`].filter(Boolean).join(' • ')

  return (
    // The whole card is the link. Same corner radius as Card so the keyboard focus outline follows its shape.
    <Link
      to='/courses/$courseId'
      params={{ courseId: id }}
      className='rounded-[min(var(--radius-4xl),24px)]'
    >
      <Card
        size='sm'
        className='size-full flex-row px-(--card-spacing) transition-shadow hover:shadow-md hover:ring-foreground/10'
      >
        {/* Wrapped in a div so Card's "image on top" styles don't apply */}
        <div className='flex aspect-3/4 w-24 shrink-0 items-center justify-center overflow-hidden rounded-md bg-muted'>
          {coverUrl ? (
            <img
              src={coverUrl}
              alt={`Cover of ${title}`}
              className='size-full object-cover'
            />
          ) : (
            <HugeiconsIcon
              icon={Book02Icon}
              aria-hidden
              className='size-8 text-muted-foreground'
            />
          )}
        </div>

        <div className='flex min-w-0 flex-1 flex-col'>
          <CardHeader className='gap-1 px-0'>
            {/* Long titles/author lists are cut off so every card in a row keeps the same shape. */}
            <CardTitle className='line-clamp-2 text-lg font-semibold'>
              {title}
            </CardTitle>
            {details && <CardDescription>{details}</CardDescription>}
            <CardDescription className='truncate'>
              {authors.join(', ')}
            </CardDescription>
          </CardHeader>

          <CardFooter className='mt-auto px-0'>
            <Badge
              variant='secondary'
              className='h-6 bg-primary/10 px-2.5 text-sm [&>svg]:size-3.5!'
            >
              <HugeiconsIcon
                icon={CheckmarkBadge01Icon}
                data-icon='inline-start'
                className='text-primary'
              />
              {examsCount.toLocaleString()} exams
            </Badge>
          </CardFooter>
        </div>
      </Card>
    </Link>
  )
}
