import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Metrics from './components/Metrics';
import Capabilities from './components/Capabilities';
import Projects from './components/Projects';
import LiveResumeMatcher from './components/LiveResumeMatcher';
import Skills from './components/Skills';
import Contact from './components/Contact';

function App() {
  return (
    <div className="site-shell min-h-screen bg-[var(--bg)] text-[var(--text-primary)]">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="ambient ambient-top" />
        <div className="ambient ambient-middle" />
        <div className="ambient ambient-bottom" />
        <div className="grid-overlay" />
      </div>

      <Navbar />

      <main className="relative z-10">
        <Hero />
        <Metrics />
        <Capabilities />
        <Projects />
        <LiveResumeMatcher />
        <Skills />
        <Contact />
      </main>
    </div>
  );
}

export default App;
