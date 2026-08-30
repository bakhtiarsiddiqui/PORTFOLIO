import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import ProjectModal from './ProjectModal';
import TiltCard from './TiltCard';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');

  const projects = [
    {
      id: 'nlp-matcher',
      title: 'AIResume Analyzer & Job-Matching System',
      subtitle: 'NLP Vector Relevance Engine & Streamlit Dashboard',
      category: 'nlp',
      categoryLabel: 'Natural Language Processing',
      image: '/assets/project_nlp.png',
      metricBadge: '~80-85% Match Relevance',
      tags: ['NLP', 'Python', 'TF-IDF', 'Cosine Similarity', 'Streamlit'],
      summary:
        'Engineered an NLP-based resume-to-job matching engine using TF-IDF vectorization and cosine similarity, reaching ~80-85% relevance accuracy across 50+ test resume-JD pairs.',
      problem:
        'Recruiters spend hundreds of hours manually screening resumes against job descriptions, causing recruitment bottlenecks and inconsistent candidate scoring.',
      solution:
        'Developed an end-to-end NLP pipeline that cleans text, tokenizes, removes stop words, builds TF-IDF matrices, and computes cosine vector angles to instantly surface match percentages and missing keywords.',
      achievements: [
        'Engineered TF-IDF vectorization & cosine similarity engine achieving ~80-85% relevance accuracy across 50+ test pairs.',
        'Designed & shipped a Streamlit web interface for real-time resume scoring and keyword-gap extraction, cutting manual screening effort by ~60%.',
        'Built a repeatable text-preprocessing and vectorization pipeline applicable to any document-matching or search-ranking problem.',
      ],
      architectureText:
        'Raw Resume & JD Documents -> Text Preprocessing (Lowercasing, Stopwords, Tokenization) -> TF-IDF Vector Space Matrix -> Cosine Similarity Computation -> Match Score % & Keyword Gap Extraction -> Streamlit UI Rendering',
    },
    {
      id: 'vision-facial-rec',
      title: 'Real-Time Facial Recognition System',
      subtitle: 'Computer Vision & Deep Learning Embedding Pipeline',
      category: 'cv',
      categoryLabel: 'Computer Vision',
      image: '/assets/project_vision.png',
      metricBadge: '~90% Precision | 200ms Latency',
      tags: ['Computer Vision', 'Python', 'OpenCV', 'Deep Learning Embeddings', 'Live Webcam'],
      summary:
        'Built a real-time face detection and recognition pipeline using OpenCV and deep-learning-based embeddings, achieving ~90% recognition accuracy under controlled conditions.',
      problem:
        'Legacy facial recognition models suffered from high frame latency (>600ms) and poor detection reliability under live webcam streams.',
      solution:
        'Implemented a low-latency face encoding and vector matching pipeline (~200-300ms per frame) supporting live webcam inference with optimized OpenCV cascades and embedding extractors.',
      achievements: [
        'Built a real-time face detection and recognition pipeline achieving ~90% recognition accuracy under controlled conditions.',
        'Implemented a low-latency face encoding and matching pipeline (~200-300ms per frame) supporting live webcam inference.',
        'Profiled and optimized the detection pipeline, improving inference speed by ~25% using core performance and algorithmic efficiency principles.',
      ],
      architectureText:
        'Live Video Frame Buffer -> OpenCV Face Bounding Box Detector -> Frame Normalization & Alignment -> Deep Neural Network Vector Embedding (128d) -> Euclidean Distance Classifier -> Low-Latency Display Overlay',
    },
    {
      id: 'price-prediction-tracker',
      title: 'AI-Powered Price Tracker & Prediction Engine',
      subtitle: 'Automated E-Commerce Web Scraping & Time-Series Regression',
      category: 'data',
      categoryLabel: 'Machine Learning',
      image: '/assets/project_price.png',
      metricBadge: '~75-80% Trend Accuracy',
      tags: ['Machine Learning', 'Python', 'Web Scraping', 'Regression Models', 'Time Series'],
      summary:
        'Built an automated web-scraping pipeline collecting and cleaning 100+ product price points across e-commerce platforms, training regression models to predict price trends.',
      problem:
        'Consumers miss optimal purchase timing due to volatile e-commerce price swings and lack of predictive trend visibility.',
      solution:
        'Engineered an automated scraping crawler that extracts clean historical price data into an SQL pipeline, training regression models to forecast future price drops and highlight optimal buying windows.',
      achievements: [
        'Built an automated web-scraping pipeline collecting and cleaning 100+ product price points across e-commerce platforms.',
        'Trained regression models to predict price trends at ~75-80% accuracy, translating raw time-series data into actionable signals.',
        'Developed a visualization dashboard surfacing optimal buying windows, turning model output into a decision-ready product.',
      ],
      architectureText:
        'E-Commerce Scraping Crawler -> Data Cleaning & Outlier Removal Pipeline -> PostgreSQL Time-Series Database -> Polynomial/Linear Regression Model -> Optimal Buying Window Detector -> Interactive Analytics Dashboard',
    },
  ];

  const filters = [
    { id: 'all', label: 'All' },
    { id: 'nlp', label: 'NLP' },
    { id: 'cv', label: 'CV' },
    { id: 'data', label: 'Data' },
  ];

  const visibleProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <section id="projects" className="section-pad pt-10">
      <div className="page-shell">
        <div className="glass-line flex flex-col gap-8 pb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="section-title">Featured Work</h2>
            <p className="mt-4 section-copy max-w-xl">
              Selected projects built for accuracy, speed, and clarity.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {filters.map((filter) => (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                className={`border px-5 py-3 font-mono text-[11px] uppercase tracking-[0.34em] transition ${
                  activeFilter === filter.id
                    ? 'border-[rgba(242,168,28,0.28)] bg-[var(--accent)] text-[#0a0f16]'
                    : 'border-white/10 text-[var(--text-secondary)] hover:border-[rgba(242,168,28,0.18)] hover:text-[var(--text-primary)]'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 space-y-8">
          {visibleProjects.map((project, index) => (
            <TiltCard key={project.id} className="cursor-pointer">
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                className="panel group grid w-full gap-8 overflow-hidden p-0 text-left lg:grid-cols-[0.95fr_1.05fr]"
              >
                <div className="relative overflow-hidden border-b border-white/10 lg:border-b-0 lg:border-r">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full min-h-[280px] w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="absolute bottom-6 left-6 font-mono text-[11px] uppercase tracking-[0.38em] text-[var(--text-muted)]">
                    {String(index + 1).padStart(2, '0')}
                  </div>
                </div>

                <div className="flex flex-col justify-between gap-6 p-7">
                  <div className="flex flex-wrap items-center gap-3">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="border border-white/10 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.28em] text-[var(--text-secondary)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="space-y-4">
                    <div className="font-mono text-[11px] uppercase tracking-[0.34em] text-[var(--accent)]">
                      {project.categoryLabel}
                    </div>
                    <h3 className="max-w-2xl text-3xl font-medium tracking-[-0.05em] text-[var(--text-primary)] md:text-5xl">
                      {project.title}
                    </h3>
                    <p className="max-w-xl text-base leading-8 text-[var(--text-secondary)]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="flex flex-col gap-5 border-t border-white/10 pt-6 md:flex-row md:items-end md:justify-between">
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-[0.34em] text-[var(--accent)]">
                        {project.metricBadge}
                      </div>
                      <div className="mt-2 text-sm text-[var(--text-muted)]">
                        Interactive case study with problem framing, system design,
                        and benchmark outcomes.
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.34em] text-[var(--text-primary)]">
                      Explore Case Study
                      <span className="border border-white/10 p-3 transition group-hover:border-[rgba(242,168,28,0.2)] group-hover:text-[var(--accent)]">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            </TiltCard>
          ))}
        </div>

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </section>
  );
}
