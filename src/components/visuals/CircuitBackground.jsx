import React from 'react';

export default function CircuitBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 silicon-grid-bg opacity-80" />
      <div
        className="absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full blur-[140px] opacity-20"
        style={{ background: 'var(--accent-primary, #00F0FF)' }}
      />
      <div
        className="absolute top-1/3 -right-40 h-[540px] w-[540px] rounded-full blur-[160px] opacity-15"
        style={{ background: 'var(--accent-secondary, #8B5CF6)' }}
      />

      <svg
        className="absolute inset-0 w-full h-full opacity-[0.18]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="pcbTraceGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--accent-primary, #00F0FF)" stopOpacity="0.8" />
            <stop offset="100%" stopColor="var(--accent-secondary, #8B5CF6)" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        <g stroke="url(#pcbTraceGrad)" strokeWidth="1.2" fill="none">
          <path d="M 0 140 H 180 L 240 200 H 460 L 520 140 H 780" />
          <path d="M 100 0 V 110 L 160 170 V 360 L 220 420 V 640" />
          <path d="M 1100 80 H 860 L 800 140 H 620" />
          <path d="M 1240 520 H 980 L 920 460 H 700 L 640 520 H 420" />
          <circle cx="180" cy="140" r="3.5" fill="var(--accent-primary, #00F0FF)" />
          <circle cx="460" cy="200" r="3.5" fill="var(--accent-secondary, #8B5CF6)" />
          <circle cx="800" cy="140" r="3.5" fill="var(--accent-primary, #00F0FF)" />
          <circle cx="920" cy="460" r="3.5" fill="var(--accent-secondary, #8B5CF6)" />
        </g>
      </svg>
    </div>
  );
}
