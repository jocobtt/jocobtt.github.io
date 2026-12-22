// src/app/about/page.tsx
import Image from 'next/image'

export default function About() {
  return (
    <main>
      <header className="bg-brand text-paper">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 pt-12 pb-14">
          <h1 className="text-5xl sm:text-7xl font-black tracking-tight">About</h1>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-4 sm:px-6 py-14 sm:py-20 grid gap-12 md:grid-cols-[1fr_20rem]">
        <div className="text-xl leading-relaxed space-y-6">
          {/* TODO(jacob): rewrite this opening in your own voice */}
          <p>
            I studied statistics at BYU, then spent most of the next several years on the infrastructure
            side of machine learning: training environments at SAS, MLOps at Collibra, and GPU platforms on
            AWS GovCloud at Booz Allen.
          </p>

          <p>
            At Seekr I work on both halves of the problem. On the AI side that means multi-agent systems,
            retrieval, evaluation, and interpretability: getting agents to cite real evidence, measuring
            whether a RAG system answers from its sources, and looking inside open-weight models to see why
            they refuse or comply.
          </p>

          <p>
            On the infrastructure side it means making those systems run on whatever hardware is available,
            NVIDIA or AMD, inside environments where nothing can call home and every dependency and deployment
            has to be accounted for.
          </p>

          <p>
            Outside of work I run and hike trails, cook, and bike around the DC area.
          </p>
        </div>

        <figure className="md:row-span-2">
          <Image
            src="/img/Iceland.jpg"
            alt="Hiking in Iceland"
            width={640}
            height={687}
            className="w-full max-w-sm h-auto rounded-lg border-4 border-brand"
            priority
          />
          <figcaption className="text-muted mt-3">Hiking in Iceland</figcaption>
        </figure>

        <section>
          <h2 className="blaze text-2xl font-black text-brand mb-3">Get in touch</h2>
          <p className="text-xl leading-relaxed break-words">
            Email is best:{' '}
            <a href="mailto:jacob.braswell00@gmail.com" className="link">
              jacob.braswell00@gmail.com
            </a>
            . I&apos;m also on{' '}
            <a href="https://www.linkedin.com/in/jacob-braswell/" target="_blank" rel="noopener noreferrer" className="link">
              LinkedIn
            </a>{' '}
            and{' '}
            <a href="https://github.com/jocobtt" target="_blank" rel="noopener noreferrer" className="link">
              GitHub
            </a>
            .
          </p>
        </section>
      </div>
    </main>
  )
}
