import React from 'react';
import { portfolioData } from '../data/portfolioData';
import SectionTitle from '../components/SectionTitle';
import Icon from '../components/Icon';

export default function ResumeSection({ onOpenModal }) {
  const { resume, name } = portfolioData;

  return (
    <section id="resume" className="px-gutter py-space-xl relative z-10">
      <div className="max-w-3xl mx-auto flex flex-col gap-space-lg">
        {/* Section Header */}
        <SectionTitle
          title="MY RESUME"
          description="Academic highlights, verified competencies, and technical background."
        />

        {/* Resume Preview Card */}
        <div className="bg-surface-container rounded-xl p-space-lg shadow-md flex flex-col gap-space-md border border-outline-variant/30 text-left">
          {/* Card Top */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-space-xs border-b border-outline-variant/20 gap-2">
            <div>
              <span className="font-label-code text-label-code text-primary-fixed-dim">
                DOCUMENT PREVIEW
              </span>
              <h3 className="font-headline-sm text-headline-sm text-primary font-semibold mt-0.5">
                {name} — Curriculum Vitae
              </h3>
            </div>
            <span className="font-label-tag text-label-tag px-2.5 py-1 rounded bg-surface-container-high text-on-surface-variant uppercase self-start sm:self-auto">
              Updated 2026
            </span>
          </div>

          {/* Quick Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-space-sm text-body-sm">
            <div className="flex flex-col gap-1 p-space-sm rounded bg-surface-container-low border border-outline-variant/10">
              <span className="font-label-tag text-label-tag text-on-surface-variant uppercase">
                Core Discipline
              </span>
              <span className="text-primary font-medium">Computer Science (AI/DS)</span>
            </div>
            <div className="flex flex-col gap-1 p-space-sm rounded bg-surface-container-low border border-outline-variant/10">
              <span className="font-label-tag text-label-tag text-on-surface-variant uppercase">
                Specialization
              </span>
              <span className="text-primary font-medium">MERN &amp; Applied AI</span>
            </div>
            <div className="flex flex-col gap-1 p-space-sm rounded bg-surface-container-low border border-outline-variant/10">
              <span className="font-label-tag text-label-tag text-on-surface-variant uppercase">
                Status
              </span>
              <span className="text-emerald-400 font-medium flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                Ready for Hire
              </span>
            </div>
          </div>

          {/* Description */}
          <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
            The complete CV contains in-depth coursework breakdown, hackathon achievements, full-stack project architecture details, and academic accomplishments.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-space-sm pt-space-xs">
            <button
              type="button"
              onClick={onOpenModal}
              className="w-full sm:w-auto px-space-lg py-2.5 rounded bg-primary-container text-on-primary font-medium text-body-sm flex items-center justify-center gap-2 hover:bg-primary transition-colors cursor-pointer shadow-sm"
            >
              <Icon name="visibility" size={18} />
              <span>View Resume Summary</span>
            </button>

            <a
              href={resume}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-space-lg py-2.5 rounded bg-surface-container-high text-primary font-medium text-body-sm flex items-center justify-center gap-2 hover:bg-surface-bright transition-colors cursor-pointer border border-outline-variant/20"
            >
              <Icon name="open_in_new" size={18} />
              <span>Open PDF in Tab</span>
            </a>

            <a
              href={resume}
              download="Tk-Lakshkar-resume.pdf"
              className="w-full sm:w-auto px-space-lg py-2.5 rounded bg-surface-container-high text-primary font-medium text-body-sm flex items-center justify-center gap-2 hover:bg-surface-bright transition-colors cursor-pointer border border-outline-variant/20"
            >
              <Icon name="download" size={18} />
              <span>Download PDF</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
