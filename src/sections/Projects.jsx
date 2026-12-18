import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import SectionTitle from '../components/SectionTitle';
import Icon from '../components/Icon';

export default function Projects() {
  const [showArchived, setShowArchived] = useState(false);

  return (
    <section id="projects" className="px-gutter py-space-xl bg-surface-container-lowest/60 relative z-10 border-y border-outline-variant/10">
      <div className="max-w-3xl mx-auto flex flex-col gap-space-lg">
        {/* Section Header */}
        <SectionTitle
          title="FEATURED PROJECTS"
          description="Production web platforms, full-stack systems, and applied AI experiments."
        />

        {/* Project Cards List */}
        <div className="flex flex-col gap-space-lg">
          {portfolioData.projects.map((project) => (
            <article
              key={project.id}
              className="bg-surface-container rounded-xl overflow-hidden shadow-md flex flex-col border border-outline-variant/20 group hover:border-outline-variant/50 transition-all duration-300"
            >
              {/* Image Preview Container */}
              {project.image && (
                <div className="relative w-full aspect-[16/9] overflow-hidden bg-surface-container-low">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 bg-surface-container-lowest/80 backdrop-blur-md px-2.5 py-1 rounded border border-outline-variant/30">
                    <span className="font-label-tag text-label-tag text-primary uppercase">
                      {project.category}
                    </span>
                  </div>
                </div>
              )}

              {/* Card Body */}
              <div className="p-space-lg flex flex-col gap-space-sm">
                <div className="flex items-center justify-between">
                  <h3 className="font-headline-sm text-headline-sm text-primary font-semibold">
                    {project.title}
                  </h3>
                </div>

                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Badges */}
                <div className="flex flex-wrap gap-1.5 pt-space-xs">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-label-tag text-label-tag px-2 py-0.5 rounded bg-surface-container-low text-on-surface-variant border border-outline-variant/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center gap-space-sm pt-space-sm">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-space-md py-2 rounded bg-primary-container text-on-primary font-medium font-body-sm flex items-center gap-1.5 hover:bg-primary transition-colors cursor-pointer"
                    >
                      <span>Live Demo</span>
                      <Icon name="open_in_new" size={16} />
                    </a>
                  ) : (
                    <button
                      type="button"
                      disabled
                      title="Deployment / Demo in active showcase preparation"
                      className="px-space-md py-2 rounded bg-surface-container-high/60 text-on-surface-variant/70 font-medium font-body-sm flex items-center gap-1.5 cursor-not-allowed border border-outline-variant/20"
                    >
                      <Icon name="terminal" size={16} />
                      <span>Production Project</span>
                    </button>
                  )}

                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-space-md py-2 rounded bg-surface-container-high text-primary font-body-sm flex items-center gap-1.5 hover:bg-surface-bright transition-colors cursor-pointer"
                    >
                      <Icon name="code" size={16} />
                      <span>GitHub</span>
                    </a>
                  ) : (
                    <a
                      href={portfolioData.contact.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-space-md py-2 rounded bg-surface-container-high text-primary font-body-sm flex items-center gap-1.5 hover:bg-surface-bright transition-colors"
                      title="View Tarun's GitHub Profile"
                    >
                      <Icon name="code" size={16} />
                      <span>GitHub Profile</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Expandable Archive Module */}
        <div className="pt-space-xs text-center">
          <button
            type="button"
            onClick={() => setShowArchived((prev) => !prev)}
            className="px-space-lg py-3 rounded-lg bg-surface-container text-primary font-medium text-body-sm hover:bg-surface-container-high transition-colors inline-flex items-center gap-2 cursor-pointer border border-outline-variant/30"
          >
            <Icon name={showArchived ? 'folder' : 'folder_open'} size={18} />
            <span>
              {showArchived
                ? 'Hide Mini Experiments'
                : `Explore More Mini Experiments (${portfolioData.archivedExperiments.length})`}
            </span>
          </button>

          {/* Archived Experiments Container */}
          {showArchived && (
            <div className="flex flex-col gap-space-sm mt-space-md text-left transition-all duration-300">
              {portfolioData.archivedExperiments.map((exp) => (
                <div
                  key={exp.title}
                  className="p-space-md rounded-lg bg-surface-container-low border border-outline-variant/20 flex items-center justify-between gap-space-md"
                >
                  <div className="flex flex-col">
                    <span className="font-body-md text-body-md text-primary font-medium">
                      {exp.title}
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      {exp.description}
                    </span>
                  </div>
                  <Icon name={exp.icon} size={20} className="text-on-surface-variant shrink-0" />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
