// src/components/Navigation.tsx
'use client'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'

const links = [
  { href: '/',        label: 'Home' },
  { href: '/about',   label: 'About' },
  { href: '/resume',  label: 'Resume' },
]

export default function Navigation() {
  // trailingSlash is on, so the path can arrive as "/about/"
  const pathname = usePathname().replace(/(.)\/$/, '$1')

  return (
    <nav className="bg-brand text-paper">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 flex justify-between items-center gap-3 h-16">
        <Link href="/" className="flex items-center gap-2 sm:gap-3">
          <Image
            src="/img/me.png"
            alt=""
            width={36}
            height={36}
            className="rounded-full bg-paper"
          />
          <span className="font-extrabold sm:text-lg whitespace-nowrap">Jacob Braswell</span>
        </Link>

        <div className="flex self-stretch gap-4 sm:gap-8">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? 'page' : undefined}
              className={`flex items-center border-y-4 border-t-transparent text-sm sm:text-base font-semibold transition-colors ${
                pathname === href
                  ? 'border-b-highlight text-white'
                  : 'border-b-transparent text-paper/75 hover:text-white'
              }`}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  )
}
