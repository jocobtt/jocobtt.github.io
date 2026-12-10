import type { Metadata } from 'next'
import Link from 'next/link'

// Contact details now live on /about and in the footer. This page only exists so
// old /connect links don't 404. Static export can't do server redirects, so use a
// meta refresh (works without JS) and a visible fallback link.
export const metadata: Metadata = {
  title: 'Connect | Jacob Braswell',
  robots: { index: false, follow: true },
  alternates: { canonical: '/about/' },
}

export default function Connect() {
  return (
    <>
      <meta httpEquiv="refresh" content="0; url=/about/" />
      <div className="container mx-auto px-4 py-12 max-w-2xl text-stone-600">
        Contact info has moved to{' '}
        <Link href="/about/" className="text-amber-700 underline underline-offset-4 hover:text-amber-900">
          the About page
        </Link>
        .
      </div>
    </>
  )
}
