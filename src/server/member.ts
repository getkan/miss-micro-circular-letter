import { createServerFn } from '@tanstack/react-start'
import { getRequestHeader, getRequestUrl } from '@tanstack/react-start/server'
import { memberFromCookie } from './auth'

export const getMember = createServerFn({ method: 'GET' }).handler(async () => {
  const member = await memberFromCookie(getRequestHeader('cookie') ?? null)
  const next = encodeURIComponent(getRequestUrl().href)
  return { member, loginUrl: `${process.env.HUB_URL}/login?next=${next}` }
})
