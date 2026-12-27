import { useState } from 'react';
import { Check, Copy, Mail, MapPin, Phone, Send } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('bakhtiarsiddiqui2@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="section-pad border-t border-white/10">
      <div className="page-shell">
        <div className="grid items-start gap-12 lg:grid-cols-[0.96fr_1.04fr]">
          <div className="space-y-8 text-left">
            <div>
              <div className="eyebrow">Contact</div>
              <h2 className="mt-4 text-[clamp(3.5rem,9vw,7rem)] font-semibold uppercase leading-[0.88] tracking-[-0.07em] text-[var(--text-primary)]">
                Let&apos;s build.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-8 text-[var(--text-secondary)]">
                Open to ML/AI internships, new-grad roles, and ambitious technical
                projects. If you have a system to build or a dataset to tame,
                reach out.
              </p>
            </div>

            <div className="panel p-6">
              <div className="font-mono text-xs uppercase tracking-[0.34em] text-[var(--text-muted)]">
                Direct Email
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="truncate font-mono text-sm font-medium text-[var(--text-primary)] sm:text-base">
                  bakhtiarsiddiqui2@gmail.com
                </span>
                <button
                  onClick={handleCopyEmail}
                  className="flex shrink-0 items-center gap-1.5 border border-white/10 bg-white/5 p-2 text-xs font-mono text-[var(--text-secondary)] transition hover:border-[rgba(242,168,28,0.18)] hover:text-[var(--accent)]"
                  title="Copy email to clipboard"
                  type="button"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-[var(--accent)]" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                  <span>{copied ? 'Copied!' : 'Copy'}</span>
                </button>
              </div>
            </div>

            <div className="space-y-4 text-xs">
              <div className="flex items-center gap-3 text-[var(--text-secondary)]">
                <div className="flex h-10 w-10 items-center justify-center border border-white/10 bg-white/5 text-[var(--accent)]">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-[var(--text-muted)]">
                    Phone
                  </div>
                  <div className="font-mono text-[var(--text-primary)]">
                    +91-8755961535
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 text-[var(--text-secondary)]">
                <div className="flex h-10 w-10 items-center justify-center border border-white/10 bg-white/5 text-[var(--accent)]">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-[var(--text-muted)]">
                    Location
                  </div>
                  <div className="text-[var(--text-primary)]">
                    Meerut, Uttar Pradesh, India
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="https://github.com/bakhtiarsiddiqui" aria-label="GitHub profile"
                target="_blank"
                rel="noreferrer"
                className="button-secondary px-4 py-3"
              >
                <GithubIcon className="h-4 w-4" /> GitHub
              </a>
              <a
                href="https://linkedin.com" aria-label="LinkedIn homepage"
                target="_blank"
                rel="noreferrer"
                className="button-secondary px-4 py-3"
              >
                <LinkedinIcon className="h-4 w-4" /> LinkedIn
              </a>
              <a
                href="mailto:bakhtiarsiddiqui2@gmail.com"
                className="button-secondary px-4 py-3"
              >
                <Mail className="h-4 w-4" /> Email
              </a>
            </div>
          </div>

          <div>
            <div className="panel-strong p-8">
              <form onSubmit={handleSubmit} className="space-y-6 text-left">
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <label className="font-mono text-xs uppercase tracking-[0.28em] text-[var(--text-secondary)]">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(event) =>
                        setFormData({ ...formData, name: event.target.value })
                      }
                      placeholder="e.g. Sarah Jenkins"
                      className="w-full border-b border-white/10 bg-transparent px-0 py-3 text-sm text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[rgba(242,168,28,0.24)]"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="font-mono text-xs uppercase tracking-[0.28em] text-[var(--text-secondary)]">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(event) =>
                        setFormData({ ...formData, email: event.target.value })
                      }
                      placeholder="e.g. sarah@company.com"
                      className="w-full border-b border-white/10 bg-transparent px-0 py-3 text-sm text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[rgba(242,168,28,0.24)]"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="font-mono text-xs uppercase tracking-[0.28em] text-[var(--text-secondary)]">
                    Tell me about the project
                  </label>
                  <textarea
                    rows={6}
                    required
                    value={formData.message}
                    onChange={(event) =>
                      setFormData({ ...formData, message: event.target.value })
                    }
                    placeholder="Hi Bakhtiar, we saw your ML portfolio and would like to discuss an opportunity..."
                    className="w-full border-b border-white/10 bg-transparent px-0 py-3 text-sm text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[rgba(242,168,28,0.24)]"
                  />
                </div>

                <button type="submit" className="button-primary w-full">
                  <Send className="h-4 w-4" />
                  Send Message
                </button>

                {submitted && (
                  <div className="border border-[rgba(242,168,28,0.18)] bg-[rgba(242,168,28,0.08)] p-4 text-center font-mono text-xs uppercase tracking-[0.24em] text-[var(--accent)]">
                    Message received. Thank you for reaching out.
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs font-mono uppercase tracking-[0.24em] text-[var(--text-muted)] sm:flex-row sm:items-center sm:justify-between">
          <div>© {new Date().getFullYear()} Bakhtiar Siddiqui</div>
          <div className="flex items-center gap-5">
            <span>React + Vite portfolio redesign</span>
            <a href="#about" className="transition hover:text-[var(--accent)]">
              Back to top
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
