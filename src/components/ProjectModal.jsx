import { X, CheckCircle2, Cpu, Zap, Layers } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-xl sm:p-6">
      <div
        className="panel-strong relative my-8 w-full max-w-5xl overflow-hidden text-left"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 bg-white/5 px-6 py-4">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-[var(--accent)]" />
            <span className="font-mono text-xs uppercase tracking-[0.38em] text-[var(--text-secondary)]">
              Project Case Study
            </span>
          </div>
          <button
            onClick={onClose}
            className="border border-white/10 bg-white/5 p-2 text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-[80vh] space-y-8 overflow-y-auto p-6 sm:p-8">
          <div className="relative aspect-[16/9] w-full overflow-hidden border border-white/10">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#070b14] via-transparent to-transparent opacity-80" />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
              <span className="border border-[rgba(242,168,28,0.22)] bg-[rgba(242,168,28,0.1)] px-3 py-1 font-mono text-xs uppercase tracking-[0.28em] text-[var(--accent)] backdrop-blur-md">
                {project.categoryLabel}
              </span>
              <span className="border border-white/10 bg-black/60 px-3 py-1 font-mono text-xs uppercase tracking-[0.28em] text-[var(--text-primary)] backdrop-blur-md">
                {project.metricBadge}
              </span>
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-semibold tracking-[-0.05em] text-[var(--text-primary)] sm:text-5xl">
              {project.title}
            </h2>
            <p className="mt-3 font-mono text-xs uppercase tracking-[0.34em] text-[var(--accent)] sm:text-sm">
              {project.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <span key={t} className="border border-white/10 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.28em] text-[var(--text-secondary)]">
                {t}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="panel p-5">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.28em] text-[var(--accent)]">
                <Layers className="w-4 h-4" /> Problem & Context
              </div>
              <p className="mt-4 text-sm leading-7 text-[var(--text-secondary)]">
                {project.problem}
              </p>
            </div>

            <div className="panel p-5">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.28em] text-[var(--accent)]">
                <Zap className="w-4 h-4" /> Technical Solution
              </div>
              <p className="mt-4 text-sm leading-7 text-[var(--text-secondary)]">
                {project.solution}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="flex items-center gap-2 text-lg font-semibold text-[var(--text-primary)]">
              <Cpu className="h-5 w-5 text-[var(--accent)]" /> Engineering Achievements
            </h3>
            <div className="space-y-2">
              {project.achievements.map((item, i) => (
                <div key={i} className="panel flex items-start gap-3 p-4 text-sm text-[var(--text-secondary)]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="panel border-[rgba(242,168,28,0.18)] bg-[rgba(242,168,28,0.05)] p-5">
            <div className="font-mono text-xs uppercase tracking-[0.36em] text-[var(--accent)]">
              // System Architecture & Data Flow
            </div>
            <div className="mt-4 overflow-x-auto border border-white/5 bg-black/40 p-4 font-mono text-xs leading-relaxed text-[var(--text-secondary)]">
              <code>{project.architectureText}</code>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/10 bg-white/5 px-6 py-4">
          <span className="font-mono text-xs uppercase tracking-[0.28em] text-[var(--text-muted)]">
            Developer: Bakhtiar Siddiqui
          </span>
          <button
            onClick={onClose}
            className="button-secondary px-5 py-3"
          >
            Close Study
          </button>
        </div>

      </div>
    </div>
  );
}
