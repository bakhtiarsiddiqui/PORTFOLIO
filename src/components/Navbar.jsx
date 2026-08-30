import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Work', href: '#projects' },
    { label: 'About', href: '#about' },
    { label: 'Stack', href: '#skills' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-[rgba(7,11,20,0.82)] backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <div className="page-shell flex min-h-[var(--nav-height)] items-center justify-between gap-6">
        <a href="#about" className="flex items-center gap-4">
          <span className="font-mono text-[13px] uppercase tracking-[0.42em] text-[var(--text-primary)]">
            BS<span className="text-[var(--accent)]">.</span>
          </span>
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.42em] text-[var(--text-secondary)] sm:block">
            ML / AI Engineer
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="font-mono text-[11px] uppercase tracking-[0.38em] text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
            >
              {item.label}
            </a>
          ))}
        </nav>


        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="border border-white/10 bg-white/5 p-2 text-[var(--text-primary)] md:hidden"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="border-b border-white/10 bg-[rgba(7,11,20,0.96)] px-5 py-6 backdrop-blur-2xl md:hidden">
          <nav className="flex flex-col gap-4">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-mono text-[11px] uppercase tracking-[0.38em] text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
