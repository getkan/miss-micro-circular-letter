import { neon } from '@neondatabase/serverless'
import { drizzle } from 'drizzle-orm/neon-http'

// Use a role limited to the circular_letter schema (plus read-only hub.user).
export const db = drizzle(neon(process.env.DATABASE_URL!))
