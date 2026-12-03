import { createFileRoute, redirect } from '@tanstack/react-router'
import { getMember } from '../server/member'

export const Route = createFileRoute('/')({
  beforeLoad: async () => {
    const { member, loginUrl } = await getMember()
    if (!member) throw redirect({ href: loginUrl })
    return { member }
  },
  component: Home,
})

function Home() {
  const { member } = Route.useRouteContext()
  return (
    <main>
      <h1>Circular Letter</h1>
      <p>Signed in as {member.name}.</p>
    </main>
  )
}
