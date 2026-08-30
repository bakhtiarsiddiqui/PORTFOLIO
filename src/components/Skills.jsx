import { Award, Database, Eye, MessageSquareCode, Wrench } from 'lucide-react';

export default function Skills() {
  const skillGroups = [
    {
      icon: Database,
      title: 'Machine Learning',
      skills: [
        'Regression',
        'Classification',
        'Feature Engineering',
        'Model Evaluation & Tuning',
        'Data Preprocessing',
        'Scikit-learn',
      ],
    },
    {
      icon: Eye,
      title: 'Deep Learning / CV',
      skills: [
        'OpenCV',
        'Deep-Learning Embeddings',
        'Face Detection & Recognition',
        'Image Processing',
        'Keras',
      ],
    },
    {
      icon: MessageSquareCode,
      title: 'NLP / Generative AI',
      skills: [
        'TF-IDF Vectorization',
        'Cosine Similarity',
        'Keyword Extraction',
        'Prompt Engineering',
        'RAG (Fundamentals)',
        'LLM API Integration (OpenAI)',
      ],
    },
    {
      icon: Wrench,
      title: 'Data, Backend & Core CS',
      skills: [
        'Python',
        'SQL',
        'R',
        'DSA in Python',
        'Pandas & NumPy',
        'Web Scraping',
        'REST API Integration',
        'Streamlit',
        'Git & GitHub',
      ],
    },
  ];

  return (
    <section id="skills" className="section-pad border-t border-white/10">
      <div className="page-shell">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <div className="eyebrow">Technologies</div>
            <div className="mt-8 space-y-8">
              {skillGroups.map((group) => {
                const Icon = group.icon;

                return (
                  <div key={group.title} className="glass-line pb-7">
                    <div className="mb-5 flex items-center gap-3">
                      <div className="border border-[rgba(242,168,28,0.14)] bg-[rgba(242,168,28,0.08)] p-2.5 text-[var(--accent)]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <h3 className="font-mono text-[13px] uppercase tracking-[0.34em] text-[var(--text-primary)]">
                        {group.title}
                      </h3>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      {group.skills.map((skill) => (
                        <span
                          key={skill}
                          className="border border-white/10 px-4 py-3 text-sm text-[var(--text-secondary)] transition hover:border-[rgba(242,168,28,0.22)] hover:text-[var(--text-primary)]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="space-y-6">
            <div className="eyebrow">Experience & Education</div>

            <div className="panel p-7">
              <div className="flex gap-4">
                <div className="w-28 shrink-0 font-mono text-[13px] uppercase tracking-[0.32em] text-[var(--accent)]">
                  2023 - 2027
                </div>
                <div>
                  <h3 className="text-3xl font-medium tracking-[-0.05em] text-[var(--text-primary)]">
                    B.Tech, Computer Science (AI/ML)
                  </h3>
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.34em] text-[var(--text-muted)]">
                    Intellectual Institute of Management and Technology
                  </p>
                  <p className="mt-5 text-base leading-8 text-[var(--text-secondary)]">
                    GPA 7.98 with focus across advanced ML, DSA, DBMS, and software
                    engineering.
                  </p>
                </div>
              </div>
            </div>

            <div className="panel p-7">
              <div className="flex gap-4">
                <div className="w-28 shrink-0 font-mono text-[13px] uppercase tracking-[0.32em] text-[var(--accent)]">
                  2025
                </div>
                <div>
                  <h3 className="text-3xl font-medium tracking-[-0.05em] text-[var(--text-primary)]">
                    Engineer AI Agents with ADK
                  </h3>
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.34em] text-[var(--text-muted)]">
                    Google Skills
                  </p>
                  <p className="mt-5 text-base leading-8 text-[var(--text-secondary)]">
                    Certification focused on designing agentic AI workflows with
                    the Agent Development Kit.
                  </p>
                </div>
              </div>
            </div>

            <div className="panel p-7">
              <div className="flex gap-4">
                <div className="w-28 shrink-0 font-mono text-[13px] uppercase tracking-[0.32em] text-[var(--accent)]">
                  2024
                </div>
                <div>
                  <h3 className="text-3xl font-medium tracking-[-0.05em] text-[var(--text-primary)]">
                    Data Analysis Using Python
                  </h3>
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.34em] text-[var(--text-muted)]">
                    NetCredential
                  </p>
                  <p className="mt-5 text-base leading-8 text-[var(--text-secondary)]">
                    End-to-end data analysis, pipelines, and visualization
                    fundamentals.
                  </p>
                </div>
              </div>
            </div>

            <div className="panel-strong p-7">
              <div className="flex items-start gap-3">
                <Award className="mt-1 h-5 w-5 text-[var(--accent)]" />
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.34em] text-[var(--accent)]">
                    Working Mode
                  </div>
                  <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">
                    Best in roles where product thinking, model experimentation,
                    and frontend clarity intersect.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
