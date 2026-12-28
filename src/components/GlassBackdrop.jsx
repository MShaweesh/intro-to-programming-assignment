import React from 'react';

export default function GlassBackdrop() {
  return (
    <div className="ai-pattern-backdrop" aria-hidden="true">
      {/* Crisp subtle AI hex/dot matrix pattern across the whole canvas */}
      <div className="ai-dot-pattern" />

      {/* Rotating AI Neural Core & Orbital Tensor Rings (Top-Right) */}
      <svg className="ai-orbit-svg orbit-primary" viewBox="0 0 600 600" fill="none">
        {/* Outer rotating dashed telemetry ring */}
        <g className="spin-cw-slow">
          <circle cx="300" cy="300" r="270" stroke="currentColor" strokeWidth="1.2" strokeDasharray="6 10" strokeOpacity="0.45" />
          <circle cx="300" cy="300" r="244" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.28" />
          <circle cx="300" cy="30" r="5" fill="currentColor" fillOpacity="0.8" />
          <circle cx="570" cy="300" r="4" fill="currentColor" fillOpacity="0.6" />
          <circle cx="300" cy="570" r="5" fill="currentColor" fillOpacity="0.8" />
          <circle cx="30" cy="300" r="4" fill="currentColor" fillOpacity="0.6" />
        </g>

        {/* Middle counter-rotating AI neural ring with synaptic spokes */}
        <g className="spin-ccw-med">
          <circle cx="300" cy="300" r="190" stroke="currentColor" strokeWidth="1.4" strokeDasharray="24 14 4 14" strokeOpacity="0.52" />
          <polygon
            points="300,120 456,210 456,390 300,480 144,390 144,210"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeOpacity="0.34"
          />
          <line x1="300" y1="120" x2="300" y2="480" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.22" />
          <line x1="144" y1="210" x2="456" y2="390" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.22" />
          <line x1="456" y1="210" x2="144" y2="390" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.22" />
          <circle cx="300" cy="120" r="5" fill="currentColor" />
          <circle cx="456" cy="210" r="4.5" fill="currentColor" />
          <circle cx="456" cy="390" r="4.5" fill="currentColor" />
          <circle cx="300" cy="480" r="5" fill="currentColor" />
          <circle cx="144" cy="390" r="4.5" fill="currentColor" />
          <circle cx="144" cy="210" r="4.5" fill="currentColor" />
        </g>

        {/* Inner rotating tensor core */}
        <g className="spin-cw-fast">
          <circle cx="300" cy="300" r="110" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 8" strokeOpacity="0.6" />
          <rect x="235" y="235" width="130" height="130" rx="18" stroke="currentColor" strokeWidth="1.1" strokeOpacity="0.4" />
          <circle cx="300" cy="300" r="42" stroke="currentColor" strokeWidth="1.4" strokeOpacity="0.55" />
          <circle cx="300" cy="300" r="9" fill="currentColor" fillOpacity="0.85" />
        </g>
      </svg>

      {/* Secondary Rotating AI Orbital Matrix (Bottom-Left) */}
      <svg className="ai-orbit-svg orbit-secondary" viewBox="0 0 500 500" fill="none">
        <g className="spin-ccw-slow">
          <circle cx="250" cy="250" r="220" stroke="currentColor" strokeWidth="1.2" strokeDasharray="10 12" strokeOpacity="0.42" />
          <circle cx="250" cy="250" r="165" stroke="currentColor" strokeWidth="1" strokeOpacity="0.3" />
          <polygon
            points="250,85 393,167 393,333 250,415 107,333 107,167"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeOpacity="0.35"
          />
          <circle cx="250" cy="85" r="4.5" fill="currentColor" />
          <circle cx="393" cy="333" r="4.5" fill="currentColor" />
          <circle cx="107" cy="333" r="4.5" fill="currentColor" />
        </g>
        <g className="spin-cw-med">
          <circle cx="250" cy="250" r="95" stroke="currentColor" strokeWidth="1.4" strokeDasharray="16 10" strokeOpacity="0.5" />
          <circle cx="250" cy="250" r="32" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.45" />
        </g>
      </svg>
    </div>
  );
}
