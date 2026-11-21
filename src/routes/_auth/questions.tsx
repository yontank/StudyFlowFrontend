import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { createFileRoute } from '@tanstack/react-router'
import { Excalidraw } from '@excalidraw/excalidraw'
// eslint-disable-next-line import-x/no-unresolved
import '@excalidraw/excalidraw/index.css'
import { Button } from '@/components/ui/button'
import { SessionProgress } from '@/components/session-progress'

export const Route = createFileRoute('/_auth/questions')({
  component: RouteComponent
})

function RouteComponent() {
  return (
    <>
      {/* Same 3-column layout as the main navbar, so the progress bar stays centered. */}
      <Card
        size='sm'
        className='grid shrink-0 grid-cols-[1fr_minmax(0,36rem)_1fr] items-center gap-4 rounded-none px-4 py-3'
      >
        <div>
          <Button>End Session</Button>
        </div>
        <SessionProgress />
        <div />
      </Card>

      {/* Fills the rest of the screen so nothing needs page scrolling. */}
      <div className='flex min-h-0 flex-1 gap-4 p-4'>
        <Card className='w-2/5 max-w-xl min-w-80'>
          <CardHeader className='border-b'>
            <CardTitle className='text-lg font-semibold'>5. Longest Palindromic Substring</CardTitle>
            <CardDescription className='flex flex-wrap gap-1.5 pt-1'>
              <Badge className='bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-400'>Medium</Badge>
              <Badge variant='outline'>Unit 4 - Dynamic Programming</Badge>
              <Badge variant='outline'>Exam 24a, 86</Badge>
              <Badge variant='outline'>15 'נק</Badge>
            </CardDescription>
          </CardHeader>

          {/* Long questions scroll inside the card instead of stretching the page. */}
          <CardContent className='min-h-0 flex-1 overflow-y-auto'>
            <p dir='auto' className='text-base leading-relaxed'>
              הוכח כי האינטגרל sinx/x^2 הוא מתכנס
            </p>
          </CardContent>
        </Card>

        {/* Excalidraw sizes itself to its parent, so pin it to the card's edges. */}
        <Card className='relative flex-1 gap-0 py-0'>
          <div className='absolute inset-0'>
            <Excalidraw />
          </div>
        </Card>
      </div>
    </>
  )
}
