import { useState } from 'react';
import { Brain, CheckCircle2, RefreshCw, Sparkles } from 'lucide-react';
import TiltCard from './TiltCard';

export default function LiveResumeMatcher() {
  const [jobDescription, setJobDescription] = useState(
    'Seeking an ML/AI Engineer with expertise in Python, NLP (TF-IDF, Cosine Similarity), Computer Vision (OpenCV), Regression Models, Scikit-learn, REST APIs, and Streamlit to build end-to-end data pipelines.'
  );

  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState(null);

  const bakhtiarSkills = [
    'Python',
    'NLP',
    'TF-IDF',
    'Cosine Similarity',
    'Computer Vision',
    'OpenCV',
    'Regression',
    'Scikit-learn',
    'REST APIs',
    'Streamlit',
    'SQL',
    'Agentic AI',
    'Pandas',
    'NumPy',
    'Deep Learning Embeddings',
    'Feature Engineering',
  ];

  const handleAnalyze = () => {
    setAnalyzing(true);
    setResults(null);

    setTimeout(() => {
      const lowerJD = jobDescription.toLowerCase();
      const matched = bakhtiarSkills.filter((skill) =>
        lowerJD.includes(skill.toLowerCase())
      );
      const missing = bakhtiarSkills.filter((skill) => !matched.includes(skill)).slice(0, 4);
      const matchScore = Math.min(
        95,
        Math.max(65, Math.round((matched.length / Math.max(1, bakhtiarSkills.length)) * 100 + 45))
      );

      setResults({
        score: matchScore,
        matchedSkills: matched,
        missingSkills: missing,
        totalChecked: bakhtiarSkills.length,
        vectorAngle: (1 - matchScore / 100).toFixed(3),
        latency: '18ms',
      });
      setAnalyzing(false);
    }, 600);
  };

  return (
    <section id="live-demo" className="section-pad border-t border-white/10">
      <div className="page-shell">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <div className="eyebrow inline-flex items-center gap-2">
            <Sparkles className="h-3.5 w-3.5" /> Interactive ML Demonstration
          </div>
          <h2 className="mt-5 text-4xl font-semibold uppercase tracking-[-0.05em] text-[var(--text-primary)] md:text-6xl">
            Test the resume matcher against a live job description.
          </h2>
          <p className="mt-4 text-sm leading-7 text-[var(--text-secondary)] md:text-base">
            This sandbox simulates the logic behind the NLP case study and turns
            your pasted JD into an instant similarity readout.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <TiltCard className="panel-strong p-6 sm:p-8">
            <div className="space-y-3">
              <label className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.34em] text-[var(--text-secondary)]">
                <span>Target Job Description</span>
                <span className="text-[var(--accent)]">TF-IDF Vectorizer Ready</span>
              </label>
              <textarea
                rows={8}
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                className="min-h-[280px] w-full resize-none border border-white/10 bg-black/30 p-5 text-sm leading-7 text-[var(--text-primary)] outline-none transition focus:border-[rgba(242,168,28,0.24)]"
                placeholder="Paste a job description..."
              />
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <div className="text-sm text-[var(--text-muted)]">
                Simulated similarity scoring built from the portfolio case study.
              </div>
              <button
                onClick={handleAnalyze}
                disabled={analyzing || !jobDescription.trim()}
                className="button-primary disabled:opacity-60"
              >
                {analyzing ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin" />
                    Computing Vectors
                  </>
                ) : (
                  <>
                    <Brain className="h-4 w-4" />
                    Run Match
                  </>
                )}
              </button>
            </div>
          </TiltCard>

          <div className="panel flex flex-col justify-between p-6 sm:p-8">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.34em] text-[var(--accent)]">
                Match Console
              </div>
              <div className="mt-6 grid grid-cols-3 gap-4">
                <div className="border border-white/10 p-4 text-center">
                  <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-[var(--text-muted)]">
                    Score
                  </div>
                  <div className="mt-3 text-3xl font-semibold tracking-[-0.08em] text-[var(--text-primary)]">
                    {results ? `${results.score}%` : '--'}
                  </div>
                </div>
                <div className="border border-white/10 p-4 text-center">
                  <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-[var(--text-muted)]">
                    Tokens
                  </div>
                  <div className="mt-3 text-3xl font-semibold tracking-[-0.08em] text-[var(--text-primary)]">
                    {results ? `${results.matchedSkills.length}` : '--'}
                  </div>
                </div>
                <div className="border border-white/10 p-4 text-center">
                  <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-[var(--text-muted)]">
                    Latency
                  </div>
                  <div className="mt-3 text-3xl font-semibold tracking-[-0.08em] text-[var(--text-primary)]">
                    {results ? results.latency : '--'}
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.34em] text-[var(--text-secondary)]">
                  Similarity Gradient
                </div>
                <div className="h-3 overflow-hidden border border-white/10 bg-white/5">
                  <div
                    className="h-full bg-[linear-gradient(90deg,#f2a71c_0%,#f8c159_100%)] transition-all duration-700"
                    style={{ width: `${results ? results.score : 0}%` }}
                  />
                </div>
              </div>

              {results && (
                <div className="mt-8 space-y-6">
                  <div>
                    <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.34em] text-[var(--text-secondary)]">
                      Matched Keywords
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {results.matchedSkills.map((skill) => (
                        <span
                          key={skill}
                          className="inline-flex items-center gap-2 border border-[rgba(242,168,28,0.22)] bg-[rgba(242,168,28,0.08)] px-3 py-2 font-mono text-[10px] uppercase tracking-[0.24em] text-[var(--text-primary)]"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 text-[var(--accent)]" />
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.34em] text-[var(--text-secondary)]">
                      Growth Areas
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {results.missingSkills.map((skill) => (
                        <span
                          key={skill}
                          className="border border-white/10 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.24em] text-[var(--text-muted)]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
