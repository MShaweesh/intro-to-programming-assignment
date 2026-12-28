import React from 'react';
import { BrainCircuit, Cpu, Layers, Sigma, Sparkles, SlidersHorizontal } from 'lucide-react';

const STAGES = [
  {
    id: 1,
    icon: SlidersHorizontal,
    code: 'Norm [0, 1]',
    ar: 'تطبيع الميزات',
    en: 'Feature Scaling',
    dim: '(3×3) Tensor',
  },
  {
    id: 2,
    icon: Sparkles,
    code: 'L2 Distance',
    ar: 'أقرب جار k-NN',
    en: 'Nearest Neighbor',
    dim: '(10,) Vector',
  },
  {
    id: 3,
    icon: Layers,
    code: 'Top-K Select',
    ar: 'انتقاء الرتب O(n)',
    en: 'Order Statistics',
    dim: '(5×5) Matrix',
  },
  {
    id: 4,
    icon: Cpu,
    code: 'Axis Reduce',
    ar: 'تجميع الدفعات',
    en: 'Batch Reduction',
    dim: '(6×4) Batch',
  },
  {
    id: 5,
    icon: BrainCircuit,
    code: 'Token Mask',
    ar: 'قناع القيم -1',
    en: 'Sentinel Masking',
    dim: '(30,) Sequence',
  },
  {
    id: 6,
    icon: Sigma,
    code: 'Zero-Mean μ',
    ar: 'توسيط PCA',
    en: 'Mean Centering',
    dim: '(3×3) LayerNorm',
  },
];

export default function MLPipelineVisual({ lang, activeId, onSelect, reviewedIds = [] }) {
  return (
    <section className="glass-pane ml-pipeline-card" aria-label="AI & ML Tensor Pipeline">
      <div className="pipeline-header">
        <div className="pipeline-title-group">
          <span className="pipeline-badge">
            <BrainCircuit size={15} />
            <span>{lang === 'ar' ? 'خط أنابيب معالجة البيانات بالذكاء الاصطناعي' : 'AI & ML Tensor Preprocessing Pipeline'}</span>
          </span>
          <p className="pipeline-sub">
            {lang === 'ar'
              ? 'كل مسألة في هذا التكليف تمثل مرحلة أساسية في تجهيز التنسورات قبل تغذية نماذج تعلم الآلة — اضغط على أي عقدة لاستعراض الحل.'
              : 'Each NumPy problem maps directly to a core tensor operation in modern Machine Learning — click any node to inspect its solution.'}
          </p>
        </div>

        {/* Crisp Animated Mini Neural Network SVG */}
        <svg
          className="mini-nn-svg"
          viewBox="0 0 180 64"
          fill="none"
          aria-hidden="true"
        >
          {/* Synaptic connections */}
          <g stroke="currentColor" strokeOpacity="0.24" strokeWidth="1.2">
            <line x1="22" y1="16" x2="72" y2="12" />
            <line x1="22" y1="16" x2="72" y2="32" />
            <line x1="22" y1="16" x2="72" y2="52" />
            <line x1="22" y1="48" x2="72" y2="12" />
            <line x1="22" y1="48" x2="72" y2="32" />
            <line x1="22" y1="48" x2="72" y2="52" />

            <line x1="72" y1="12" x2="122" y2="20" />
            <line x1="72" y1="12" x2="122" y2="44" />
            <line x1="72" y1="32" x2="122" y2="20" />
            <line x1="72" y1="32" x2="122" y2="44" />
            <line x1="72" y1="52" x2="122" y2="20" />
            <line x1="72" y1="52" x2="122" y2="44" />

            <line x1="122" y1="20" x2="162" y2="32" />
            <line x1="122" y1="44" x2="162" y2="32" />
          </g>

          {/* Animated Signal Pulses */}
          <circle r="2.6" className="nn-pulse">
            <animateMotion dur="3.2s" repeatCount="indefinite" path="M22,16 L72,32 L122,20 L162,32" />
          </circle>
          <circle r="2.4" className="nn-pulse" style={{ opacity: 0.75 }}>
            <animateMotion dur="3.8s" begin="1.1s" repeatCount="indefinite" path="M22,48 L72,12 L122,44 L162,32" />
          </circle>

          {/* Input Layer */}
          <circle cx="22" cy="16" r="5" className="nn-node" />
          <circle cx="22" cy="48" r="5" className="nn-node" />
          {/* Hidden Layer 1 */}
          <circle cx="72" cy="12" r="5" className="nn-node" />
          <circle cx="72" cy="32" r="5" className="nn-node nn-node-active" />
          <circle cx="72" cy="52" r="5" className="nn-node" />
          {/* Hidden Layer 2 */}
          <circle cx="122" cy="20" r="5" className="nn-node" />
          <circle cx="122" cy="44" r="5" className="nn-node" />
          {/* Output Layer */}
          <circle cx="162" cy="32" r="6" className="nn-node nn-node-active" />
        </svg>
      </div>

      <div className="pipeline-nodes-grid">
        {STAGES.map((stage) => {
          const Icon = stage.icon;
          const isSelected = activeId === stage.id;
          const isReviewed = reviewedIds.includes(stage.id);
          return (
            <button
              key={stage.id}
              type="button"
              className={`pipeline-node ${isSelected ? 'active' : ''}`}
              onClick={() => onSelect(stage.id)}
            >
              <div className="pnode-top">
                <span className="pnode-icon">
                  <Icon size={15} />
                </span>
                <span className="pnode-dim">
                  {isReviewed ? '✓ ' : ''}
                  {stage.dim}
                </span>
              </div>
              <div className="pnode-name">{lang === 'ar' ? stage.ar : stage.en}</div>
              <div className="pnode-code">{stage.code}</div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
