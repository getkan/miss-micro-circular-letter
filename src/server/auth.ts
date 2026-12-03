import { createRemoteJWKSet, jwtVerify } from 'jose'

export type Member = { discordId: string; name: string; role: string }

let jwks: ReturnType<typeof createRemoteJWKSet> | undefined

// Exchanges the shared session cookie for a short-lived JWT from the auth
// service, then verifies it locally against the published JWKS.
export async function memberFromCookie(cookie: string | null): Promise<Member | null> {
  const authUrl = process.env.AUTH_URL!
  if (!cookie) return null

  const res = await fetch(`${authUrl}/api/auth/token`, { headers: { cookie } })
  if (!res.ok) return null
  const { token } = (await res.json()) as { token?: string }
  if (!token) return null

  jwks ??= createRemoteJWKSet(new URL(`${authUrl}/api/auth/jwks`))
  try {
    const { payload } = await jwtVerify(token, jwks, { issuer: authUrl })
    return {
      discordId: String(payload.discordId),
      name: String(payload.name),
      role: String(payload.role ?? 'member'),
    }
  } catch {
    return null
  }
}
