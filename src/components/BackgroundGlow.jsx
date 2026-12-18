import React from 'react';

/**
 * Ambient background layer: developer grid, soft ambient radial glows, and drifting particles.
 */
export default function BackgroundGlow() {
  return (
    <div aria-hidden="true" className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Pitch-black canvas base */}
      <div className="absolute inset-0 bg-[#070708]" />

      {/* Subtle architectural developer grid */}
      <div className="absolute inset-0 dev-grid-bg" />

      {/* Top subtle silver glow */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[550px] rounded-full bg-gradient-to-b from-white/10 to-transparent blur-3xl pointer-events-none ambient-glow-silver" />

      {/* Right ambient cyan glow */}
      <div className="absolute top-1/3 -right-24 w-[500px] h-[500px] rounded-full bg-cyan-400/[0.04] blur-3xl pointer-events-none ambient-glow-cyan" />

      {/* Bottom left ambient stone glow */}
      <div className="absolute bottom-20 left-10 w-[600px] h-[450px] rounded-full bg-slate-400/[0.03] blur-3xl pointer-events-none ambient-glow-silver" />

      {/* Precision drifting particles */}
      <div className="absolute top-[18%] left-[15%] w-1.5 h-1.5 rounded-full bg-cyan-300 shadow-[0_0_8px_rgba(34,211,238,0.8)] anim-drift-1" />
      <div className="absolute top-[28%] right-[22%] w-1 h-1 rounded-full bg-white shadow-[0_0_6px_rgba(255,255,255,0.8)] anim-drift-2" />
      <div className="absolute top-[48%] left-[28%] w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.7)] anim-drift-3" />
      <div className="absolute top-[65%] right-[14%] w-1 h-1 rounded-full bg-white shadow-[0_0_6px_rgba(255,255,255,0.7)] anim-drift-1" />
      <div className="absolute top-[82%] left-[38%] w-1.5 h-1.5 rounded-full bg-cyan-300 shadow-[0_0_8px_rgba(34,211,238,0.8)] anim-drift-2" />
      <div className="absolute top-[92%] right-[32%] w-1 h-1 rounded-full bg-white shadow-[0_0_6px_rgba(255,255,255,0.7)] anim-drift-3" />
    </div>
  );
}
