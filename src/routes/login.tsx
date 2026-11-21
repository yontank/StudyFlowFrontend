import { LoginForm } from '@/components/login-form'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/login')({
  component: RouteComponent
})

function RouteComponent() {
  return (
    <div className='flex h-screen'>
      <LoginForm className='m-auto max-w-md' />
    </div>
  )
}
