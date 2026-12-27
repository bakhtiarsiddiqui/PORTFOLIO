import { cover } from './cover';
import { court as roster, member, titles } from './court';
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
import { Gateway } from './Gateway';
import gsap from 'gsap';
import { useCourt } from './store';
import { CourtAudio } from './audio';
import { Rooms } from './Rooms';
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
  const room = roster.find(
    (entry) =>
      location.pathname === entry.url ||
      (entry.model === 'warden' && location.pathname.startsWith('/projects/')),
  );
  const project = !!room;
  const [quality, setQuality] = useState<import('./quality').Quality>(() => {
    try {
      const stored = localStorage.getItem('court.quality');
      if (stored === 'LITE' || stored === 'BALANCED' || stored === 'ULTRA')
        return stored;
    } catch {
      /* Private browsing may deny storage. */
    }
    return innerWidth < 800 || navigator.hardwareConcurrency <= 4
      ? 'LITE'
      : 'BALANCED';
  });
  const menuControl = useRef<HTMLButtonElement>(null);
  const [menu, setMenu] = useState(false);
  const [sound, setSound] = useState(false);
  const [soundError, setSoundError] = useState(false);
  const hovered = useRef(false);
  const focused = useRef(false);
  const meshHovered = useRef(false);
  const audio = useRef(new CourtAudio());
  const pointer = useRef({ x: 0, y: 0 });
  const veil = useRef<HTMLDivElement>(null);
  const waiting = useRef(false);
  const timeline = useRef<gsap.core.Timeline | gsap.core.Tween>(null);
  const handingOff = useRef(false);
  const main = useRef<HTMLElement>(null);
  const previousKey = useRef(location.key);
  const { reduced, scene, guardian, locked, section } = useCourt();

  useEffect(() => {
    if (guardian === 'present' && !reduced) audio.current.lift();
    if (reduced && locked && home && guardian === 'transition')
      timeline.current?.progress(1);
  }, [guardian, reduced, locked, home]);
  useEffect(() => {
    if (!menu) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenu(false);
        menuControl.current?.focus();
      }
    };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [menu]);
  const impact = useCallback(() => {
    const court = useCourt.getState();
    if (court.guardian !== 'selected' || !veil.current) return;
    court.advance('selected', 'transition');
    audio.current.impact(member(court.section).model, court.reduced);
    timeline.current?.kill();
    timeline.current = cover(veil.current, court.section, court.reduced, () => {
      handingOff.current = true;
      navigate(member(court.section).url);
    });
  }, [navigate]);

  const reveal = useCallback(() => {
    if (!waiting.current || !veil.current) return;
    waiting.current = false;
    timeline.current = gsap.to(veil.current, {
      opacity: 0,
      duration: useCourt.getState().reduced ? 0.12 : 0.44,
      onComplete: () => useCourt.getState().clear(),
    });
  }, []);
  useEffect(() => {
    if (!home || guardian !== 'selected') return;
    const timeout = window.setTimeout(impact, 1600);
    return () => window.clearTimeout(timeout);
  }, [guardian, home, impact]);
  useEffect(() => {
    if (!locked || !home) return;
    const cancel = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      timeline.current?.kill();
      handingOff.current = false;
      gsap.set(veil.current, { opacity: 0 });
      useCourt.getState().clear();
    };
    window.addEventListener('keydown', cancel);
    return () => window.removeEventListener('keydown', cancel);
  }, [locked, home]);

  useLayoutEffect(() => {
    if (previousKey.current === location.key) return;
    previousKey.current = location.key;
    timeline.current?.kill();
    setMenu(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
    main.current?.focus({ preventScroll: true });
    waiting.current = !!(project && handingOff.current);
    if (!waiting.current) {
      gsap.set(veil.current, { opacity: 0 });
      if (home) {
        useCourt.getState().enter();
        if (!useCourt.getState().reduced)
          timeline.current = gsap.fromTo(
            veil.current,
            { opacity: 0.65 },
            { opacity: 0, duration: 0.3 },
          );
      } else useCourt.getState().clear();
    }
    handingOff.current = false;
    Object.assign(pointer.current, { x: 0, y: 0 });
    meshHovered.current = false;
    focused.current = false;
    hovered.current = false;
    // Content is synchronous HTML. Release even when WebGL creation fails.
    const fallback = window.setTimeout(reveal, 1300);
    return () => {
      window.clearTimeout(fallback);
      waiting.current = false;
    };
  }, [location.key, home, project, reveal]);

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
      ? titles[room!.model] + ' — Bakhtiar Siddiqui'
      : home
        ? 'The Living Throne — Bakhtiar Siddiqui'
        : 'Bakhtiar Siddiqui | ML/AI Engineer';
  }, [home, project, room]);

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

  function enterRoom(label = useCourt.getState().section) {
    useCourt.getState().choose(label);
    const court = useCourt.getState();
    if (!court.select()) return;
    // Keep reduced-motion history changes inside the initiating touch gesture.
    if (court.reduced) {
      audio.current.impact(member(label).model, true);
      navigate(member(label).url);
    } else if (court.scene !== 'ready') impact();
  }

  function updateQuality(value: typeof quality) {
    setQuality(value);
    try {
      localStorage.setItem('court.quality', value);
    } catch {
      /* retain the in-memory setting */
    }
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
      <nav aria-label="Skip links">
        <a className="court-skip" href={home ? '/projects' : '#court-content'}>
          {home ? 'Skip directly to projects' : 'Skip to content'}
        </a>
      </nav>
      {home || project ? (
        <>
          <header className="site-nav">
            <Link
              to="/"
              className="brand"
              aria-label="BS. The Living Throne — Return to the throne"
            >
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
                onClick={() => {
                  useCourt.getState().setReduced(!reduced);
                  try {
                    localStorage.setItem('court.reduce', String(!reduced));
                  } catch {
                    /* session only */
                  }
                }}
                aria-pressed={reduced}
                className="nav-button"
              >
                Reduce motion
              </button>
              <button
                className="nav-button"
                onClick={() => setMenu(!menu)}
                ref={menuControl}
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
                  updateQuality(event.target.value as typeof quality)
                }
              >
                {['LITE', 'BALANCED', 'ULTRA'].map((level) => (
                  <option key={level}>{level}</option>
                ))}
              </select>
            </label>
            <Link to="/">Throne Room</Link>
            {roster.map((r) => (
              <Link key={r.url} to={r.url}>
                {r.label}
              </Link>
            ))}
            <Link to="/portfolio">Direct Portfolio</Link>
          </nav>
        </>
      ) : (
        <nav aria-label="Throne">
          <Link to="/" className="portfolio-return">
            Return to the throne
          </Link>
        </nav>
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
                    onBannerSelect={enterRoom}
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
                  onClick={() => enterRoom(label)}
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
          <Rooms
            key={location.pathname}
            model={room!.model}
            slug={location.pathname.split('/')[2]}
            art={(active, select) => (
              <SceneBoundary>
                <Suspense fallback={null}>
                  <ChamberScene
                    model={room!.model}
                    active={active}
                    select={select}
                    ready={reveal}
                    lite={quality === 'LITE'}
                  />
                </Suspense>
              </SceneBoundary>
            )}
          />
        ) : (
          <Suspense fallback={<p role="status">Loading portfolio…</p>}>
            <Portfolio />
          </Suspense>
        )}
      </main>
      <div ref={veil} className="transition-veil" aria-hidden="true">
        <Gateway key={section} label={section} />
        {!reduced &&
          section === 'Projects' &&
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
