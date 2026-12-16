import {redirect} from 'next/navigation'

export { metadata, viewport } from 'next-sanity/studio'

export const dynamic = 'force-dynamic'

export default function StudioPage() {
  redirect('/studio/structure')
}
