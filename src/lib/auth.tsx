import { fetchClient } from '@/lib/api'

export const TOKEN_KEY = 'access_token'
import React, { createContext, useState, useEffect, use } from 'react'
import { type UserPublic } from './types'
import type { CredentialResponse } from '@react-oauth/google'
export interface AuthState {
  isAuthenticated: boolean
  user: UserPublic | null
  login: (google_token: CredentialResponse) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthState | undefined>(undefined)

export function AuthProvider({
  children
}: Readonly<{ children: React.ReactNode }>) {
  const [user, setUser] = useState<UserPublic | null>(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  async function restoreSession() {
    const token = localStorage.getItem(TOKEN_KEY)

    if (!token) {
      setIsLoading(false)
      return
    }

    try {
      const { data, response, error } = await fetchClient.GET(
        '/api/v1/users/me',
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      )

      if (error || response.status == 401 || response.status == 403)
        throw new Error('access token failure')

      if (data.is_active) {
        setUser(data)
        setIsAuthenticated(true)
      } else localStorage.removeItem(TOKEN_KEY)
    } catch {
      localStorage.removeItem(TOKEN_KEY)
    } finally {
      setIsLoading(false)
    }
  }

  // Restore auth state on app load
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    restoreSession()
  }, [])

  // Show loading state while checking auth
  if (isLoading) {
    return (
      <div className='flex min-h-screen items-center justify-center'>
        Loading...
      </div>
    )
  }

  const login = async (google_token: CredentialResponse) => {
    // Login with Google to get access token
    const { data, error } = await fetchClient.POST(
      '/api/v1/login/access-token',
      {
        method: 'POST',
        headers: { Authorization: `Bearer ${google_token.credential}` }
      }
    )

    if (error) throw new Error('Currently the project is in closed beta')

    // Putting Authorization Header here specifically to first check if the google_token works,
    // if it doesn't, i dont want the token key to be inside the localstorage to give redundant backend requests
    const {
      data: userData,
      response,
      error: userError
    } = await fetchClient.GET('/api/v1/users/me', {
      headers: { Authorization: `Bearer ${data.access_token}` }
    })

    if (userError) throw new Error("Couldn't Check who I am as a user.")

    if (response.ok) {
      setUser(userData)
      setIsAuthenticated(true)
      // Store token for persistence
      localStorage.setItem(TOKEN_KEY, data.access_token)
    } else {
      throw new Error('Authentication failed, disabled user.')
    }
  }

  const logout = () => {
    setUser(null)
    setIsAuthenticated(false)
    localStorage.removeItem(TOKEN_KEY)
  }

  return (
    <AuthContext value={{ isAuthenticated, user, login, logout }}>
      {children}
    </AuthContext>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = use(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
