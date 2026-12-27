import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { projects } from './content';
import './rooms.css';

import { titles } from './court';
import { useNavigate } from 'react-router-dom';
const stories = [
  [
    'Story',
    'I’m Bakhtiar Siddiqui. I build machine learning systems from the data pipeline to the interface. My current interests include language retrieval, computer vision and AI agents.',
  ],
  [
    'Education',
    'I study Computer Science with a focus on AI and machine learning at the Intellectual Institute of Management and Technology. My B.Tech runs from 2023 to 2027.',
  ],
  [
    'Philosophy',
    'I want people to understand the results a model gives them. That means testing the model, making evidence easy to inspect and keeping the interface responsive.',
  ],
];
const skills: [string, string, number[]][] = [
  [
    'AI & ML',
    'Classification, model evaluation and transaction risk scoring',
    [2],
  ],
  [
    'Agents & LLMs',
    'Google ADK certification, prompt engineering and AI-assisted drafting',
    [0],
  ],
  ['Backend', 'Python services, Express and approval workflows', [0, 2]],
  [
    'Frontend',
    'React interfaces, JavaScript and interactive MapLibre maps',
    [0, 1],
  ],
  ['Data', 'PostgreSQL, SQL and geospatial analysis', [0, 1]],
  [
    'Core CS',
    'Data structures in Python, database systems and software engineering',
    [],
  ],
];
const milestones = [
  [
    '2023 – 2027',
    'B.Tech in Computer Science · AI/ML',
    'Intellectual Institute of Management and Technology',
    'Coursework includes machine learning, data structures, database management and software engineering. GPA 7.98.',
  ],
  [
    '2024',
    'Data Analysis Using Python',
    'NetCredential',
    'Data preparation, analysis pipelines and visualization.',
  ],
  [
    '2025',
    'Engineer AI Agents with ADK',
    'Google Skills',
    'Designing agent workflows with the Agent Development Kit.',
  ],
];
const email = 'bakhtiarsiddiqui2@gmail.com';
const slugs = ['sandeshvani', 'infraimpact', 'chargeback-sentinel'];
export function Rooms({
  model,
  slug,
  art,
}: {
  model: string;
  slug?: string;
  art: (selection: number, select: (i: number) => void) => ReactNode;
}) {
  const index = slugs.indexOf(slug ?? '');
  const [active, setActive] = useState(index);
  const navigate = useNavigate();
  const choose = (i: number) => setActive(i);
  const inspect = (i: number) => {
    if (model === 'warden') navigate('/projects/' + slugs[i]);
    else choose(i);
  };
  const picks =
    model === 'consul' ? stories : model === 'strategist' ? skills : null;
  const selected = active < 0 ? 0 : active;
  const title = index >= 0 ? projects[index].name : titles[model];
  return (
    <section className={'realm realm-' + model} aria-labelledby="realm-title">
      <div className="realm-head">
        <p>
          Bakhtiar Siddiqui &nbsp; ◆ &nbsp;{' '}
          {model === 'warden'
            ? 'Projects'
            : model === 'duchess'
              ? 'Experience'
              : model === 'consul'
                ? 'About'
                : model === 'herald'
                  ? 'Contact'
                  : 'Tech Stack'}
        </p>
        <h1 id="realm-title">{title}</h1>
      </div>
      <div className="exhibition" aria-hidden="true">
        {art(active, inspect)}
      </div>
      <div className="realm-content">
        {picks && (
          <>
            <div className="exhibit-tabs">
              {picks.map(([name], i) => (
                <button
                  key={name}
                  aria-pressed={i === active}
                  onClick={() => choose(i)}
                >
                  {name}
                </button>
              ))}
            </div>
            <article className="reading" aria-live="polite">
              <h2>{picks[selected][0]}</h2>
              <p>{picks[selected][1]}</p>
              {model === 'strategist' &&
                skills[selected][2].map((i) => (
                  <Link key={i} to={'/projects/' + slugs[i]}>
                    {projects[i].name} ↗
                  </Link>
                ))}
              <Link
                to={model === 'consul' ? '/experience' : '/portfolio#skills'}
              >
                {model === 'consul' ? 'View chronology' : 'Full skills list'} →
              </Link>
            </article>
          </>
        )}
        {model === 'warden' && (
          <>
            {slug && index < 0 && (
              <p role="status">
                Project unavailable. Browse the full collection below.
              </p>
            )}
            <div className="exhibit-grid">
              {projects.map((item, i) =>
                index >= 0 && index !== i ? null : (
                  <article
                    key={item.name}
                    className="reading"
                    data-selected={i === active}
                  >
                    <p className="plate">
                      0{i + 1} · {item.subtitle}
                    </p>
                    <h2>{item.name}</h2>
                    <p>{item.summary}</p>
                    <p>{item.stack}</p>
                    <details
                      open={index === i}
                      onToggle={(event) => {
                        if (event.currentTarget.open) choose(i);
                      }}
                    >
                      <summary>
                        Project details
                        <span className="sr-only"> for {item.name}</span>
                      </summary>
                      <p>{item.details}</p>
                    </details>
                    {item.source && (
                      <a href={item.source}>
                        GitHub ↗
                        <span className="sr-only"> for {item.name}</span>
                      </a>
                    )}
                    <Link
                      to={index >= 0 ? '/projects' : '/projects/' + slugs[i]}
                    >
                      {index >= 0 ? 'All projects' : 'Open ' + item.name} →
                    </Link>
                  </article>
                ),
              )}
            </div>
          </>
        )}
        {model === 'duchess' && (
          <ol className="exhibit-grid">
            {milestones.map(([date, title, issuer, detail], i) => (
              <li className="reading" data-selected={i === active} key={date}>
                <p className="plate">{date}</p>
                <h2>
                  <button aria-pressed={i === active} onClick={() => choose(i)}>
                    {title}
                  </button>
                </h2>
                <p>{issuer}</p>
                <p>{detail}</p>
              </li>
            ))}
          </ol>
        )}
        {model === 'herald' && (
          <article className="reading">
            <h2>Work with me</h2>
            <p>
              I’m open to AI and machine learning internships, new graduate
              roles and technical collaborations.
            </p>
            <a href={'mailto:' + email}>{email}</a>
            <a href="https://github.com/bakhtiarsiddiqui">GitHub ↗</a>
            <a href={'mailto:' + email + '?subject=Resume%20request'}>
              Request résumé →
            </a>
          </article>
        )}
        <div className="realm-links">
          <Link to="/">← Return to throne</Link>
          <Link to="/portfolio">Direct portfolio ↗</Link>
        </div>
      </div>
    </section>
  );
}
