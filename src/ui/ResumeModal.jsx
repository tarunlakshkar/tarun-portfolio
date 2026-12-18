import React, { useEffect } from 'react';
import { portfolioData } from '../data/portfolioData';
import Icon from '../components/Icon';

export default function ResumeModal({ isOpen, onClose }) {
  const { resumeSummary, resume, name } = portfolioData;

  // Escape key listener to close modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 bg-surface-container-lowest/90 backdrop-blur-md flex items-center justify-center p-gutter animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-surface-container w-full max-w-lg rounded-xl overflow-hidden shadow-2xl flex flex-col max-h-[85vh] border border-outline-variant/30 animate-in zoom-in-95 duration-200">
        {/* Modal Header */}
        <div className="p-space-md bg-surface-container-low flex items-center justify-between border-b border-outline-variant/20">
          <div className="flex items-center gap-2">
            <Icon name="description" size={20} className="text-primary" />
            <span
              id="resume-modal-title"
              className="font-headline-sm text-body-md text-primary font-semibold"
            >
              {name} — Resume Summary
            </span>
          </div>
          <button
            type="button"
            aria-label="Close Resume Modal"
            onClick={onClose}
            className="w-8 h-8 rounded flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-surface-container transition-colors cursor-pointer"
          >
            <Icon name="close" size={20} />
          </button>
        </div>

        {/* Modal Body Content */}
        <div className="p-space-lg overflow-y-auto flex flex-col gap-space-md font-body-sm text-body-sm text-left">
          {/* Summary */}
          <div className="flex flex-col">
            <span className="font-label-tag text-label-tag text-on-surface-variant uppercase tracking-wider">
              Summary
            </span>
            <p className="text-on-surface mt-1 leading-relaxed">
              {resumeSummary.summaryText}
            </p>
          </div>

          {/* Education */}
          <div className="flex flex-col">
            <span className="font-label-tag text-label-tag text-on-surface-variant uppercase tracking-wider">
              Education
            </span>
            <div className="mt-1 flex flex-col">
              <span className="text-primary font-medium">
                {resumeSummary.education.degree}
              </span>
              <span className="text-on-surface-variant text-label-code text-xs">
                {resumeSummary.education.period} | {resumeSummary.education.metric}
              </span>
            </div>
          </div>

          {/* Key Projects */}
          <div className="flex flex-col">
            <span className="font-label-tag text-label-tag text-on-surface-variant uppercase tracking-wider">
              Key Projects
            </span>
            <ul className="list-disc pl-4 text-on-surface-variant space-y-1 mt-1 leading-relaxed">
              {resumeSummary.keyProjects.map((proj) => (
                <li key={proj.name}>
                  <strong className="text-on-surface">{proj.name}:</strong> {proj.desc}
                </li>
              ))}
            </ul>
          </div>

          {/* Key Strengths */}
          <div className="flex flex-col">
            <span className="font-label-tag text-label-tag text-on-surface-variant uppercase tracking-wider">
              Key Strengths
            </span>
            <p className="text-on-surface-variant mt-1 leading-relaxed">
              {resumeSummary.strengths}
            </p>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-space-md bg-surface-container-low flex flex-wrap items-center justify-end gap-space-sm border-t border-outline-variant/20">
          <button
            type="button"
            onClick={onClose}
            className="px-space-md py-2 rounded bg-surface-container-high text-on-surface hover:text-primary text-body-sm cursor-pointer transition-colors"
          >
            Close Preview
          </button>
          <a
            href={resume}
            target="_blank"
            rel="noopener noreferrer"
            className="px-space-md py-2 rounded bg-surface-container-high text-primary hover:bg-surface-bright text-body-sm font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Icon name="open_in_new" size={16} />
            <span>Open in Tab</span>
          </a>
          <a
            href={resume}
            download="Tk-Lakshkar-resume.pdf"
            className="px-space-md py-2 rounded bg-primary-container text-on-primary text-body-sm font-medium hover:bg-primary flex items-center gap-1.5 transition-colors cursor-pointer shadow-sm"
          >
            <Icon name="download" size={16} />
            <span>Download PDF</span>
          </a>
        </div>
      </div>
    </div>
  );
}
