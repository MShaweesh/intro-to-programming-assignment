import React, { useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Code2,
  Gauge,
  ListChecks,
  Play,
  Terminal,
} from 'lucide-react';
import CodeBlock from './CodeBlock.jsx';
import InteractiveSimulator from './InteractiveSimulator.jsx';

export default function ProblemCard({
  problem,
  lang,
  copy,
  isReviewed,
  onToggleReview,
  prevProblem,
  nextProblem,
  onNavigate,
}) {
  const [activeTab, setActiveTab] = useState('solution');
  const isRtl = lang === 'ar';

  return (
    <article id={`problem-${problem.id}`} className="glass-pane problem-stage">
      <div className="stage-head">
        <div className="stage-title-row">
          <div className="stage-index">0{problem.id}</div>
          <div>
            <h2 className="stage-title">{problem.title[lang]}</h2>
            <p className="stage-prompt">{problem.prompt[lang]}</p>
          </div>
        </div>

        <div className="stage-meta-actions">
          <span className="complexity-badge" title={copy.complexityLabel}>
            <Gauge size={13} />
            <span>{problem.complexity}</span>
          </span>
          <button
            type="button"
            className={`review-toggle-btn no-print ${isReviewed ? 'reviewed' : ''}`}
            onClick={() => onToggleReview(problem.id)}
            aria-pressed={isReviewed}
          >
            {isReviewed ? <CheckCircle2 size={15} /> : <Circle size={15} />}
            <span>{isReviewed ? copy.reviewedDone : copy.markReviewed}</span>
          </button>
        </div>
      </div>

      <div className="stage-tags">
        {problem.tags.map((tag) => (
          <span key={tag} className="tensor-tag">
            {tag}
          </span>
        ))}
      </div>

      <div className="ml-note">
        <strong>{copy.aiRelevanceLabel}</strong> {problem.aiRelevance[lang]}
      </div>

      <div className="stage-tabs no-print" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'solution'}
          className={`stage-tab ${activeTab === 'solution' ? 'active' : ''}`}
          onClick={() => setActiveTab('solution')}
        >
          <Code2 size={16} />
          <span>{copy.tabSolution}</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'simulator'}
          className={`stage-tab ${activeTab === 'simulator' ? 'active' : ''}`}
          onClick={() => setActiveTab('simulator')}
        >
          <Play size={16} />
          <span>{copy.tabSimulator}</span>
        </button>
      </div>

      {activeTab === 'solution' ? (
        <div className="solution-split">
          <CodeBlock
            code={problem.code}
            filename={problem.filename}
            copyLabel={copy.copyCode}
            copiedLabel={copy.copied}
          />
          <div className="side-stack">
            <div className="steps-glass">
              <h3 className="section-label">
                <ListChecks size={15} />
                <span>{copy.stepsTitle}</span>
              </h3>
              <ol className="steps-list">
                {problem.steps[lang].map((step, i) => (
                  <li key={i}>
                    <span className="step-idx">{i + 1}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="output-frame">
              <div className="output-head">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <Terminal size={13} />
                  {copy.outputTitle}
                </span>
                <span>Python 3.14</span>
              </div>
              <pre className="output-pre">{problem.output}</pre>
            </div>
          </div>
        </div>
      ) : (
        <InteractiveSimulator problemId={problem.id} copy={copy} />
      )}

      {/* Previous / Next Problem Navigation in Focused Mode */}
      {onNavigate && (prevProblem || nextProblem) && (
        <div className="stage-nav-footer no-print">
          {prevProblem ? (
            <button
              type="button"
              className="stage-nav-btn"
              onClick={() => onNavigate(prevProblem.id)}
            >
              {isRtl ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
              <div>
                <div className="nav-dir-label">{copy.prevProblem}</div>
                <div className="nav-target-title">{prevProblem.shortLabel[lang]}</div>
              </div>
            </button>
          ) : (
            <span />
          )}

          {nextProblem ? (
            <button
              type="button"
              className="stage-nav-btn next"
              onClick={() => onNavigate(nextProblem.id)}
            >
              <div>
                <div className="nav-dir-label">{copy.nextProblem}</div>
                <div className="nav-target-title">{nextProblem.shortLabel[lang]}</div>
              </div>
              {isRtl ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
            </button>
          ) : (
            <span />
          )}
        </div>
      )}
    </article>
  );
}
