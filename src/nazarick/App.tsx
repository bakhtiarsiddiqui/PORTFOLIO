import { court as roster, member } from './court';
import {
  Component,
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import type { PointerEvent, ReactNode } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { useCourt } from './store';
import { CourtAudio } from './audio';
import { projects } from './content';
import './style.css';

const World = lazy(() => import('./World'));
const ChamberScene = lazy(() =>
  import('./World').then((module) => ({ default: module.ChamberScene })),
);
const Portfolio = lazy(() => import('../App.jsx'));

class SceneBoundary extends Component<
  { children: ReactNode; essential?: boolean },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    if (this.props.essential) useCourt.getState().fail();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const home = location.pathname === '/';
  const project = location.pathname === '/projects';
  const [quality, setQuality] = useState<import('./quality').Quality>(() =>
    innerWidth < 800 || navigator.hardwareConcurrency <= 4
      ? 'LITE'
      : 'BALANCED',
  );
  const [menu, setMenu] = useState(false);
  const [sound, setSound] = useState(false);
  const [soundError, setSoundError] = useState(false);
  const hovered = useRef(false);
  const focused = useRef(false);
  const meshHovered = useRef(false);
  const audio = useRef(new CourtAudio());
  const pointer = useRef({ x: 0, y: 0 });
  const veil = useRef<HTMLDivElement>(null);
  const frost = useRef<HTMLDivElement>(null);
  const timeline = useRef<gsap.core.Timeline | gsap.core.Tween>(null);
  const handingOff = useRef(false);
  const main = useRef<HTMLElement>(null);
  const previousKey = useRef(location.key);
  const { reduced, scene, guardian, locked, section } = useCourt();

  const impact = useCallback(() => {
    const court = useCourt.getState();
    if (court.guardian !== 'selected' || !veil.current || !frost.current)
      return;
    court.advance('selected', 'transition');
    audio.current.impact();
    veil.current.style.backgroundColor = member(court.section).tint;
    frost.current.style.filter =
      'hue-rotate(' + (roster.indexOf(member(court.section)) - 2) * 68 + 'deg)';
    gsap.set(frost.current, {
      scale: court.reduced ? 1 : 0.16,
      opacity: court.reduced ? 0 : 1,
    });
    const shards = veil.current.querySelectorAll('.ice-shard');
    timeline.current = gsap
      .timeline({
        onComplete: () => {
          handingOff.current = true;
          navigate(member(court.section).url);
        },
      })
      .to(
        veil.current,
        {
          opacity: 1,
          duration: court.reduced ? 0.16 : 0.52,
          ease: 'power2.out',
        },
        0,
      )
      .to(
        frost.current,
        { scale: 1, duration: court.reduced ? 0.16 : 0.52, ease: 'power3.out' },
        0,
      );
    if (!court.reduced) {
      timeline.current.fromTo(
        shards,
        { opacity: 1, x: 0, y: 0 },
        {
          opacity: 0,
          duration: 0.5,
          x: (index) => Math.cos(index * 2.4) * (100 + index * 12),
          y: (index) => Math.sin(index * 2.4) * (100 + index * 8),
          ease: 'power3.out',
        },
        0,
      );
    }
  }, [navigate]);

  useLayoutEffect(() => {
    if (previousKey.current === location.key) return;
    previousKey.current = location.key;
    timeline.current?.kill();
    setMenu(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
    main.current?.focus({ preventScroll: true });
    if (!home && handingOff.current && veil.current) {
      timeline.current = gsap.to(veil.current, {
        opacity: 0,
        duration: useCourt.getState().reduced ? 0.16 : 0.44,
        onComplete: () => useCourt.getState().clear(),
      });
    } else {
      gsap.set(veil.current, { opacity: 0 });
      if (home) useCourt.getState().enter();
      else useCourt.getState().clear();
    }
    handingOff.current = false;
    Object.assign(pointer.current, { x: 0, y: 0 });
    meshHovered.current = false;
    focused.current = false;
    hovered.current = false;
  }, [location.key, home, project]);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const change = () => useCourt.getState().setReduced(preference.matches);
    preference.addEventListener('change', change);
    const player = audio.current;
    return () => {
      preference.removeEventListener('change', change);
      timeline.current?.kill();
      player.disable();
      useCourt.getState().enter();
    };
  }, []);

  useEffect(() => {
    document.title = project
      ? 'Hall of Conquests — Bakhtiar Siddiqui'
      : home
        ? 'The Living Throne — Bakhtiar Siddiqui'
        : 'Bakhtiar Siddiqui | ML/AI Engineer';
  }, [home, project]);

  useEffect(() => {
    if (locked && guardian === 'error' && home) {
      useCourt.getState().advance('error', 'selected');
      impact();
    }
  }, [locked, guardian, impact, home]);

  useEffect(() => {
    if (!location.hash || home || project) return;
    const focus = () => {
      const node = document.getElementById(location.hash.slice(1));
      if (!node) return;
      observer.disconnect();
      node.tabIndex = -1;
      node.focus({ preventScroll: true });
      node.scrollIntoView({ behavior: 'instant' });
    };
    const observer = new MutationObserver(focus);
    observer.observe(document.body, { childList: true, subtree: true });
    focus();
    return () => observer.disconnect();
  }, [location, home, project]);

  function track(event: PointerEvent<HTMLElement>) {
    if (event.pointerType === 'touch') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointer.current.x = Math.max(
      -1,
      Math.min(1, (2 * (event.clientX - bounds.left)) / bounds.width - 1),
    );
    pointer.current.y = Math.max(
      -1,
      Math.min(1, 1 - (2 * (event.clientY - bounds.top)) / bounds.height),
    );
  }

  function present() {
    useCourt
      .getState()
      .hover(hovered.current || focused.current || meshHovered.current);
  }

  function enterProjects(label = useCourt.getState().section) {
    useCourt.getState().choose(label);
    const court = useCourt.getState();
    if (!court.select()) return;
    if (court.reduced || court.scene !== 'ready') impact();
  }

  async function toggleAudio() {
    if (sound) {
      audio.current.disable();
      setSound(false);
      return;
    }
    try {
      await audio.current.enable();
      setSound(true);
      setSoundError(false);
    } catch {
      audio.current.disable();
      setSoundError(true);
    }
  }

  return (
    <div
      className={home || project ? 'nazarick' : 'legacy-portfolio'}
      data-reduced={reduced}
    >
      <a className="court-skip" href={home ? '/projects' : '#court-content'}>
        {home ? 'Skip directly to projects' : 'Skip to content'}
      </a>
      {home || project ? (
        <>
          <header className="site-nav">
            <Link to="/" className="brand" aria-label="Return to the throne">
              BS<span className="gold">.</span>
              <small>THE LIVING THRONE</small>
            </Link>
            <div className="nav-actions">
              <button
                onClick={toggleAudio}
                aria-pressed={sound}
                className="nav-button"
              >
                Audio {sound ? 'on' : 'off'}
              </button>
              <button
                onClick={() => useCourt.getState().setReduced(!reduced)}
                aria-pressed={reduced}
                className="nav-button"
              >
                Reduce motion
              </button>
              <button
                className="nav-button"
                onClick={() => setMenu(!menu)}
                aria-expanded={menu}
                aria-controls="court-menu"
              >
                Menu
              </button>
            </div>
          </header>
          <nav
            id="court-menu"
            hidden={!menu}
            aria-label="Main navigation"
            className="menu"
          >
            <label>
              Quality{' '}
              <select
                value={quality}
                onChange={(event) =>
                  setQuality(event.target.value as typeof quality)
                }
              >
                {['LITE', 'BALANCED', 'ULTRA'].map((level) => (
                  <option key={level}>{level}</option>
                ))}
              </select>
            </label>
            <Link to="/">Throne Room</Link>
            <Link to="/projects">Projects</Link>
            <Link to="/portfolio">Direct Portfolio</Link>
          </nav>
        </>
      ) : (
        <Link to="/" className="portfolio-return">
          Return to the throne
        </Link>
      )}
      <main id="court-content" ref={main} tabIndex={-1}>
        {home ? (
          <section
            className="hall"
            aria-labelledby="hero-title"
            onPointerMove={track}
            onPointerLeave={() =>
              Object.assign(pointer.current, { x: 0, y: 0 })
            }
          >
            <div className="world-canvas" aria-hidden="true">
              <SceneBoundary essential>
                <Suspense fallback={null}>
                  <World
                    quality={quality}
                    pointer={pointer.current}
                    onImpact={impact}
                    onBannerSelect={enterProjects}
                    onBannerHover={(active) => {
                      meshHovered.current = active;
                      present();
                    }}
                  />
                </Suspense>
              </SceneBoundary>
            </div>
            <div className="world-vignette" />
            <div className="title-block">
              <p className="eyebrow">THE ROYAL AUDIENCE</p>
              <h1 id="hero-title">
                BAKHTIAR
                <br />
                <span>SIDDIQUI</span>
              </h1>
              <p>AI / ML ENGINEER · CREATIVE TECHNOLOGIST</p>
            </div>
            <nav className="guardian-zone" aria-label="Royal court">
              {roster.map(({ label }) => (
                <button
                  key={label}
                  className="banner-button"
                  aria-disabled={locked}
                  data-state={section === label ? guardian : 'idle'}
                  onPointerEnter={(event) => {
                    if (event.pointerType === 'touch') return;
                    useCourt.getState().choose(label);
                    hovered.current = true;
                    present();
                  }}
                  onPointerLeave={() => {
                    hovered.current = false;
                    present();
                  }}
                  onFocus={() => {
                    useCourt.getState().choose(label);
                    focused.current = true;
                    present();
                  }}
                  onBlur={() => {
                    focused.current = false;
                    present();
                  }}
                  onClick={() => enterProjects(label)}
                  aria-label={
                    label === 'Projects'
                      ? 'Enter the Hall of Conquests to explore projects'
                      : label
                  }
                >
                  {label}
                </button>
              ))}
            </nav>
            <div className="hall-bottom">
              <Link to="/projects">Skip to projects</Link>
              <Link to="/portfolio" className="direct-link">
                View portfolio directly ↗
              </Link>
            </div>
            <div className="status" role="status">
              {scene === 'error'
                ? 'The 3D hall is unavailable. Navigation is still open.'
                : scene === 'loading'
                  ? 'Loading the throne room…'
                  : guardian === 'selected'
                    ? 'The guardian prepares the banner.'
                    : guardian === 'transition'
                      ? 'The gateway opens.'
                      : ''}
            </div>
          </section>
        ) : project ? (
          <section className="chamber">
            <div className="chamber-scene" aria-hidden="true">
              <SceneBoundary>
                <Suspense fallback={null}>
                  <ChamberScene />
                </Suspense>
              </SceneBoundary>
            </div>

            <div className="chamber-content">
              <h1>
                THE HALL OF
                <br />
                <span>CONQUESTS</span>
              </h1>
              <p className="lead">
                Selected work in multilingual AI, geospatial analysis and
                payment dispute workflows.
              </p>
              <div className="project-grid">
                {projects.map((item) => (
                  <article className="project-card" key={item.name}>
                    <div className="artifact-glow" aria-hidden="true">
                      ◇
                    </div>
                    <h2>{item.name}</h2>
                    <h3>{item.subtitle}</h3>
                    <p>{item.summary}</p>
                    {item.stack && <p className="stack">{item.stack}</p>}
                    <details>
                      <summary>
                        Project details
                        <span className="sr-only"> for {item.name}</span>
                      </summary>
                      <p>{item.details}</p>
                    </details>
                    {item.source && (
                      <a href={item.source}>View {item.name} on GitHub ↗</a>
                    )}
                  </article>
                ))}
              </div>
              <Link className="return" to="/">
                ← Return to throne
              </Link>
            </div>
          </section>
        ) : (
          <Suspense fallback={<p role="status">Loading portfolio…</p>}>
            <Portfolio />
          </Suspense>
        )}
      </main>
      <div ref={veil} className="transition-veil" aria-hidden="true">
        <div ref={frost} className="ice-cracks" />
        {!reduced &&
          Array.from({ length: 12 }, (_, index) => (
            <i className="ice-shard" key={index} />
          ))}
      </div>
      {home && locked && (
        <Link className="transition-skip" to={member(section).url}>
          Skip transition →
        </Link>
      )}
      {soundError && (
        <p className="audio-error" role="status">
          Audio is unavailable in this browser.
        </p>
      )}
    </div>
  );
}
