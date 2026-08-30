import { Bot, CheckCircle2, Database, Eye } from 'lucide-react';
import TiltCard from './TiltCard';

export default function Capabilities() {
  const domains = [
    {
      number: '01',
      title: 'The Architect',
      subtitle: 'End-to-end machine learning delivery',
      icon: Database,
      description:
        'Final-year CS undergrad engineering ML systems from collection and preprocessing to evaluation, dashboards, and user-facing product layers.',
      highlights: [
        'Owns the full build loop from raw input to shipped interface',
        'Focus on measurable outcomes, not isolated experiments',
      ],
    },
    {
      number: '02',
      title: 'The Stack',
      subtitle: 'Computer vision, NLP, and agents',
      icon: Eye,
      description:
        'Python, OpenCV, TF-IDF, embeddings, scikit-learn, Streamlit, SQL, and API-driven product wiring across multiple applied ML tracks.',
      highlights: [
        'Comfortable across model logic and interface delivery',
        'Strong grounding in data structures and system thinking',
      ],
    },
    {
      number: '03',
      title: 'The Vision',
      subtitle: 'Interactive, decision-ready AI products',
      icon: Bot,
      description:
        'Translating algorithms into intelligent experiences that explain themselves clearly and make technical depth feel approachable.',
      highlights: [
        'Interactive product thinking paired with model execution',
        'Design-led presentation of technical work and benchmarks',
      ],
    },
  ];

  return (
    <section id="capabilities" className="section-pad">
      <div className="page-shell">
        <div className="panel p-7 md:p-8">
          <h3 className="text-xl font-semibold uppercase tracking-[-0.03em] text-[var(--accent)] md:text-2xl">
            What makes the work click
          </h3>
          <p className="mt-3 section-copy max-w-3xl">
            The best portfolio systems are readable at two levels: technically
            sound under the hood and instantly understandable in the interface.
            That balance is the design direction behind this site.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {domains.map((domain) => {
            const Icon = domain.icon;

            return (
              <TiltCard
                key={domain.number}
                className="panel flex h-full flex-col justify-between p-8"
              >
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-5xl text-[var(--accent)]">
                      {domain.number}
                    </span>
                    <div className="border border-[rgba(242,168,28,0.14)] bg-[rgba(242,168,28,0.08)] p-3 text-[var(--accent)]">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-[0.34em] text-[var(--text-muted)]">
                      {domain.subtitle}
                    </div>
                    <h3 className="mt-4 text-3xl font-medium uppercase tracking-[-0.05em] text-[var(--text-primary)]">
                      {domain.title}
                    </h3>
                    <p className="mt-4 text-sm leading-7 text-[var(--text-secondary)]">
                      {domain.description}
                    </p>
                  </div>
                </div>

                <div className="mt-8 space-y-4 border-t border-white/10 pt-6">
                  {domain.highlights.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-3 text-sm text-[var(--text-secondary)]"
                    >
                      <CheckCircle2 className="mt-1 h-4 w-4 text-[var(--accent)]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
