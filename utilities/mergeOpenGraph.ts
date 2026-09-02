import type { Metadata } from 'next'
import { getServerSideURL } from './getURL'

const defaultOpenGraph: Metadata['openGraph'] = {
  type: 'website',
  description: 'Residential property management service, powered by technology.',
  images: [
    {
      url: `${getServerSideURL()}/komuhomes-OG.jpg`,
      width: 1200,
      height: 630,
      alt: 'KomuHomes',
    },
  ],
  siteName: 'KomuHomes',
  title: 'KomuHomes',
}

export const mergeOpenGraph = (og?: Metadata['openGraph']): Metadata['openGraph'] => {
  // Drop keys that are explicitly undefined so they don't overwrite the
  // defaults (e.g. a page with no meta description keeps the default one).
  const defined = Object.fromEntries(
    Object.entries(og ?? {}).filter(([, value]) => value !== undefined),
  )

  return {
    ...defaultOpenGraph,
    ...defined,
    images: og?.images ? og.images : defaultOpenGraph.images,
  }
}
