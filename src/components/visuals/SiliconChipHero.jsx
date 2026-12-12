import React from 'react';
import { motion } from 'framer-motion';

export default function SiliconChipHero({ mode = 'silicon_die', profileImageUrl }) {
  if (mode === 'wafer_grid') {
    return (
      <div className="relative w-full max-w-[440px] aspect-square mx-auto flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
          className="relative w-80 h-80 sm:w-96 sm:h-96 rounded-full border border-cyan-400/30 bg-gradient-to-br from-slate-900/90 via-[#070B14] to-violet-950/50 p-6 shadow-[0_0_60px_rgba(0,240,255,0.14)] overflow-hidden"
        >
          <div className="w-full h-full rounded-full border border-violet-400/25 grid grid-cols-5 grid-rows-5 gap-1.5 p-4">
            {Array.from({ length: 25 }).map((_, i) => (
              <div
                key={i}
                className={`rounded-sm border ${
                  i % 3 === 0
                    ? 'border-cyan-400/40 bg-cyan-400/10'
                    : 'border-violet-400/25 bg-violet-500/10'
                }`}
              />
            ))}
          </div>
        </motion.div>
        {profileImageUrl && (
          <img
            src={profileImageUrl}
            alt="Arpan Bhuva"
            className="absolute w-24 h-24 rounded-full object-cover border-2 border-cyan-400/70 shadow-glow-cyan"
          />
        )}
      </div>
    );
  }

  // Default: Detailed Animated Semiconductor Die / IC Package
  const pins = Array.from({ length: 8 });

  return (
    <div className="relative w-full max-w-[460px] aspect-square mx-auto flex items-center justify-center select-none">
      {/* Ambient Halo */}
      <div
        className="absolute inset-8 rounded-full blur-3xl opacity-25 animate-pulse"
        style={{
          background:
            'radial-gradient(circle, var(--accent-primary, #00F0FF) 0%, var(--accent-secondary, #8B5CF6) 55%, transparent 75%)',
        }}
      />

      {/* Outer Package Frame */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7 }}
        className="relative w-[320px] h-[320px] sm:w-[370px] sm:h-[370px] flex items-center justify-center"
      >
        {/* Top Pins */}
        <div className="absolute -top-3 inset-x-12 flex justify-between">
          {pins.map((_, i) => (
            <motion.span
              key={`top-${i}`}
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2.2, delay: i * 0.15, repeat: Infinity }}
              className="w-2 h-5 rounded-t-sm bg-gradient-to-b from-cyan-300 to-cyan-600/40"
            />
          ))}
        </div>

        {/* Bottom Pins */}
        <div className="absolute -bottom-3 inset-x-12 flex justify-between">
          {pins.map((_, i) => (
            <motion.span
              key={`bot-${i}`}
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2.2, delay: i * 0.15 + 0.5, repeat: Infinity }}
              className="w-2 h-5 rounded-b-sm bg-gradient-to-t from-violet-300 to-violet-600/40"
            />
          ))}
        </div>

        {/* Left Pins */}
        <div className="absolute -left-3 inset-y-12 flex flex-col justify-between">
          {pins.map((_, i) => (
            <motion.span
              key={`left-${i}`}
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2.4, delay: i * 0.12, repeat: Infinity }}
              className="h-2 w-5 rounded-l-sm bg-gradient-to-r from-cyan-300 to-cyan-600/40"
            />
          ))}
        </div>

        {/* Right Pins */}
        <div className="absolute -right-3 inset-y-12 flex flex-col justify-between">
          {pins.map((_, i) => (
            <motion.span
              key={`right-${i}`}
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2.4, delay: i * 0.12 + 0.4, repeat: Infinity }}
              className="h-2 w-5 rounded-r-sm bg-gradient-to-l from-violet-300 to-violet-600/40"
            />
          ))}
        </div>

        {/* IC Substrate */}
        <div className="relative w-full h-full rounded-3xl bg-[#070D19] border border-cyan-400/35 shadow-[0_0_50px_rgba(0,240,255,0.14)] p-5 flex items-center justify-center">
          {/* Corner Alignment Fiducials */}
          <span className="absolute top-3 left-3 w-2.5 h-2.5 rounded-full bg-cyan-400/80 shadow-glow-cyan" />
          <span className="absolute top-3 right-3 w-2 h-2 rounded-full border border-slate-500" />
          <span className="absolute bottom-3 left-3 w-2 h-2 rounded-full border border-slate-500" />
          <span className="absolute bottom-3 right-3 w-2 h-2 rounded-full border border-slate-500" />

          {/* Silicon Die Core */}
          <div className="w-full h-full rounded-2xl bg-[#04070D] border border-violet-500/35 p-4 grid grid-cols-2 grid-rows-2 gap-3.5 relative overflow-hidden">
            {/* Block 1: RTL / FSM */}
            <div className="rounded-xl border border-cyan-400/25 bg-cyan-500/5 p-3 flex flex-col justify-between">
              <span className="text-[10px] font-mono text-cyan-400 tracking-wider">FSM_CTRL</span>
              <div className="flex items-center gap-1">
                <span className="h-1.5 w-6 rounded-full bg-cyan-400/70 animate-pulse" />
                <span className="h-1.5 w-3 rounded-full bg-cyan-400/30" />
              </div>
              <span className="text-[10px] font-mono text-slate-400">RTL // VERILOG</span>
            </div>

            {/* Block 2: ALU */}
            <div className="rounded-xl border border-violet-400/25 bg-violet-500/5 p-3 flex flex-col justify-between text-right">
              <span className="text-[10px] font-mono text-violet-300 tracking-wider">ALU_CORE</span>
              <div className="grid grid-cols-4 gap-1">
                {Array.from({ length: 8 }).map((_, idx) => (
                  <span
                    key={idx}
                    className={`h-2 rounded-xs ${
                      idx % 2 === 0 ? 'bg-violet-400/50' : 'bg-cyan-400/40'
                    }`}
                  />
                ))}
              </div>
              <span className="text-[10px] font-mono text-slate-400">SYSTEMVERILOG</span>
            </div>

            {/* Block 3: Timing / Sim */}
            <div className="rounded-xl border border-violet-400/25 bg-violet-500/5 p-3 flex flex-col justify-between">
              <span className="text-[10px] font-mono text-violet-300 tracking-wider">
                TIMING_SIM
              </span>
              <svg viewBox="0 0 80 20" className="w-full h-5">
                <polyline
                  fill="none"
                  stroke="#00F0FF"
                  strokeWidth="1.5"
                  points="0,15 12,15 12,5 28,5 28,15 44,15 44,5 60,5 60,15 80,15"
                />
              </svg>
              <span className="text-[10px] font-mono text-slate-400">QUARTUS // VIVADO</span>
            </div>

            {/* Block 4: Silicon / Profile */}
            <div className="rounded-xl border border-cyan-400/25 bg-cyan-500/5 p-3 flex flex-col justify-between text-right">
              <span className="text-[10px] font-mono text-cyan-400 tracking-wider">SILICON_IO</span>
              <div className="flex items-center justify-end gap-2">
                <span className="text-[10px] font-mono text-slate-300 leading-tight">
                  ECE
                  <br />
                  VLSI
                </span>
                {profileImageUrl ? (
                  <img
                    src={profileImageUrl}
                    alt="Arpan Bhuva"
                    className="w-8 h-8 rounded-lg object-cover border border-cyan-400/50"
                  />
                ) : (
                  <div className="w-8 h-8 rounded-lg bg-cyan-400/15 border border-cyan-400/40" />
                )}
              </div>
              <span className="text-[10px] font-mono text-slate-400">ASIC // FPGA</span>
            </div>

            {/* Center Die Bus Junction (flex-centered so Framer Motion scale never shifts position) */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <motion.div
                animate={{ scale: [1, 1.08, 1], opacity: [0.85, 1, 0.85] }}
                transition={{ duration: 2.6, repeat: Infinity }}
                className="w-10 h-10 rounded-xl bg-[#070D19] border border-cyan-400/60 shadow-glow-cyan flex items-center justify-center"
              >
                <span className="text-[10px] font-mono font-bold text-cyan-300">CLK</span>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
