// src/app/about/page.tsx
import Image from 'next/image'

export default function About() {
  return (
    <main className="container mx-auto px-4 py-16">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-stone-900 font-serif mb-10">About</h1>

        <div className="text-lg leading-relaxed space-y-6 text-stone-700">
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

        <figure className="mt-12">
          <Image
            src="/img/Iceland.jpg"
            alt="Hiking in Iceland"
            width={640}
            height={687}
            className="rounded-lg max-w-sm"
            priority
          />
          <figcaption className="text-sm text-stone-500 mt-2">Hiking in Iceland</figcaption>
        </figure>

        <section className="mt-12 border-t border-stone-200 pt-8">
          <h2 className="text-xl font-bold text-stone-900 font-serif mb-3">Get in touch</h2>
          <p className="text-stone-700 leading-relaxed">
            Email is best:{' '}
            <a href="mailto:jacob.braswell00@gmail.com" className="text-amber-700 underline underline-offset-4 hover:text-amber-900">
              jacob.braswell00@gmail.com
            </a>
            . I&apos;m also on{' '}
            <a href="https://www.linkedin.com/in/jacob-braswell/" target="_blank" rel="noopener noreferrer" className="text-amber-700 underline underline-offset-4 hover:text-amber-900">
              LinkedIn
            </a>{' '}
            and{' '}
            <a href="https://github.com/jocobtt" target="_blank" rel="noopener noreferrer" className="text-amber-700 underline underline-offset-4 hover:text-amber-900">
              GitHub
            </a>
            .
          </p>
        </section>
      </div>
    </main>
  )
}
