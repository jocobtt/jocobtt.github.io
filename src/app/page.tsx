// src/app/page.tsx (Home page)
import Link from 'next/link'
import Dot from '@/component/Dot'
import TrailMap from '@/component/TrailMap'

const work = [
  {
    heading: 'AI systems',
    items: [
      'Multi-agent systems with tool calling and guardrails',
      'RAG: hybrid retrieval, reranking, citation grounding',
      'LLM evaluation: LLM-as-judge, attribution scoring, backtesting',
      'Interpretability: activation steering, refusal directions, jailbreak testing',
    ],
  },
  {
    heading: 'Infrastructure',
    items: [
      'GPU serving on NVIDIA CUDA and AMD ROCm',
      'Kubernetes, GitOps, and Terraform',
      'Air-gapped delivery with FIPS, STIG, and Chainguard images',
    ],
  },
]

const projects = [
  {
    name: 'Commutr',
    href: 'https://github.com/jocobtt/commutr',
    description:
      'A DC commute planner where a deterministic model makes the decision and an LLM is used only where it helps.',
  },
  {
    name: 'Building damage grading',
    href: 'https://github.com/jocobtt/sam-building-damage',
    description:
      'Outlines buildings in satellite imagery and grades their damage, with fine-tuned SAM, ZenML pipelines and measured results.',
  },
]

export default function Home() {
  return (
    <main>
      <header className="bg-brand text-paper">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 pt-14 pb-16 sm:pt-20 sm:pb-24">
          <h1 className="text-xl sm:text-2xl font-extrabold text-highlight">Jacob Braswell</h1>
          <p className="text-paper/75 mb-8">Staff AI Engineer at Seekr<Dot />Vienna, VA</p>

          {/* TODO(jacob): rewrite this line and the paragraph below in your own words */}
          <p className="max-w-4xl text-4xl sm:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight text-balance">
            I make LLMs work in places where they can&apos;t call home.
          </p>
        </div>
      </header>

      <TrailMap />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 py-16 sm:py-20">
        <p className="max-w-3xl text-xl sm:text-2xl leading-relaxed mb-16">
          I build the AI side of the system (agents, retrieval, evaluation, interpretability) and the
          infrastructure it runs on (GPUs, Kubernetes, air-gapped delivery), mostly for federal customers.
          Before Seekr I spent several years doing MLOps at Booz Allen, Collibra, and SAS.
        </p>

        <section className="grid md:grid-cols-2 gap-12 mb-12">
          {work.map(({ heading, items }) => (
            <div key={heading}>
              <h2 className="blaze text-2xl font-black text-brand mb-4">{heading}</h2>
              <ul className="border-t-2 border-brand">
                {items.map((item) => (
                  <li key={item} className="border-b border-line py-3 text-lg leading-snug">{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="mb-12">
          <h2 className="blaze text-2xl font-black text-brand mb-4">Projects</h2>
          <ul className="grid md:grid-cols-2 gap-x-12 border-t-2 border-brand">
            {projects.map(({ name, href, description }) => (
              <li key={name} className="pt-4">
                <h3 className="text-xl font-extrabold mb-1">
                  <a href={href} target="_blank" rel="noopener noreferrer" className="link">
                    {name} ↗
                  </a>
                </h3>
                <p className="text-lg leading-snug">{description}</p>
              </li>
            ))}
          </ul>
        </section>

        <p className="text-lg">
          More on the <Link href="/about" className="link">about</Link> page,
          or see my <Link href="/resume" className="link">resume</Link>.
        </p>
      </div>
    </main>
  )
}
