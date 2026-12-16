import { createFileRoute, redirect, useNavigate } from '@tanstack/react-router'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from '@/components/ui/card'
import { FieldDescription, FieldGroup } from '@/components/ui/field'
import { GoogleLogin, type CredentialResponse } from '@react-oauth/google'
import { cn } from 'cn'
import { z } from 'zod'
import { useState } from 'react'

const loginQuerySchema = z.object({
  redirect: z.string().catch('/courses').default('/courses')
})
export const Route = createFileRoute('/login')({
  component: RouteComponent,
  validateSearch: loginQuerySchema,
  beforeLoad: ({ context, search }) => {
    // Redirect if already authenticated
    if (context.auth.isAuthenticated) {
      throw redirect({ to: search.redirect })
    }
  }
})

function RouteComponent() {
  return (
    <div className='flex h-screen'>
      <LoginForm className='m-auto max-w-md' />
    </div>
  )
}

function LoginForm({ className, ...props }: React.ComponentProps<'div'>) {
  const { auth } = Route.useRouteContext()
  const navigate = useNavigate()
  const { redirect } = Route.useSearch()
  const [errorMsg, setErrorMsg] = useState<string | undefined>(undefined)

  const onGoogleToken = async (creds: CredentialResponse) => {
    // Gets Google Token, Sets it up as Auth Bearer, and then calls our auth call to get an access token.
    if (!creds) return
    try {
      await auth.login(creds)
      await navigate({ to: redirect })
    } catch (e) {
      console.error(e)
      setErrorMsg(String(e))
    }
  }

  return (
    <div className={cn('flex flex-col gap-6', className)} {...props}>
      <Card>
        <CardHeader className='text-center'>
          <CardTitle className='text-xl'>Welcome back</CardTitle>
          <CardDescription>Login with your Google account</CardDescription>
        </CardHeader>
        <CardContent>
          <form>
            <FieldGroup>
              <GoogleLogin
                onSuccess={(credentialResponse) => {
                  onGoogleToken(credentialResponse)
                  setErrorMsg(undefined)
                }}
                onError={() => {
                  setErrorMsg('Login Failed')
                }}
              />
            </FieldGroup>
          </form>
          <CardFooter>
            {errorMsg && (
              <h4 className='w-full py-4 text-center text-red-700'>
                {errorMsg}
              </h4>
            )}
          </CardFooter>
        </CardContent>
      </Card>
      <FieldDescription className='px-6 text-center'>
        By clicking continue, you agree to our <a href='#'>Terms of Service</a>{' '}
        and <a href='#'>Privacy Policy</a>.
      </FieldDescription>
    </div>
  )
}
