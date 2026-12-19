const links = [
  { href: 'mailto:jacob.braswell00@gmail.com', label: 'Email' },
  { href: 'https://www.linkedin.com/in/jacob-braswell/', label: 'LinkedIn' },
  { href: 'https://github.com/jocobtt', label: 'GitHub' },
  { href: 'https://x.com/brazz_j', label: 'X' },
]

export default function Footer() {
  return (
    <footer className="bg-brand text-paper/75 py-10">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 flex flex-wrap justify-between gap-4">
        <nav className="flex gap-6">
          {links.map(({ href, label }) => (
            <a
              key={label}
              href={href}
              className="font-semibold hover:text-highlight"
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
