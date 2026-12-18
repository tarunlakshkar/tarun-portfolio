import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { useTypewriter } from '../hooks/useTypewriter';
import Icon from '../components/Icon';

export default function Hero() {
  const typedText = useTypewriter(portfolioData.hero.typewriterPhrases);

  return (
    <section
      id="home"
      className="flex flex-col items-center justify-center px-gutter pt-space-md pb-space-2xl text-center relative overflow-hidden"
    >
      {/* Subtle Ambient Radial Glow */}
      <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full bg-primary/5 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full px-gutter flex flex-col-reverse lg:flex-row items-center justify-between gap-space-xl min-h-[calc(100vh-5rem)] py-space-xl relative z-10">
        {/* LEFT COLUMN: Headline, Details, CTAs, Social Proof */}
        <div className="w-full lg:w-[58%] flex flex-col items-start text-left">
          {/* Availability Indicator Pill */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-low mb-space-md border border-outline-variant/30 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="font-label-code text-xs text-on-surface-variant font-medium">
              Available for Opportunities
            </span>
          </div>

          {/* Intro Label */}
          <div className="font-label-code text-primary-fixed-dim text-xs sm:text-sm font-medium mb-1 tracking-widest uppercase flex items-center gap-2">
            <span>{portfolioData.hero.greeting}</span>
            <span className="text-outline-variant/60">•</span>
          </div>

          {/* Primary Display Heading */}
          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-3 metallic-shimmer-title">
            {portfolioData.hero.name}
          </h1>

          {/* Dynamic Typewriter Professional Title */}
          <div className="mb-3">
            <h2
              className="text-2xl sm:text-3xl md:text-4xl uppercase tracking-[0.14em] font-semibold leading-tight flex items-center flex-wrap"
              style={{ fontFamily: '"Playfair Display", "Cormorant Garamond", Georgia, serif' }}
            >
              <span className="metallic-shimmer-subtitle min-h-[1.2em] inline-block">
                {typedText}
              </span>
              <span className="typewriter-cursor inline-block text-primary ml-1 font-normal select-none pointer-events-none">
                |
              </span>
            </h2>
          </div>

          {/* Subtitle / Specialization */}
          <div className="font-label-code text-outline text-xs sm:text-sm font-medium mb-space-md flex items-center gap-2 tracking-wide">
            <span>{portfolioData.hero.specialization}</span>
            <span className="text-outline-variant/60">•</span>
          </div>

          {/* Bio Paragraph */}
          <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed max-w-xl mb-space-lg">
            {portfolioData.hero.bio}
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-space-sm mb-space-lg w-full">
            <a
              href="#projects"
              className="px-6 py-3 rounded-lg bg-primary-container text-on-primary font-medium text-body-sm shadow-md hover:bg-primary transition-all duration-200 inline-flex items-center gap-2 cursor-pointer"
            >
              <Icon name="terminal" size={18} />
              <span>View My Projects</span>
            </a>
            <a
              href="#contact"
              className="px-6 py-3 rounded-lg bg-surface-container text-primary font-medium text-body-sm hover:bg-surface-container-high border border-outline-variant/30 transition-all duration-200 inline-flex items-center gap-2 cursor-pointer"
            >
              <Icon name="mail" size={18} />
              <span>Hire Me</span>
            </a>
          </div>

          {/* Real Social Links */}
          <div className="flex items-center gap-space-sm pt-space-xs border-t border-outline-variant/20 w-full">
            <span className="font-label-code text-xs text-outline uppercase tracking-wider mr-2">
              Connect:
            </span>
            <a
              href={portfolioData.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="w-9 h-9 rounded-lg bg-surface-container border border-outline-variant/30 flex items-center justify-center text-on-surface hover:text-primary hover:border-primary/50 transition-colors"
            >
              <Icon name="code" size={18} />
            </a>
            <a
              href={portfolioData.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="w-9 h-9 rounded-lg bg-surface-container border border-outline-variant/30 flex items-center justify-center text-on-surface hover:text-primary hover:border-primary/50 transition-colors"
            >
              <Icon name="badge" size={18} />
            </a>
            <a
              href={`mailto:${portfolioData.contact.email}`}
              aria-label="Send Email"
              className="w-9 h-9 rounded-lg bg-surface-container border border-outline-variant/30 flex items-center justify-center text-on-surface hover:text-primary hover:border-primary/50 transition-colors"
            >
              <Icon name="mail" size={18} />
            </a>
          </div>
        </div>

        {/* RIGHT COLUMN: Premium Portrait */}
        <div className="w-full lg:w-[42%] flex items-center justify-center relative">
          <div className="relative flex flex-col items-center">
            {/* Portrait Container Card */}
            <div className="relative rounded-2xl border border-outline-variant/40 bg-surface-container shadow-2xl overflow-hidden w-full max-w-[340px] sm:max-w-[380px] aspect-[3/4] group transition-transform duration-500 hover:scale-[1.02]">
              <img
                src={portfolioData.hero.portrait}
                alt={`${portfolioData.name} - Full Stack Developer and AI/ML Specialist`}
                className="w-full h-full object-cover object-top filter grayscale contrast-110 hover:grayscale-0 transition-all duration-700"
              />
              {/* Subtle gradient overlay at bottom */}
              <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest/80 via-transparent to-transparent pointer-events-none" />
              
              {/* Subtle overlay badge */}
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-on-surface z-10 px-2 py-1 rounded bg-surface-container-lowest/60 backdrop-blur-sm border border-outline-variant/20">
                <span className="font-label-code text-[11px] text-primary">
                  {/* {portfolioData.name} */}
                </span>
                <span className="font-label-tag text-[10px] text-on-surface-variant uppercase">
                  {/* AI &amp; DS Specialist */}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
