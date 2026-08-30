import { Award, GraduationCap, Target, Zap } from 'lucide-react';

export default function Metrics() {
  const stats = [
    {
      icon: Target,
      value: '3',
      label: 'ML Systems Shipped',
      description: 'NLP, CV, and data-heavy product work built independently',
    },
    {
      icon: Zap,
      value: '90%',
      label: 'Model Accuracy',
      description: 'Peak accuracy across resume matching and face recognition',
    },
    {
      icon: Award,
      value: '60%',
      label: 'Efficiency Gains',
      description: 'Measured through latency reduction and screening automation',
    },
    {
      icon: GraduationCap,
      value: '7.98',
      label: 'Current GPA',
      description: 'B.Tech Computer Science, AI/ML track, graduating 2027',
    },
  ];

  const keywords = [
    'Algorithmic Precision',
    'Computer Vision',
    'NLP Systems',
    'Generative AI',
    'Decision-Ready Products',
    'Data Pipelines',
  ];

  return (
    <section className="section-pad pb-8 pt-12">
      <div className="page-shell">
        <div className="border-grid grid gap-px overflow-hidden bg-white/5 lg:grid-cols-4">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div key={idx} className="panel border-0 px-7 py-8">
                <div className="flex items-start gap-4">
                  <div className="border border-[rgba(242,168,28,0.16)] bg-[rgba(242,168,28,0.08)] p-3 text-[var(--accent)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-5xl font-semibold tracking-[-0.08em] text-[var(--text-primary)]">
                      {stat.value}
                    </div>
                    <div className="mt-2 font-mono text-[11px] uppercase tracking-[0.38em] text-[var(--text-muted)]">
                      {stat.label}
                    </div>
                    <div className="mt-4 max-w-xs text-sm leading-7 text-[var(--text-secondary)]">
                      {stat.description}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 overflow-hidden border-y border-white/10 py-6">
          <div className="marquee-track">
            {[...keywords, ...keywords].map((item, index) => (
              <div
                key={`${item}-${index}`}
                className="mr-8 flex items-center gap-8 whitespace-nowrap text-3xl uppercase tracking-[-0.05em] text-[var(--text-primary)] md:text-5xl"
              >
                <span>{item}</span>
                <span className="text-xl text-[var(--accent)]">✦</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
