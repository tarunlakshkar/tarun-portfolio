import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full mt-auto py-space-xl px-gutter bg-surface-container-lowest border-t border-outline-variant/20 relative z-10 flex flex-col gap-space-lg">
      <div className="max-w-6xl mx-auto w-full flex flex-col gap-space-lg">
        {/* Top Brand & Bio */}
        <div className="flex flex-col gap-space-xs">
          <span className="font-headline-sm text-headline-sm text-primary tracking-tight font-semibold">
            {portfolioData.name.toUpperCase()}
          </span>
          <p className="font-body-sm text-body-sm text-on-surface-variant max-w-md">
            Full-Stack Engineer crafting high-performance, minimalist digital systems and practical AI solutions.
          </p>
        </div>

        {/* Real Centralized Links */}
        <div className="flex flex-wrap items-center gap-space-md pt-space-xs">
          <a
            href={portfolioData.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="font-label-tag text-label-tag text-on-surface-variant hover:text-primary uppercase tracking-wider transition-colors"
          >
            GitHub
          </a>
          <a
            href={portfolioData.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="font-label-tag text-label-tag text-on-surface-variant hover:text-primary uppercase tracking-wider transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${portfolioData.contact.email}`}
            className="font-label-tag text-label-tag text-on-surface-variant hover:text-primary uppercase tracking-wider transition-colors"
          >
            Email
          </a>
          <a
            href={portfolioData.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="font-label-tag text-label-tag text-on-surface-variant hover:text-primary uppercase tracking-wider transition-colors"
          >
            Resume
          </a>
        </div>

        {/* Bottom Credits & Copyright */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pt-space-sm border-t border-outline-variant/10 text-on-surface-variant/70">
          <span className="font-label-tag text-label-tag">
            © {currentYear} {portfolioData.name}. All Rights Reserved.
          </span>
          <span className="font-label-tag text-label-tag">
            Engineered with Precision &amp; React
          </span>
        </div>
      </div>
    </footer>
  );
}
