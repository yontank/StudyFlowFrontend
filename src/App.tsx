import { useEffect, useRef } from 'react'
import { RouterProvider } from '@tanstack/react-router'
import { AuthProvider, useAuth } from './lib/auth'
import { router } from './router'

function InnerApp() {
  const auth = useAuth()
  const prevAuthenticatedRef = useRef(auth.isAuthenticated)

  // Re-run the route guards when auth changes (login/logout).
  // RouterProvider copies `context` into the router during render, so by the
  // time this effect runs the guards read the new auth. Navigating right after
  // login()/logout() instead would race that render and read stale auth (#25).
  useEffect(() => {
    if (prevAuthenticatedRef.current === auth.isAuthenticated) return
    prevAuthenticatedRef.current = auth.isAuthenticated
    void router.invalidate()
  }, [auth.isAuthenticated])

  return <RouterProvider router={router} context={{ auth }} />
}

function App() {
  return (
    <AuthProvider>
      <InnerApp />
    </AuthProvider>
  )
}
export default App
