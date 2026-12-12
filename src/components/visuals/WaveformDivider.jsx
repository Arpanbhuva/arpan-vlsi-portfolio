import React from 'react';
import { motion } from 'framer-motion';

export default function WaveformDivider({ label = 'SIGNAL // CLK_BUS_SYNC' }) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
      <div className="flex items-center gap-4">
        <span className="text-[11px] font-mono uppercase tracking-widest text-cyan-400/80 whitespace-nowrap">
          {label}
        </span>
        <div className="flex-1 overflow-hidden h-6 flex items-center">
          <svg
            viewBox="0 0 600 24"
            preserveAspectRatio="none"
            className="w-full h-5 opacity-60"
          >
            <motion.path
              d="M0 18 H40 V6 H80 V18 H120 V6 H160 V18 H200 V6 H240 V18 H280 V6 H320 V18 H360 V6 H400 V18 H440 V6 H480 V18 H520 V6 H560 V18 H600"
              fill="none"
              stroke="var(--accent-primary, #00F0FF)"
              strokeWidth="1.4"
              initial={{ pathLength: 0.2, opacity: 0.4 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: 'easeOut' }}
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
