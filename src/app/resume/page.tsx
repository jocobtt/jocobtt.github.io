// src/app/resume/page.tsx
export default function Resume() {
  return (
    <div className="resume bg-stone-50 min-h-screen">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-stone-900 mb-3 font-serif">Jacob Braswell</h1>
            <p className="text-2xl text-amber-700 mb-4 font-semibold">Staff AI Engineer</p>
            <div className="inline-flex items-center gap-2 bg-stone-900 text-white px-4 py-1.5 rounded-full text-sm font-medium mb-6">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              Active Secret Security Clearance
            </div>
            <div className="text-stone-600 space-y-2">
              <p>Vienna, VA</p>
              <div className="flex flex-wrap justify-center gap-4 text-sm">
                <a
                  href="mailto:jacob.braswell00@gmail.com"
                  className="text-amber-700 hover:text-amber-900 hover:underline"
                >
                  jacob.braswell00@gmail.com
                </a>
                <span className="text-stone-400">|</span>
                <a
                  href="https://www.linkedin.com/in/jacob-braswell/"
                  className="text-amber-700 hover:text-amber-900 hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>
                <span className="text-stone-400">|</span>
                <a
                  href="https://github.com/jocobtt"
                  className="text-amber-700 hover:text-amber-900 hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
              </div>
            </div>
            <a
              href="/Jacob_Braswell_Resume.pdf"
              download
              className="print:hidden inline-flex items-center gap-2 mt-6 bg-amber-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-amber-700 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Download PDF
            </a>
          </div>

          {/* Summary */}
          <p className="text-lg text-stone-700 leading-relaxed mb-12 text-center max-w-3xl mx-auto">
            Staff AI Engineer building production AI systems: multi-agent workflows, RAG, LLM evaluation, and
            interpretability for federal customers. I own the full lifecycle, from model internals and GPU serving
            (CUDA and ROCm) to secure, GitOps-managed delivery on air-gapped and AWS GovCloud Kubernetes.
          </p>

          {/* Experience Section */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-stone-900 mb-8 font-serif border-b-2 border-stone-200 pb-2">
              Experience
            </h2>

            <div className="space-y-8">
              <div className="border-l-4 border-amber-500 pl-6">
                <h3 className="text-xl font-bold text-stone-900">
                  Seekr · <span className="text-amber-700">Staff AI Engineer</span>
                </h3>
                <p className="text-stone-500 italic mb-3">January 2026 – Present</p>
                <ul className="text-stone-700 space-y-2 list-disc pl-5 marker:text-stone-400">
                  <li>Built a mechanistic-interpretability and adversarial-testing platform for open-weight LLMs (PyTorch, FastAPI, React): activation capture and steering, refusal-direction analysis, and jailbreak assessment; made it portable across NVIDIA CUDA and AMD ROCm with int8/int4 loading and an S3-backed model cache on Kubernetes</li>
                  <li>Led a production FOIA redaction platform for a federal customer, combining LLM, NER, and rule-based candidates with confidence scoring and a reviewer-feedback loop; delivered with FIPS/Chainguard images, multi-tenant isolation, and AI-governance documentation</li>
                  <li>Built a production enterprise policy RAG assistant on a custom multi-provider tool-calling agent harness (SeekrFlow, AWS Bedrock): OpenSearch hybrid retrieval, reranking, citation grounding, LLM-as-judge evaluation, and an NLI-based attribution scorer for explainability</li>
                  <li>Designed multi-agent systems with human-in-the-loop feedback and explainability: a maritime platform fusing passive acoustic detections with AIS traffic to flag AIS-dark vessels, and a financial compliance-review system with an orchestrator, five specialist agents, and guardrails that verify cited rule IDs</li>
                  <li>Ran GitOps (Kustomize, Helm, ArgoCD) for 13 production AI applications across multiple clouds, with air-gapped promotion through GitLab CI; contributed agentic evaluators (NIST AI RMF) to an AI model-vetting platform</li>
                </ul>
              </div>

              <div className="border-l-4 border-amber-500 pl-6">
                <h3 className="text-xl font-bold text-stone-900">
                  Booz Allen Hamilton · <span className="text-amber-700">MLOps Engineer</span>
                </h3>
                <p className="text-stone-500 italic mb-3">April 2023 – December 2025</p>
                <ul className="text-stone-700 space-y-2 list-disc pl-5 marker:text-stone-400">
                  <li>Architected an agentic contract co-authoring platform (Python, FastAPI, pydantic-ai, open-weight LLMs); domain knowledge graphs tie contract provisions to outcome-based milestones and drive context-aware document rewriting</li>
                  <li>Architected an IaC-managed multi-cluster MLOps platform on AWS GovCloud using KServe for inference and Karpenter for GPU node right-sizing; cut infrastructure costs 20% and shortened time-to-production for large model deployments</li>
                  <li>Designed GitOps pipelines (ArgoCD, Jenkins) for container image testing, building, and release, and delivered STIG-hardened container frameworks that enforce security and compliance on EKS</li>
                  <li>Built and maintained IaC for an EKS-hosted Jenkins CI/CD instance, with GitHub Actions managing and deploying the IaC state</li>
                  <li>Mentored cross-functional squads (aiSSEMBLE) on MLOps, CI/CD design, and turning open-source GenAI research into production microservices</li>
                </ul>
              </div>

              <div className="border-l-4 border-amber-500 pl-6">
                <h3 className="text-xl font-bold text-stone-900">
                  Collibra · <span className="text-amber-700">MLOps Engineer</span>
                </h3>
                <p className="text-stone-500 italic mb-3">December 2021 – April 2023</p>
                <ul className="text-stone-700 space-y-2 list-disc pl-5 marker:text-stone-400">
                  <li>Built Jenkins CI/CD pipelines that ran Terraform to stand up multi-node clusters serving hundreds of ML models, build custom container images, and automate code pipelines</li>
                  <li>Deployed Kubeflow via Helm and delivered several end-to-end ML use cases; integrated Apache Airflow for ETL and feature-engineering pipelines</li>
                  <li>Built an enterprise asset recommender on OpenSearch, FAISS, and FastAPI for real-time similarity search over high-dimensional data</li>
                  <li>Built evaluation, logging, and monitoring pipelines (CloudWatch, Lambda) for latency, uptime, and drift; set SLOs and SLAs, alerting, and automated retraining schedules</li>
                  <li>Maintained a FedRAMP AWS EKS environment by patching container images against CVE reports and rotating nodes; onboarded and mentored junior engineers and technical sales staff</li>
                </ul>
              </div>

              <div className="border-l-4 border-amber-500 pl-6">
                <h3 className="text-xl font-bold text-stone-900">
                  SAS Institute · <span className="text-amber-700">Solutions Architect</span>
                </h3>
                <p className="text-stone-500 italic mb-3">July 2019 – December 2021</p>
                <ul className="text-stone-700 space-y-2 list-disc pl-5 marker:text-stone-400">
                  <li>Built Azure-based MLOps training environments and courses for hundreds of customers and employees</li>
                  <li>Used Terraform and Kubernetes to deploy GCP and AWS microservice applications for hundreds of users, monitored with Prometheus, Grafana, and Thanos</li>
                  <li>Deployed Cloud Custodian governance across internal AWS, Azure, and GCP accounts to enforce policy and control cost</li>
                  <li>Integrated ML models through APIs to set up CI/CD for training, deployment, and retraining</li>
                  <li>Mentored MLOps work across LATAM and North America, and ran two intern cohorts</li>
                </ul>
              </div>

              <div className="border-l-4 border-stone-300 pl-6">
                <h3 className="text-xl font-bold text-stone-900">
                  North Carolina State University · <span className="text-stone-600">Course Manager</span>
                </h3>
                <p className="text-stone-500 italic mb-3">April 2019 – July 2021</p>
                <ul className="text-stone-700 space-y-2 list-disc pl-5 marker:text-stone-400">
                  <li>Managed MBA courses in data-driven decision making; built learning resources and homework solutions in LaTeX, Python, and R</li>
                </ul>
              </div>

              <div className="border-l-4 border-stone-300 pl-6">
                <h3 className="text-xl font-bold text-stone-900">
                  Lawrence Livermore National Laboratory · <span className="text-stone-600">Data Scientist (Capstone)</span>
                </h3>
                <p className="text-stone-500 italic mb-3">November 2018 – May 2019</p>
                <ul className="text-stone-700 space-y-2 list-disc pl-5 marker:text-stone-400">
                  <li>Built TensorFlow CNN and GAN models to predict parameters from fusion images; deployed models in Docker containers for a VR simulator</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Education Section */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-stone-900 mb-8 font-serif border-b-2 border-stone-200 pb-2">
              Education
            </h2>
            <div className="bg-white rounded-xl p-6 border border-stone-200">
              <h3 className="text-xl font-bold text-stone-900">
                Brigham Young University · <span className="text-amber-700">Applied Statistics and Analytics</span>
              </h3>
              <p className="text-stone-500 italic mb-3">2015 – 2019</p>
              <p className="text-stone-700">
                <strong>Relevant Coursework:</strong> Machine Learning, Deep Learning, NLP, Computer Vision, Bayesian Statistics
              </p>
              <p className="text-stone-700 mt-2">
                <strong>Activities:</strong> President, BYU Data Science Club · Volunteer missionary, The Church of Jesus Christ of Latter-day Saints, Japan
              </p>
            </div>
          </section>

          {/* Technical Skills Section */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-stone-900 mb-8 font-serif border-b-2 border-stone-200 pb-2">
              Technical Skills
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-lg p-4 border border-stone-200">
                <h4 className="font-semibold mb-2 text-sm uppercase tracking-wide text-amber-700">LLM &amp; Agents</h4>
                <div className="flex flex-wrap gap-2">
                  {['Agentic AI', 'Agent harness engineering', 'Multi-agent orchestration', 'RAG', 'GraphRAG', 'Knowledge graphs', 'Tool calling', 'pydantic-ai', 'pydantic-graph', 'LangChain', 'LlamaIndex', 'Hugging Face', 'Guardrails', 'Human-in-the-loop', 'Fine-tuning (LoRA)', 'LLMOps'].map(s => (
                    <span key={s} className="bg-amber-50 text-amber-800 px-2 py-0.5 rounded text-sm border border-amber-200">{s}</span>
                  ))}
                </div>
              </div>
              <div className="bg-white rounded-lg p-4 border border-stone-200">
                <h4 className="font-semibold mb-2 text-sm uppercase tracking-wide text-amber-700">Evaluation &amp; Interpretability</h4>
                <div className="flex flex-wrap gap-2">
                  {['LLM-as-judge', 'Agent evaluation', 'Ragas', 'Mechanistic interpretability', 'Activation steering', 'Explainability', 'NIST AI RMF'].map(s => (
                    <span key={s} className="bg-amber-50 text-amber-800 px-2 py-0.5 rounded text-sm border border-amber-200">{s}</span>
                  ))}
                </div>
              </div>
              <div className="bg-white rounded-lg p-4 border border-stone-200">
                <h4 className="font-semibold mb-2 text-sm uppercase tracking-wide text-amber-700">Retrieval</h4>
                <div className="flex flex-wrap gap-2">
                  {['Vector search', 'Embeddings', 'Reranking', 'Hybrid search', 'OpenSearch', 'FAISS'].map(s => (
                    <span key={s} className="bg-stone-100 text-stone-700 px-2 py-0.5 rounded text-sm border border-stone-200">{s}</span>
                  ))}
                </div>
              </div>
              <div className="bg-white rounded-lg p-4 border border-stone-200">
                <h4 className="font-semibold mb-2 text-sm uppercase tracking-wide text-amber-700">ML &amp; Data</h4>
                <div className="flex flex-wrap gap-2">
                  {['Python', 'PyTorch', 'Transformers', 'bitsandbytes', 'spaCy / NER', 'PyMC', 'scikit-learn', 'R', 'SQL'].map(s => (
                    <span key={s} className="bg-stone-100 text-stone-700 px-2 py-0.5 rounded text-sm border border-stone-200">{s}</span>
                  ))}
                </div>
              </div>
              <div className="bg-white rounded-lg p-4 border border-stone-200">
                <h4 className="font-semibold mb-2 text-sm uppercase tracking-wide text-amber-700">GPU &amp; Serving</h4>
                <div className="flex flex-wrap gap-2">
                  {['NVIDIA CUDA', 'AMD ROCm', 'KServe', 'Karpenter'].map(s => (
                    <span key={s} className="bg-amber-50 text-amber-800 px-2 py-0.5 rounded text-sm border border-amber-200">{s}</span>
                  ))}
                </div>
              </div>
              <div className="bg-white rounded-lg p-4 border border-stone-200">
                <h4 className="font-semibold mb-2 text-sm uppercase tracking-wide text-amber-700">Backend</h4>
                <div className="flex flex-wrap gap-2">
                  {['FastAPI', 'Next.js', 'TypeScript', 'PostgreSQL + Apache AGE', 'Alembic', 'MongoDB', 'MySQL'].map(s => (
                    <span key={s} className="bg-stone-100 text-stone-700 px-2 py-0.5 rounded text-sm border border-stone-200">{s}</span>
                  ))}
                </div>
              </div>
              <div className="bg-white rounded-lg p-4 border border-stone-200">
                <h4 className="font-semibold mb-2 text-sm uppercase tracking-wide text-amber-700">Cloud &amp; Infrastructure</h4>
                <div className="flex flex-wrap gap-2">
                  {['AWS (GovCloud, EKS)', 'OCI (OKE)', 'GCP', 'Azure', 'Terraform', 'Terragrunt', 'Crossplane'].map(s => (
                    <span key={s} className="bg-stone-100 text-stone-700 px-2 py-0.5 rounded text-sm border border-stone-200">{s}</span>
                  ))}
                </div>
              </div>
              <div className="bg-white rounded-lg p-4 border border-stone-200">
                <h4 className="font-semibold mb-2 text-sm uppercase tracking-wide text-amber-700">Delivery</h4>
                <div className="flex flex-wrap gap-2">
                  {['Kubernetes', 'Helm', 'Kustomize', 'ArgoCD', 'FluxCD', 'GitLab CI', 'GitHub Actions', 'Jenkins', 'Docker', 'containerd'].map(s => (
                    <span key={s} className="bg-amber-50 text-amber-800 px-2 py-0.5 rounded text-sm border border-amber-200">{s}</span>
                  ))}
                </div>
              </div>
              <div className="bg-white rounded-lg p-4 border border-stone-200">
                <h4 className="font-semibold mb-2 text-sm uppercase tracking-wide text-amber-700">MLOps</h4>
                <div className="flex flex-wrap gap-2">
                  {['Kubeflow', 'Metaflow', 'MLflow', 'Airflow'].map(s => (
                    <span key={s} className="bg-stone-100 text-stone-700 px-2 py-0.5 rounded text-sm border border-stone-200">{s}</span>
                  ))}
                </div>
              </div>
              <div className="bg-white rounded-lg p-4 border border-stone-200">
                <h4 className="font-semibold mb-2 text-sm uppercase tracking-wide text-amber-700">Observability</h4>
                <div className="flex flex-wrap gap-2">
                  {['Prometheus', 'Grafana', 'Thanos', 'CloudWatch'].map(s => (
                    <span key={s} className="bg-stone-100 text-stone-700 px-2 py-0.5 rounded text-sm border border-stone-200">{s}</span>
                  ))}
                </div>
              </div>
              <div className="bg-white rounded-lg p-4 border border-stone-200">
                <h4 className="font-semibold mb-2 text-sm uppercase tracking-wide text-amber-700">Security &amp; Compliance</h4>
                <div className="flex flex-wrap gap-2">
                  {['FIPS', 'STIG', 'Chainguard images', 'FedRAMP', 'Air-gapped deployment', 'Keycloak / JWT'].map(s => (
                    <span key={s} className="bg-amber-50 text-amber-800 px-2 py-0.5 rounded text-sm border border-amber-200">{s}</span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Certifications Section */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-stone-900 mb-8 font-serif border-b-2 border-stone-200 pb-2">
              Certifications
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {['AWS ML Specialty', 'Certified Kubernetes Administrator', 'GCP Associate Cloud Engineer', 'Azure Fundamentals (AZ-900)'].map((cert) => (
                <div key={cert} className="flex items-center space-x-3 bg-white rounded-lg p-4 border border-stone-200">
                  <div className="w-2 h-2 bg-amber-500 rounded-full flex-shrink-0"></div>
                  <span className="text-stone-700 font-medium">{cert}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Personal Projects Section */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-stone-900 mb-8 font-serif border-b-2 border-stone-200 pb-2">
              Personal Projects
            </h2>
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 border border-stone-200">
                <h3 className="text-xl font-bold text-stone-900 mb-2">
                  <a href="https://chatbom.ai" target="_blank" rel="noopener noreferrer" className="hover:text-amber-700 hover:underline">
                    ChatBom.AI ↗
                  </a>
                </h3>
                <p className="text-stone-700">
                  RAG web application leveraging a large embedded text corpus using Langchain,
                  Next.js, React, and Pinecone for intelligent document querying and conversation.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 border border-stone-200">
                <h3 className="text-xl font-bold text-stone-900 mb-2">
                  <a href="https://roastmycv.app" target="_blank" rel="noopener noreferrer" className="hover:text-amber-700 hover:underline">
                    RoastMyCV ↗
                  </a>
                </h3>
                <p className="text-stone-700">
                  AI-powered resume critiquing tool providing personalized feedback using
                  generative AI, Langchain, Next.js, and React to help job seekers improve their resumes.
                </p>
              </div>
            </div>
          </section>

        </div>
      </div>
    </div>
  )
}
