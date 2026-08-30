import { ArrowRight, Brain, Cpu, Sparkles } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import TiltCard from './TiltCard';

export default function Hero() {
  const statCards = [
    { label: 'ML systems shipped', value: '03', offset: 'top-6 -left-6' },
    { label: 'Peak model accuracy', value: '90%', offset: 'bottom-8 -left-4' },
    { label: 'Efficiency gains', value: '60%', offset: 'top-12 -right-6' },
  ];

  return (
    <section id="about" className="relative overflow-hidden pt-28 md:pt-36">
      <div className="page-shell">
        <div className="grid items-center gap-16 border-grid pb-14 pt-6 lg:grid-cols-[1.08fr_0.92fr] lg:pb-20">
          <div className="space-y-10">
            <div className="space-y-5">
              <div className="eyebrow">ML / AI Engineer - Meerut, India</div>
              <div className="max-w-[720px]">
                <h1 className="text-[clamp(4rem,9vw,8.3rem)] font-semibold uppercase leading-[0.88] tracking-[-0.07em] text-[var(--text-primary)]">
                  Bakhtiar
                </h1>
                <h1 className="text-[clamp(4rem,9vw,8.3rem)] font-semibold uppercase leading-[0.88] tracking-[-0.07em] text-[var(--accent)]">
                  Siddiqui
                </h1>
              </div>
            </div>

            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
              <p className="max-w-xl text-lg leading-9 text-[var(--text-secondary)] md:text-[1.35rem]">
                I ship end-to-end machine learning systems from data pipelines and
                model training to production-ready interfaces with a bias for
                motion, clarity, and real-world deployment.
              </p>

              <div className="panel flex flex-col justify-between gap-6 p-6">
                <div className="eyebrow text-[10px]">Current Focus</div>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Brain className="mt-1 h-4 w-4 text-[var(--accent)]" />
                    <p className="text-sm leading-7 text-[var(--text-secondary)]">
                      NLP retrieval systems, computer vision pipelines, and agentic
                      AI interfaces that feel fast and readable.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Cpu className="mt-1 h-4 w-4 text-[var(--accent)]" />
                    <p className="text-sm leading-7 text-[var(--text-secondary)]">
                      Building portfolio projects with measurable gains across
                      accuracy, screening efficiency, and inference speed.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a href="#projects" className="button-primary">
                View Work
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
              <a href="#live-demo" className="button-secondary">
                Interactive Demo
                <Sparkles className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="flex items-center gap-4 pt-2">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="border border-white/10 p-3 text-[var(--text-secondary)] transition hover:border-[rgba(242,168,28,0.22)] hover:text-[var(--text-primary)]"
              >
                <GithubIcon className="h-5 w-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="border border-white/10 p-3 text-[var(--text-secondary)] transition hover:border-[rgba(242,168,28,0.22)] hover:text-[var(--text-primary)]"
              >
                <LinkedinIcon className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <TiltCard className="relative w-full max-w-[560px]">
              <div className="panel-strong relative overflow-hidden border border-[rgba(242,168,28,0.18)] p-6">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(255,255,255,0.06),transparent_38%)]" />
                <div className="absolute left-1/2 top-1/2 h-[75%] w-[75%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[rgba(255,255,255,0.04)] blur-sm" />
                <div className="absolute left-6 top-1/2 hidden h-16 w-16 -translate-y-1/2 grid-cols-4 gap-1 opacity-40 md:grid">
                  {Array.from({ length: 16 }).map((_, index) => (
                    <span key={index} className="h-1.5 w-1.5 rounded-full bg-white/40" />
                  ))}
                </div>

                <div className="relative mx-auto max-w-[430px] overflow-hidden border border-white/6">
                  <img
                    src="/assets/avatar.png"
                    alt="Bakhtiar Siddiqui"
                    className="aspect-[4/4.8] w-full object-cover"
                  />
                </div>

                <div className="absolute bottom-6 left-6 border border-[rgba(242,168,28,0.2)] bg-[rgba(242,168,28,0.96)] px-5 py-3 font-mono text-[11px] uppercase tracking-[0.38em] text-[#0a0f16]">
                  Available for roles
                </div>
              </div>
            </TiltCard>

            {statCards.map((card, index) => (
              <div
                key={card.label}
                className={`panel absolute hidden w-44 p-4 lg:block ${card.offset} ${
                  index % 2 === 0 ? 'float-slow' : 'float-delay'
                }`}
              >
                <div className="font-mono text-[10px] uppercase tracking-[0.36em] text-[var(--text-muted)]">
                  {card.label}
                </div>
                <div className="mt-3 text-3xl font-semibold tracking-[-0.06em] text-[var(--text-primary)]">
                  {card.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
