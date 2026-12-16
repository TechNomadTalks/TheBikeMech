import StudioClient from '../StudioClient'

export { metadata, viewport } from 'next-sanity/studio'

export const dynamic = 'force-dynamic'

export default function StudioToolPage() {
  return <StudioClient />
}
