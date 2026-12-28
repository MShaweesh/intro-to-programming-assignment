import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Download,
  ExternalLink,
  Globe,
  GraduationCap,
  Keyboard,
  Moon,
  Printer,
  Sun,
  Users,
} from 'lucide-react';
import GlassBackdrop from './components/GlassBackdrop.jsx';
import MLPipelineVisual from './components/MLPipelineVisual.jsx';
import ProblemCard from './components/ProblemCard.jsx';
import { PROBLEMS, UI_COPY } from './data/assignmentData.js';

export default function App() {
  const [lang, setLang] = useState(() => localStorage.getItem('route_assign_lang') || 'ar');
  const [theme, setTheme] = useState(() => localStorage.getItem('route_assign_theme') || 'light');
  const [viewMode, setViewMode] = useState('workspace'); // 'workspace' | 'all'
  const [activeId, setActiveId] = useState(1);
  const [now, setNow] = useState(() => new Date());
  const [reviewedIds, setReviewedIds] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('route_assign_reviewed') || '[]');
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  // Live Date & Time ticking every second
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    localStorage.setItem('route_assign_lang', lang);
  }, [lang]);

  useEffect(() => {
    const html = document.documentElement;
    html.classList.remove('dark', 'light');
    html.classList.add(theme);
    localStorage.setItem('route_assign_theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('route_assign_reviewed', JSON.stringify(reviewedIds));
  }, [reviewedIds]);

  // Keyboard shortcuts: 1-6 to jump to problem, Left/Right arrows to step
  useEffect(() => {
    const handleKeyDown = (e) => {
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || e.metaKey || e.ctrlKey || e.altKey) {
        return;
      }
      if (e.key >= '1' && e.key <= '6') {
        setActiveId(Number(e.key));
        return;
      }
      const isRtl = lang === 'ar';
      if (e.key === 'ArrowRight') {
        setActiveId((prev) => (isRtl ? Math.max(1, prev - 1) : Math.min(6, prev + 1)));
      } else if (e.key === 'ArrowLeft') {
        setActiveId((prev) => (isRtl ? Math.min(6, prev + 1) : Math.max(1, prev - 1)));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lang]);

  const toggleReview = (id) => {
    setReviewedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleExportPdf = () => {
    const prevMode = viewMode;
    setViewMode('all');
    const restore = () => {
      setViewMode(prevMode);
      window.removeEventListener('afterprint', restore);
    };
    window.addEventListener('afterprint', restore);
    setTimeout(() => window.print(), 120);
  };

  const copy = UI_COPY[lang];
  const locale = lang === 'ar' ? 'ar-EG' : 'en-US';

  const formattedDate = new Intl.DateTimeFormat(locale, {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(now);

  const formattedTime = new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).format(now);

  const activeIndex = PROBLEMS.findIndex((p) => p.id === activeId);
  const activeProblem = PROBLEMS[activeIndex] || PROBLEMS[0];
  const prevProblem = activeIndex > 0 ? PROBLEMS[activeIndex - 1] : null;
  const nextProblem = activeIndex < PROBLEMS.length - 1 ? PROBLEMS[activeIndex + 1] : null;
  const reviewPercent = Math.round((reviewedIds.length / PROBLEMS.length) * 100);

  const handleSelectProblem = (id) => {
    setActiveId(id);
    if (viewMode === 'all') {
      const el = document.getElementById(`problem-${id}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <GlassBackdrop />

      <div className="app-shell">
        {/* Floating Frosted Glass Header */}
        <header className="header-wrap">
          <nav className="header-bar" aria-label="Main Navigation">
            <a
              href="https://routeeg.com/"
              target="_blank"
              rel="noreferrer"
              className="brand-link"
            >
              <div className="route-mark" aria-hidden="true">
                R.
              </div>
              <div>
                <div className="brand-name">{copy.brandName}</div>
                <div className="brand-sub">{copy.brandSub}</div>
              </div>
            </a>

            {/* Live Date & Time with Hours : Minutes : Seconds */}
            <div className="telemetry-clock" aria-live="polite" title={copy.liveTimeLabel}>
              <span className="pulse-dot" aria-hidden="true" />
              <span className="clock-date">{formattedDate}</span>
              <span className="clock-hms">{formattedTime}</span>
            </div>

            <div className="header-actions no-print">
              <button
                type="button"
                className="glass-btn"
                onClick={() => setLang((prev) => (prev === 'ar' ? 'en' : 'ar'))}
                aria-label="Toggle Language"
              >
                <Globe size={15} />
                <span>{copy.langToggle}</span>
              </button>

              <button
                type="button"
                className="glass-btn"
                onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
                aria-label="Toggle Theme"
              >
                {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
                <span>{theme === 'dark' ? copy.themeLight : copy.themeDark}</span>
              </button>
            </div>
          </nav>
        </header>

        <main className="container">
          {/* Asymmetric Editorial Bento Glass Hero */}
          <section className="bento-hero">
            <div className="glass-pane hero-crystal">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div className="meta-strip">
                  <span className="eyebrow-tag">{copy.badgeTrack}</span>
                  <span className="eyebrow-tag mono">{copy.badgeCourse}</span>
                </div>

                <h1 className="hero-headline">
                  {copy.heroTitleStart}
                  <em>{copy.heroTitleHighlight}</em>
                  {copy.heroTitleEnd}
                </h1>

                <p className="hero-copy">{copy.heroDesc}</p>
              </div>

              <div className="hero-footer-bar">
                <div className="hero-cta-group no-print">
                  <a
                    href="./assignment_progarming.ipynb"
                    download="assignment_progarming.ipynb"
                    className="glass-btn glass-btn-accent"
                  >
                    <Download size={15} />
                    <span>{copy.downloadNotebook}</span>
                  </a>
                  <button type="button" className="glass-btn" onClick={handleExportPdf}>
                    <Printer size={15} />
                    <span>{copy.exportPdf}</span>
                  </button>
                  <a
                    href="https://routeeg.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="glass-btn"
                  >
                    <ExternalLink size={15} />
                    <span>{copy.visitRoute}</span>
                  </a>
                </div>
                <span className="runtime-pill">6 / 6 Solved • Python 3.14 • NumPy</span>
              </div>
            </div>

            {/* Right Bento Stack: Student + Academic Supervision */}
            <div className="bento-side">
              <div className="glass-pane identity-pane">
                <div className="micro-kicker">
                  <GraduationCap size={14} />
                  <span>{copy.studentLabel}</span>
                </div>
                <div className="author-header">
                  <div className="monogram-seal" aria-hidden="true">
                    MS
                  </div>
                  <div>
                    <h2 className="author-name">{copy.studentName}</h2>
                    <p className="author-title">{copy.studentRole}</p>
                  </div>
                </div>
              </div>

              <div className="glass-pane supervision-pane">
                <div className="sup-header-row">
                  <div className="micro-kicker">
                    <Users size={14} />
                    <span>{copy.supervisionLabel}</span>
                  </div>
                  <span className="sup-status-badge">
                    {lang === 'ar' ? 'جاهز للمراجعة • 6/6' : 'Ready for Review • 6/6'}
                  </span>
                </div>

                <div className="sup-program-banner">
                  <div className="sup-program-title">
                    {lang === 'ar'
                      ? 'دبلومة الذكاء الاصطناعي وتعلم الآلة — Route Academy'
                      : 'AI & Machine Learning Diploma — Route Academy'}
                  </div>
                  <p className="sup-program-note">
                    {lang === 'ar'
                      ? 'تقديراً للإشراف الأكاديمي والتوجيه العملي في إتقان أساسيات البرمجة والحوسبة العددية بـ NumPy.'
                      : 'In appreciation of academic supervision and practical mentorship in Python & NumPy numerical computing.'}
                  </p>
                </div>

                <div className="supervision-cards">
                  <div className="sup-glass-tile">
                    <div className="sup-tile-top">
                      <span className="sup-avatar" aria-hidden="true">
                        {lang === 'ar' ? 'هـ' : 'HE'}
                      </span>
                      <span className="sup-label">{copy.lecturerRole}</span>
                    </div>
                    <span className="sup-person">{copy.lecturerName}</span>
                    <span className="sup-accent-bar" aria-hidden="true" />
                  </div>
                  <div className="sup-glass-tile">
                    <div className="sup-tile-top">
                      <span className="sup-avatar" aria-hidden="true">
                        {lang === 'ar' ? 'أ' : 'AA'}
                      </span>
                      <span className="sup-label">{copy.mentorRole}</span>
                    </div>
                    <span className="sup-person">{copy.mentorName}</span>
                    <span className="sup-accent-bar" aria-hidden="true" />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Interactive AI & ML Tensor Pipeline Visual */}
          <MLPipelineVisual
            lang={lang}
            activeId={activeId}
            onSelect={handleSelectProblem}
            reviewedIds={reviewedIds}
          />

          {/* Workspace Mode Switcher + Mentor Review Progress Bar */}
          <div className="glass-pane workspace-toolbar no-print">
            <div className="toolbar-left-group">
              <div className="review-progress-wrap">
                <div className="review-progress-text">
                  <CheckCircle2 size={15} style={{ color: '#10b981' }} />
                  <span>{copy.reviewProgress(reviewedIds.length, PROBLEMS.length)}</span>
                </div>
                <div className="review-track" aria-hidden="true">
                  <div className="review-fill" style={{ width: `${reviewPercent}%` }} />
                </div>
              </div>

              <span className="kbd-hint">
                <Keyboard size={13} />
                <span>{copy.keyboardHint}</span>
              </span>
            </div>

            <div className="view-switch" role="group" aria-label="Layout Mode">
              <button
                type="button"
                className={`view-switch-btn ${viewMode === 'workspace' ? 'active' : ''}`}
                onClick={() => setViewMode('workspace')}
              >
                {lang === 'ar' ? 'عرض تفاعلي مُركز' : 'Focused Lab View'}
              </button>
              <button
                type="button"
                className={`view-switch-btn ${viewMode === 'all' ? 'active' : ''}`}
                onClick={() => setViewMode('all')}
              >
                {copy.filterAll}
              </button>
            </div>
          </div>

          {/* Master-Detail Glass Workspace OR Full Scroll View */}
          {viewMode === 'workspace' ? (
            <section className="workspace-split" aria-label="Interactive Solutions Workspace">
              <aside className="glass-pane problem-rail no-print" aria-label="Problem Index">
                {PROBLEMS.map((p) => {
                  const isRev = reviewedIds.includes(p.id);
                  return (
                    <button
                      key={p.id}
                      type="button"
                      className={`rail-item ${activeId === p.id ? 'active' : ''}`}
                      onClick={() => setActiveId(p.id)}
                    >
                      <span className={`rail-num ${isRev ? 'reviewed' : ''}`}>
                        {isRev ? '✓' : `0${p.id}`}
                      </span>
                      <div style={{ minWidth: 0 }}>
                        <div className="rail-title">{p.shortLabel[lang]}</div>
                        <div className="rail-sub">{p.complexity}</div>
                      </div>
                    </button>
                  );
                })}
              </aside>

              <ProblemCard
                key={activeProblem.id}
                problem={activeProblem}
                lang={lang}
                copy={copy}
                isReviewed={reviewedIds.includes(activeProblem.id)}
                onToggleReview={toggleReview}
                prevProblem={prevProblem}
                nextProblem={nextProblem}
                onNavigate={setActiveId}
              />
            </section>
          ) : (
            <section className="all-problems-stack" aria-label="All Assignment Solutions">
              {PROBLEMS.map((problem) => (
                <ProblemCard
                  key={problem.id}
                  problem={problem}
                  lang={lang}
                  copy={copy}
                  isReviewed={reviewedIds.includes(problem.id)}
                  onToggleReview={toggleReview}
                />
              ))}
            </section>
          )}
        </main>

        {/* Frosted Glass Footer */}
        <footer className="site-footer container">
          <div className="glass-pane footer-bar">
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>{copy.studentName}</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: 4 }}>
                {copy.footerNote}
              </div>
            </div>
            <div className="footer-links">
              <a
                href="https://routeeg.com/"
                target="_blank"
                rel="noreferrer"
                className="footer-link"
              >
                <span>routeeg.com</span>
                <ExternalLink size={14} />
              </a>
              <span className="clock-hms">{formattedTime}</span>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
