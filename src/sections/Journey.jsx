import React, { useEffect, useRef, useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import SectionTitle from '../components/SectionTitle';
import Icon from '../components/Icon';

export default function Journey() {
  const [inView, setInView] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="journey"
      className="px-gutter py-space-xl bg-surface-container-lowest/60 relative z-10 border-t border-outline-variant/10"
    >
      <div className="max-w-4xl mx-auto flex flex-col gap-space-xl relative z-10">
        {/* Section Header */}
        <SectionTitle
          tag="Chronology & Evolution"
          title="MY JOURNEY"
          shimmer
          description="A chronological walkthrough from foundational academic discovery to competitive hackathons, full-stack systems engineering, and independent creation."
        />

        {/* Vertical Storytelling Timeline */}
        <div className="relative pl-8 sm:pl-12 flex flex-col gap-space-lg">
          {/* Vertical Glowing Spine */}
          <div className="absolute left-3.5 sm:left-5 top-3 bottom-6 w-1 rounded-full journey-timeline-spine" />

          {portfolioData.journey.map((milestone, idx) => {
            const isCurrent = milestone.isCurrent;

            return (
              <div key={milestone.title + milestone.year} className="relative flex flex-col gap-2 group">
                {/* Milestone Node */}
                {isCurrent ? (
                  <div className="absolute -left-[32px] sm:-left-[44px] top-1.5 w-6 h-6 rounded-full bg-surface-container-lowest border-2 border-emerald-400 flex items-center justify-center shadow-[0_0_16px_rgba(52,211,153,0.9)] z-20">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
                    </span>
                  </div>
                ) : (
                  <div className="absolute -left-[32px] sm:-left-[44px] top-1.5 w-6 h-6 rounded-full bg-surface-container-lowest border-2 border-cyan-400 flex items-center justify-center shadow-[0_0_12px_rgba(34,211,238,0.8)] z-20">
                    <span className="w-2 h-2 rounded-full bg-cyan-300" />
                  </div>
                )}

                {/* Milestone Card */}
                <div
                  className={`journey-card bg-surface-container rounded-xl p-space-md sm:p-space-lg border ${
                    isCurrent ? 'border-emerald-400/40 shadow-lg' : 'border-outline-variant/30 shadow-md'
                  } flex flex-col gap-3 ${inView ? 'is-visible' : ''}`}
                  style={{
                    transitionDelay: inView ? `${idx * 110}ms` : '0ms',
                  }}
                >
                  {/* Card Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    {isCurrent ? (
                      <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-emerald-400/10 border border-emerald-400/30 text-emerald-400 font-label-code text-xs font-semibold tracking-wider uppercase">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                        <span>{milestone.year} • NOW</span>
                      </div>
                    ) : (
                      <span className="font-label-code text-xs px-2.5 py-0.5 rounded-full bg-surface-container-low text-cyan-300 border border-cyan-400/30 font-medium tracking-wide">
                        {milestone.year}
                      </span>
                    )}
                    <span
                      className={`font-label-tag text-label-tag uppercase tracking-wider ${
                        isCurrent ? 'text-emerald-400' : 'text-on-surface-variant'
                      }`}
                    >
                      {milestone.tag}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div className="flex flex-col gap-1">
                    <h3 className="font-headline-sm text-headline-sm text-primary font-semibold">
                      {milestone.title}
                    </h3>
                    <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      {milestone.description}
                    </p>
                  </div>

                  {/* Badges */}
                  <div className="flex flex-wrap gap-1.5 pt-1 border-t border-outline-variant/20">
                    {milestone.badges.map((badge) => (
                      <span
                        key={badge}
                        className="font-label-tag text-[11px] px-2.5 py-0.5 rounded bg-surface-container-low text-primary-fixed-dim border border-outline-variant/20"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Closing Tagline Banner */}
        <div className="mt-space-md p-space-lg rounded-2xl bg-surface-container-high border border-outline-variant/40 flex flex-col sm:flex-row items-center justify-between gap-space-md text-center sm:text-left shadow-xl relative overflow-hidden">
          <div className="absolute -right-10 -bottom-10 w-48 h-48 rounded-full bg-cyan-400/[0.05] blur-2xl pointer-events-none" />
          <div className="flex items-center gap-space-md">
            <div className="w-11 h-11 rounded-xl bg-surface-container flex items-center justify-center text-cyan-300 shadow-sm shrink-0">
              <Icon name="route" size={24} />
            </div>
            <div className="flex flex-col">
              <p className="font-headline-sm text-body-md sm:text-headline-sm text-primary font-medium tracking-tight mt-0.5">
                From Learning → Building → Working → Creating. The Journey Continues.
              </p>
            </div>
          </div>
          <a
            href="#contact"
            className="shrink-0 px-space-lg py-2.5 rounded-lg bg-primary-container text-on-primary font-medium text-body-sm hover:bg-primary transition-all shadow-md inline-flex items-center gap-2 cursor-pointer"
          >
            <span>Connect With Me</span>
            <Icon name="arrow_forward" size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
