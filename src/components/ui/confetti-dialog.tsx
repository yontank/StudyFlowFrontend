import React, { useEffect } from 'react'
import { Dialog, DialogContent, DialogTrigger } from './dialog'
import confetti from 'canvas-confetti'

interface ConfettiDialogProps {
  children: React.ReactNode
  trigger?: React.ReactNode
}

const cannons: confetti.Options[] = [
  {
    angle: 60,
    origin: { x: 0, y: 0.5 }
  },
  {
    angle: 150,
    origin: { x: 1, y: 0.5 }
  }
]

function ConfettiDialog({
  trigger,
  children,
  ...props
}: React.ComponentProps<typeof Dialog> & ConfettiDialogProps) {
  useEffect(() => {
    if (props.open) cannons.forEach((cannon) => void confetti(cannon))
  }, [props.open])

  return (
    <Dialog {...props}>
      {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
      <DialogContent className='[&>button]:hidden'>{children}</DialogContent>
    </Dialog>
  )
}

export default ConfettiDialog
