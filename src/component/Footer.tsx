const links = [
  { href: 'mailto:jacob.braswell00@gmail.com', label: 'Email' },
  { href: 'https://www.linkedin.com/in/jacob-braswell/', label: 'LinkedIn' },
  { href: 'https://github.com/jocobtt', label: 'GitHub' },
  { href: 'https://x.com/brazz_j', label: 'X' },
]

export default function Footer() {
  return (
    <footer className="border-t border-stone-200 py-8 text-sm text-stone-500">
      <div className="container mx-auto px-4 max-w-2xl flex flex-wrap justify-between gap-4">
        <nav className="flex gap-4">
          {links.map(({ href, label }) => (
            <a
              key={label}
              href={href}
              className="hover:text-amber-700"
              {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              {label}
            </a>
          ))}
        </nav>
        <p>&copy; {new Date().getFullYear()} Jacob Braswell</p>
      </div>
    </footer>
  )
}
