import { Outlet, createFileRoute, redirect } from '@tanstack/react-router'
import Navbar from '@/components/navbar'

// Placeholder until the backend exists: every visitor counts as logged in.
// Replace with a real check (e.g. ask the server's /whoami endpoint).
function isAuthenticated(): boolean {
  return true
}

export const Route = createFileRoute('/_auth')({
  component: AuthLayout,
  beforeLoad: async ({ location }) => {
    if (!isAuthenticated()) {
      // Redirect to the login page if the user is not authenticated.
      throw redirect({ to: '/login', search: { redirectTo: location.href } })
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
