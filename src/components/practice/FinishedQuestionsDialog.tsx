import { Link } from '@tanstack/react-router'
import { PartyPopperIcon } from 'lucide-react'
import { useState } from 'react'
import { Button } from '../ui/button'
import { Card, CardFooter, CardHeader } from '../ui/card'
import ConfettiDialog from '../ui/confetti-dialog'
import { DialogDescription, DialogTitle } from '../ui/dialog'

interface FinishedQuestionsDialogProps {
  /** Show the dialog. Once the user closes it, it stays closed even while this is still true. */
  open: boolean
  courseId: string
  questionCount: number
}

function FinishedQuestionsDialog({
  open,
  courseId,
  questionCount
}: Readonly<FinishedQuestionsDialogProps>) {
  const [dismissed, setDismissed] = useState(false)

  return (
    <ConfettiDialog
      open={open && !dismissed}
      onOpenChange={(isOpen) => !isOpen && setDismissed(true)}
    >
      <Card size='sm' className='border-none text-center'>
        <CardHeader className='justify-items-center'>
          <PartyPopperIcon className='size-10 text-primary' />
          <DialogTitle className='text-lg'>Session complete!</DialogTitle>
          <DialogDescription>
            You finished all {questionCount} due questions. Great work!
          </DialogDescription>
        </CardHeader>
        <CardFooter className='justify-center'>
          <Button asChild>
            <Link to='/courses/$courseId' params={{ courseId }}>
              Back to course
            </Link>
          </Button>
        </CardFooter>
      </Card>
    </ConfettiDialog>
  )
}

export default FinishedQuestionsDialog
