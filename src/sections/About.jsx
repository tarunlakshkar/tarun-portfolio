import React from 'react';
import { portfolioData } from '../data/portfolioData';
import Icon from '../components/Icon';

export default function About() {
  const { about } = portfolioData;

  return (
    <section id="about" className="px-gutter py-space-2xl relative overflow-hidden bg-transparent">
      {/* Subtle ambient radial aura */}
      <div className="absolute left-1/4 top-1/2 -translate-y-1/2 -translate-x-1/2 w-[580px] h-[580px] rounded-full bg-primary/[0.03] blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full flex flex-col lg:flex-row items-stretch gap-space-xl lg:gap-space-2xl relative z-10">
        {/* LEFT COLUMN (~42%): 3D Viewport with Architectural Crosshair Accents */}
        <div className="w-full lg:w-[42%] flex flex-col justify-between relative rounded-2xl border border-outline-variant/30 bg-surface-container-lowest/80 backdrop-blur-md p-space-md sm:p-space-lg shadow-2xl group overflow-hidden">
          {/* Architectural Corner Crosshairs */}
          <div className="absolute top-2 left-2 w-2.5 h-2.5 border-t border-l border-primary/40 pointer-events-none" />
          <div className="absolute top-2 right-2 w-2.5 h-2.5 border-t border-r border-primary/40 pointer-events-none" />
          <div className="absolute bottom-2 left-2 w-2.5 h-2.5 border-b border-l border-primary/40 pointer-events-none" />
          <div className="absolute bottom-2 right-2 w-2.5 h-2.5 border-b border-r border-primary/40 pointer-events-none" />

          {/* Viewport Header Badge */}
          <div className="flex items-center justify-between gap-2 pb-space-sm border-b border-outline-variant/20 relative z-20">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="font-label-code text-[10px] tracking-widest text-primary-fixed-dim uppercase">
                {/* DEVELOPER WORKSTATION */}
              </span>
            </div>
            <span className="font-label-code text-[10px] text-outline tracking-wider">
              {/* JAIPUR, IN */}
            </span>
          </div>

          {/* Canvas Scene Area */}
          <div className="relative w-full flex-1 min-h-[340px] md:min-h-[420px] flex items-center justify-center p-1 my-space-sm overflow-hidden rounded-xl border border-outline-variant/30 shadow-2xl group/desk">
            <img
              src={about.workstationImage}
              alt="Tarun Lakshkar Developer Workstation"
              className="w-full h-full object-cover object-center rounded-lg transition-transform duration-500 group-hover/desk:scale-[1.02]"
            />
          </div>

          {/* Viewport Footer Meta */}
          <div className="pt-space-sm border-t border-outline-variant/20 flex items-center justify-between text-on-surface-variant relative z-20 text-xs">
            <div className="flex items-center gap-2 text-primary-fixed-dim font-label-code text-[11px]">
              <Icon name="view_in_ar" size={16} />
              <span>Full-Stack &amp; AI Workspace</span>
            </div>
            <span className="font-label-code text-[10px] text-outline">v2.6</span>
          </div>
        </div>

        {/* RIGHT COLUMN (~58%): Editorial Narrative & Specifications */}
        <div className="w-full lg:w-[58%] flex flex-col justify-center text-left py-space-xs">
          {/* Eyebrow Tag */}
          <div className="font-label-code text-primary-fixed-dim text-xs uppercase tracking-widest flex items-center gap-2 mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
            <span>Profile &amp; Engineering Philosophy</span>
          </div>

          {/* Shining Headline */}
          <div className="mb-space-md">
            <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight uppercase leading-none metallic-shimmer-title">
              ABOUT ME
            </h2>
          </div>

          {/* Divider with glowing center node */}
          <div className="w-full relative h-[1px] bg-gradient-to-r from-primary/30 via-primary/10 to-transparent mb-space-lg flex items-center">
            <span className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
          </div>

          {/* Narrative Lead Paragraphs */}
          <div className="flex flex-col gap-space-sm mb-space-lg max-w-2xl">
            <p className="font-body-md text-body-md sm:text-lg leading-relaxed text-on-surface-variant">
              I'm <span className="text-on-surface font-semibold">Tarun Lakshkar</span>, a{' '}
              <span className="text-primary font-medium">B.Tech Computer Science</span> student specializing in{' '}
              <span className="text-primary font-medium">Artificial Intelligence &amp; Data Science</span> and a passionate{' '}
              <span className="text-on-surface font-semibold">Full Stack Developer</span>. I transform complex engineering concepts into clean, high-performance web applications and practical AI solutions.
            </p>
            {/* <p className="font-body-sm text-body-sm text-outline leading-relaxed">
              My development progression spans{' '}
              <span className="font-label-code text-primary-fixed-dim text-xs">
                HTML → CSS → JavaScript → React → Node.js → Express.js → MongoDB → REST APIs
              </span>
              , reinforced with deep discipline in <strong className="text-on-surface font-medium">Data Structures &amp; Algorithms in C++</strong>, <strong className="text-on-surface font-medium">Python</strong>, and applied <strong className="text-on-surface font-medium">Machine Learning</strong> across production platforms like <span className="text-primary">Canton Row</span>, <span className="text-primary">MediBrief</span>, and the <span className="text-primary">BR Agarwal School Website</span>.
            </p> */}
          </div>

          {/* Highlighted Profile Specs Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-space-lg gap-y-3 mb-space-lg pt-1 text-left">
            <div className="flex flex-col gap-0.5">
              <span className="font-label-code text-[11px] uppercase tracking-wider text-outline flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-cyan-400 shadow-[0_0_6px_rgba(34,211,238,0.8)]" />
                <span>Name</span>
              </span>
              <span className="font-body-md text-on-surface font-semibold text-base sm:text-lg tracking-tight">
                {about.name}
              </span>
            </div>

            <div className="flex flex-col gap-0.5">
              <span className="font-label-code text-[11px] uppercase tracking-wider text-outline flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-cyan-400 shadow-[0_0_6px_rgba(34,211,238,0.8)]" />
                <span>Education</span>
              </span>
              <span className="font-body-md text-on-surface font-semibold text-base sm:text-lg tracking-tight">
                {about.education}
              </span>
            </div>

            <div className="flex flex-col gap-0.5">
              <span className="font-label-code text-[11px] uppercase tracking-wider text-outline flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-cyan-400 shadow-[0_0_6px_rgba(34,211,238,0.8)]" />
                <span>Specialization</span>
              </span>
              <span className="font-body-md text-on-surface font-semibold text-base sm:text-lg tracking-tight">
                {about.specialization}
              </span>
            </div>

            <div className="flex flex-col gap-0.5">
              <span className="font-label-code text-[11px] uppercase tracking-wider text-outline flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-cyan-400 shadow-[0_0_6px_rgba(34,211,238,0.8)]" />
                <span>Role</span>
              </span>
              <span className="font-body-md text-on-surface font-semibold text-base sm:text-lg tracking-tight">
                {about.role}
              </span>
            </div>

            <div className="flex flex-col gap-0.5">
              <span className="font-label-code text-[11px] uppercase tracking-wider text-outline flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-cyan-400 shadow-[0_0_6px_rgba(34,211,238,0.8)]" />
                <span>Primary Stack</span>
              </span>
              <span className="font-body-md text-on-surface font-semibold text-base sm:text-lg tracking-tight">
                <span className="text-primary font-medium">{about.primaryStack}</span>
              </span>
            </div>

            <div className="flex flex-col gap-0.5">
              <span className="font-label-code text-[11px] uppercase tracking-wider text-outline flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-cyan-400 shadow-[0_0_6px_rgba(34,211,238,0.8)]" />
                <span>Languages</span>
              </span>
              <span className="font-body-md text-on-surface font-semibold text-base sm:text-lg tracking-tight">
                {about.languages}
              </span>
            </div>

            {/* Availability row spans 2 cols */}
            <div className="flex flex-col gap-0.5 sm:col-span-2 pt-2 border-t border-outline-variant/20">
              <span className="font-label-code text-[11px] uppercase tracking-wider text-outline flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-cyan-400 shadow-[0_0_6px_rgba(34,211,238,0.8)]" />
                <span>Availability</span>
              </span>
              <div className="flex flex-wrap items-center justify-between gap-2 mt-0.5">
                <span className="font-body-md text-on-surface font-semibold text-base sm:text-lg flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                  </span>
                  {about.availability}
                </span>
                <span className="font-label-code text-xs text-primary-fixed-dim font-medium tracking-tight">
                  {about.location}
                </span>
              </div>
            </div>
          </div>

          {/* Key Focus Areas / Micro-Pillars */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-label-code text-[11px] text-outline uppercase tracking-wider mr-1">
              Core Pillars:
            </span>
            {about.corePillars.map((pillar) => (
              <div
                key={pillar.label}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-surface-container-high border border-outline-variant/30 text-on-surface-variant font-label-code text-xs hover:text-primary transition-colors"
              >
                <Icon name={pillar.icon} size={14} className="text-primary" />
                <span>{pillar.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
