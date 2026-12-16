import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  beforeLoad: ({ context }) => {
    if (context.auth.isAuthenticated) {
      throw redirect({ to: '/courses' })
    }
    throw redirect({ to: '/login', search: { redirect: '/courses' } })
  }
})
