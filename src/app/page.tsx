// src/app/page.tsx (Home page)
import Link from 'next/link'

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

export default function Home() {
  return (
    <main className="container mx-auto px-4 py-16 md:py-24">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-stone-900 font-serif mb-3">Jacob Braswell</h1>
        <p className="text-stone-500 mb-10">Staff AI Engineer at Seekr · Vienna, VA</p>

        {/* TODO(jacob): rewrite this line and the paragraph below in your own words */}
        <p className="text-2xl text-stone-900 font-serif leading-snug mb-6">
          I make LLMs work in places where they can&apos;t call home.
        </p>
        <p className="text-lg text-stone-700 leading-relaxed mb-12">
          I build the AI side of the system (agents, retrieval, evaluation, interpretability) and the
          infrastructure it runs on (GPUs, Kubernetes, air-gapped delivery), mostly for federal customers.
          Before Seekr I spent several years doing MLOps at Booz Allen, Collibra, and SAS.
        </p>

        <section className="grid sm:grid-cols-2 gap-8 mb-12">
          {work.map(({ heading, items }) => (
            <div key={heading}>
              <h2 className="text-sm font-semibold uppercase tracking-wide text-amber-700 mb-3">{heading}</h2>
              <ul className="space-y-2 text-stone-700">
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        {/* TODO(jacob): keep this current; a stale "Now" section is worse than none */}
        <section className="mb-12">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-amber-700 mb-3">Now</h2>
          <ul className="space-y-2 text-stone-700">
            <li>
              Building edgecheck, a tool that measures what quantized models really do on a given device:
              speed, memory, and quality loss.
            </li>
          </ul>
        </section>

        <p className="text-stone-700">
          More on the <Link href="/about" className="text-amber-700 underline underline-offset-4 hover:text-amber-900">about</Link> page,
          or see my <Link href="/resume" className="text-amber-700 underline underline-offset-4 hover:text-amber-900">resume</Link>.
        </p>
      </div>
    </main>
  )
}
