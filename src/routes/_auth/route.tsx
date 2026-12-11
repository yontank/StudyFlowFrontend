import { Outlet, createFileRoute, redirect } from '@tanstack/react-router'
import Navbar from '@/components/navbar'

export const Route = createFileRoute('/_auth')({
  component: AuthLayout,
  beforeLoad: ({ context, location }) => {
    if (!context.auth.isAuthenticated) {
      throw redirect({
        to: '/login',
        search: {
          // Save current location for redirect after login
          redirect: location.href
        }
      })
    }
  }
})

// Exactly one screen tall: the navbar stays put and pages fill the space below it.
// Pages taller than the screen scroll inside <main>; full-screen pages can use `flex-1 min-h-0` to fit.
function AuthLayout() {
  return (
    <div className='flex h-dvh flex-col bg-background text-foreground'>
      <Navbar />
      <main className='flex min-h-0 flex-1 flex-col overflow-y-auto'>
        <Outlet />
      </main>
    </div>
  )
}
