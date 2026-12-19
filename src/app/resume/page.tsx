// src/app/resume/page.tsx
import { Fragment } from 'react'
import Dot from '@/component/Dot'

const jobs = [
  {
    org: 'Seekr',
    role: 'Staff AI Engineer',
    dates: 'January 2026 – Present',
    points: [
      'Built a mechanistic-interpretability and adversarial-testing platform for open-weight LLMs (PyTorch, FastAPI, React): activation capture and steering, refusal-direction analysis, and jailbreak assessment; made it portable across NVIDIA CUDA and AMD ROCm with int8/int4 loading and an S3-backed model cache on Kubernetes',
      'Led a production FOIA redaction platform for a federal customer, combining LLM, NER, and rule-based candidates with confidence scoring and a reviewer-feedback loop; delivered with FIPS/Chainguard images, multi-tenant isolation, and AI-governance documentation',
      'Built a production enterprise policy RAG assistant on a custom multi-provider tool-calling agent harness (SeekrFlow, AWS Bedrock): OpenSearch hybrid retrieval, reranking, citation grounding, LLM-as-judge evaluation, and an NLI-based attribution scorer for explainability',
      'Designed multi-agent systems with human-in-the-loop feedback and explainability: a maritime platform fusing passive acoustic detections with AIS traffic to flag AIS-dark vessels, and a financial compliance-review system with an orchestrator, five specialist agents, and guardrails that verify cited rule IDs',
      'Ran GitOps (Kustomize, Helm, ArgoCD) for 13 production AI applications across multiple clouds, with air-gapped promotion through GitLab CI; contributed agentic evaluators (NIST AI RMF) to an AI model-vetting platform',
    ],
  },
  {
    org: 'Booz Allen Hamilton',
    role: 'MLOps Engineer',
    dates: 'April 2023 – December 2025',
    points: [
      'Architected an agentic contract co-authoring platform (Python, FastAPI, pydantic-ai, open-weight LLMs); domain knowledge graphs tie contract provisions to outcome-based milestones and drive context-aware document rewriting',
      'Architected an IaC-managed multi-cluster MLOps platform on AWS GovCloud using KServe for inference and Karpenter for GPU node right-sizing; cut infrastructure costs 20% and shortened time-to-production for large model deployments',
      'Designed GitOps pipelines (ArgoCD, Jenkins) for container image testing, building, and release, and delivered STIG-hardened container frameworks that enforce security and compliance on EKS',
      'Built and maintained IaC for an EKS-hosted Jenkins CI/CD instance, with GitHub Actions managing and deploying the IaC state',
      'Mentored cross-functional squads (aiSSEMBLE) on MLOps, CI/CD design, and turning open-source GenAI research into production microservices',
    ],
  },
  {
    org: 'Collibra',
    role: 'MLOps Engineer',
    dates: 'December 2021 – April 2023',
    points: [
      'Built Jenkins CI/CD pipelines that ran Terraform to stand up multi-node clusters serving hundreds of ML models, build custom container images, and automate code pipelines',
      'Deployed Kubeflow via Helm and delivered several end-to-end ML use cases; integrated Apache Airflow for ETL and feature-engineering pipelines',
      'Built an enterprise asset recommender on OpenSearch, FAISS, and FastAPI for real-time similarity search over high-dimensional data',
      'Built evaluation, logging, and monitoring pipelines (CloudWatch, Lambda) for latency, uptime, and drift; set SLOs and SLAs, alerting, and automated retraining schedules',
      'Maintained a FedRAMP AWS EKS environment by patching container images against CVE reports and rotating nodes; onboarded and mentored junior engineers and technical sales staff',
    ],
  },
  {
    org: 'SAS Institute',
    role: 'Solutions Architect',
    dates: 'July 2019 – December 2021',
    points: [
      'Built Azure-based MLOps training environments and courses for hundreds of customers and employees',
      'Used Terraform and Kubernetes to deploy GCP and AWS microservice applications for hundreds of users, monitored with Prometheus, Grafana, and Thanos',
      'Deployed Cloud Custodian governance across internal AWS, Azure, and GCP accounts to enforce policy and control cost',
      'Integrated ML models through APIs to set up CI/CD for training, deployment, and retraining',
      'Mentored MLOps work across LATAM and North America, and ran two intern cohorts',
    ],
  },
  {
    org: 'North Carolina State University',
    role: 'Course Manager',
    dates: 'April 2019 – July 2021',
    points: [
      'Managed MBA courses in data-driven decision making; built learning resources and homework solutions in LaTeX, Python, and R',
    ],
  },
  {
    org: 'Lawrence Livermore National Laboratory',
    role: 'Data Scientist (Capstone)',
    dates: 'November 2018 – May 2019',
    points: [
      'Built TensorFlow CNN and GAN models to predict parameters from fusion images; deployed models in Docker containers for a VR simulator',
    ],
  },
]

const skills = [
  {
    group: 'LLM & Agents',
    items: ['Agentic AI', 'Agent harness engineering', 'Multi-agent orchestration', 'RAG', 'GraphRAG', 'Knowledge graphs', 'Tool calling', 'pydantic-ai', 'pydantic-graph', 'LangChain', 'LlamaIndex', 'Hugging Face', 'Guardrails', 'Human-in-the-loop', 'Fine-tuning (LoRA)', 'LLMOps'],
  },
  {
    group: 'Evaluation & Interpretability',
    items: ['LLM-as-judge', 'Agent evaluation', 'Ragas', 'Mechanistic interpretability', 'Activation steering', 'Explainability', 'NIST AI RMF'],
  },
  {
    group: 'Retrieval',
    items: ['Vector search', 'Embeddings', 'Reranking', 'Hybrid search', 'OpenSearch', 'FAISS'],
  },
  {
    group: 'ML & Data',
    items: ['Python', 'PyTorch', 'Transformers', 'bitsandbytes', 'spaCy / NER', 'PyMC', 'scikit-learn', 'R', 'SQL'],
  },
  {
    group: 'GPU & Serving',
    items: ['NVIDIA CUDA', 'AMD ROCm', 'KServe', 'Karpenter'],
  },
  {
    group: 'Backend',
    items: ['FastAPI', 'Next.js', 'TypeScript', 'PostgreSQL + Apache AGE', 'Alembic', 'MongoDB', 'MySQL'],
  },
  {
    group: 'Cloud & Infrastructure',
    items: ['AWS (GovCloud, EKS)', 'OCI (OKE)', 'GCP', 'Azure', 'Terraform', 'Terragrunt', 'Crossplane'],
  },
  {
    group: 'Delivery',
    items: ['Kubernetes', 'Helm', 'Kustomize', 'ArgoCD', 'FluxCD', 'GitLab CI', 'GitHub Actions', 'Jenkins', 'Docker', 'containerd'],
  },
  {
    group: 'MLOps',
    items: ['Kubeflow', 'Metaflow', 'MLflow', 'Airflow'],
  },
  {
    group: 'Observability',
    items: ['Prometheus', 'Grafana', 'Thanos', 'CloudWatch'],
  },
  {
    group: 'Security & Compliance',
    items: ['FIPS', 'STIG', 'Chainguard images', 'FedRAMP', 'Air-gapped deployment', 'Keycloak / JWT'],
  },
]

const certifications = ['AWS ML Specialty', 'Certified Kubernetes Administrator', 'GCP Associate Cloud Engineer', 'Azure Fundamentals (AZ-900)']

const projects = [
  {
    name: 'ChatBom.AI',
    href: 'https://chatbom.ai',
    description:
      'RAG web application leveraging a large embedded text corpus using Langchain, Next.js, React, and Pinecone for intelligent document querying and conversation.',
  },
  {
    name: 'RoastMyCV',
    href: 'https://roastmycv.app',
    description:
      'AI-powered resume critiquing tool providing personalized feedback using generative AI, Langchain, Next.js, and React to help job seekers improve their resumes.',
  },
]

const contacts = [
  { href: 'mailto:jacob.braswell00@gmail.com', label: 'jacob.braswell00@gmail.com' },
  { href: 'https://www.linkedin.com/in/jacob-braswell/', label: 'LinkedIn' },
  { href: 'https://github.com/jocobtt', label: 'GitHub' },
]

const sectionTitle = 'blaze text-3xl font-black text-brand border-b-2 border-brand pb-2 mb-8 print:mb-2 print:pb-1 print:text-xl'
const columns = 'sm:grid sm:grid-cols-[13rem_1fr] sm:gap-8'

export default function Resume() {
  return (
    <main>
      <header className="bg-brand text-paper print:bg-white print:text-ink">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 pt-12 pb-14 print:p-0">
          <h1 className="text-5xl sm:text-7xl font-black tracking-tight print:text-3xl">Jacob Braswell</h1>
          <p className="text-2xl sm:text-3xl font-semibold text-highlight mb-5 print:text-lg print:text-ink print:mb-1">Staff AI Engineer</p>

          <div className="flex flex-wrap gap-x-6 gap-y-2 items-center text-paper/80 print:text-ink">
            <p className="flex items-center gap-2 font-bold text-white print:text-ink">
              <span aria-hidden="true" className="size-2.5 bg-highlight print:hidden" />
              Active Secret Security Clearance
            </p>
            <p>Vienna, VA</p>
            {contacts.map(({ href, label }) => (
              <a
                key={label}
                href={href}
                className="underline underline-offset-4 break-all hover:text-highlight"
                {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                {label}
              </a>
            ))}
          </div>

          <a
            href="/Jacob_Braswell_Resume.pdf"
            download
            className="print:hidden inline-block mt-8 rounded-md bg-highlight px-6 py-3 font-extrabold text-ink hover:bg-white transition-colors"
          >
            Download PDF
          </a>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-4 sm:px-6 py-14 space-y-16 print:p-0 print:pt-2 print:space-y-2">
        <p className="max-w-3xl text-xl sm:text-2xl leading-relaxed print:max-w-none print:text-base print:leading-snug">
          Staff AI Engineer building production AI systems: multi-agent workflows, RAG, LLM evaluation, and
          interpretability for federal customers. I own the full lifecycle, from model internals and GPU serving
          (CUDA and ROCm) to secure, GitOps-managed delivery on air-gapped and AWS GovCloud Kubernetes.
        </p>

        <section>
          <h2 className={sectionTitle}>Experience</h2>
          <div>
            {jobs.map(({ org, role, dates, points }, i) => (
              <article key={org} className={`${columns} print:break-inside-avoid`}>
                <p className="text-sm font-bold text-muted sm:text-right sm:pt-1.5">{dates}</p>
                {/* The dashed line is the trail; each job is a waypoint on it */}
                <div className="relative mt-2 sm:mt-0 border-l-2 border-dashed border-route pl-6 pb-10 print:pb-2">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[calc(0.5rem+1px)] top-1 size-4 rounded-full border-[3px] border-brand ${i === 0 ? 'bg-route' : 'bg-highlight'}`}
                  />
                  <h3 className="text-2xl font-black leading-tight">{org}</h3>
                  <p className="text-lg font-semibold text-link mb-3 print:mb-1">{role}</p>
                  <ul className="list-disc pl-4 space-y-2 marker:text-contour leading-relaxed print:space-y-0.5 print:leading-snug">
                    {points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section>
          <h2 className={sectionTitle}>Education</h2>
          <div className={columns}>
            <p className="text-sm font-bold text-muted sm:text-right sm:pt-1.5">2015 – 2019</p>
            <div>
              <h3 className="text-2xl font-black leading-tight">Brigham Young University</h3>
              <p className="text-lg font-semibold text-link mb-3 print:mb-1">Applied Statistics and Analytics</p>
              <p>
                <strong>Relevant Coursework:</strong> Machine Learning, Deep Learning, NLP, Computer Vision, Bayesian Statistics
              </p>
              <p className="mt-2 print:mt-0">
                <strong>Activities:</strong> President, BYU Data Science Club<Dot />Volunteer missionary, The Church of Jesus Christ of Latter-day Saints, Japan
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2 className={sectionTitle}>Technical Skills</h2>
          <dl>
            {skills.map(({ group, items }) => (
              <div key={group} className={`${columns} border-b border-line py-3 first:pt-0 print:py-0.5 print:break-inside-avoid`}>
                <dt className="font-extrabold text-brand sm:text-right">{group}</dt>
                <dd className="leading-relaxed print:leading-snug">
                  {items.map((item, i) => (
                    <Fragment key={item}>
                      {i > 0 && <Dot />}
                      {item}
                    </Fragment>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section>
          <h2 className={sectionTitle}>Certifications</h2>
          <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-3 print:gap-y-1">
            {certifications.map((cert) => (
              <li key={cert} className="flex items-center gap-3 text-lg font-semibold">
                <span aria-hidden="true" className="w-2 h-5 shrink-0 rounded-sm bg-highlight print:bg-ink" />
                {cert}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className={sectionTitle}>Personal Projects</h2>
          <div className="grid sm:grid-cols-2 gap-8">
            {projects.map(({ name, href, description }) => (
              <div key={name} className="print:break-inside-avoid">
                <h3 className="text-2xl font-black mb-2 print:mb-0">
                  <a href={href} target="_blank" rel="noopener noreferrer" className="link">
                    {name} ↗
                  </a>
                </h3>
                <p className="leading-relaxed print:leading-snug">{description}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
