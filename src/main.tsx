import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { GoogleOAuthProvider } from '@react-oauth/google'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { DirectionProvider } from './components/ui/direction'
import './index.css'
import App from '@/App'

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 60_000 } }
})

createRoot(document.querySelector('#root')!).render(
  <StrictMode>
    <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_OAUTH_CLIENT_ID}>
      <DirectionProvider dir='rtl'>
        <QueryClientProvider client={queryClient}>
          <App />
        </QueryClientProvider>
      </DirectionProvider>
    </GoogleOAuthProvider>
  </StrictMode>
)
