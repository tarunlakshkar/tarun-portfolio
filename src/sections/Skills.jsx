import React, { useEffect, useRef, useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import SectionTitle from '../components/SectionTitle';
import Icon from '../components/Icon';

export default function Skills() {
  const [inView, setInView] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    // Check reduced motion preference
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
      { threshold: 0.12 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="skills" className="px-gutter py-space-xl relative z-10">
      <div className="max-w-5xl mx-auto flex flex-col gap-space-lg">
        {/* Section Header */}
        <SectionTitle
          title="MY SKILLS"
          description="Technologies and tools I use to build robust, scalable digital experiences."
        />

        {/* Category Cards Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
          {portfolioData.skillCategories.map((category, catIndex) => {
            const isFull = category.isFullWidth;
            return (
              <div
                key={category.id}
                className={`skill-card bg-surface-container rounded-xl p-space-lg border border-outline-variant/30 flex flex-col gap-space-md shadow-sm ${
                  isFull ? 'md:col-span-2' : ''
                } ${inView ? 'is-visible' : ''}`}
                style={{
                  transitionDelay: inView ? `${catIndex * 90}ms` : '0ms',
                }}
              >
                {/* Card Header */}
                <div className="flex items-start gap-3 skill-header-anim">
                  <div className="w-10 h-10 rounded-lg bg-surface-container-low border border-outline-variant/20 flex items-center justify-center text-primary-fixed-dim shrink-0">
                    <Icon name={category.icon} size={22} className="tech-icon-interactive cursor-pointer" />
                  </div>
                  <div className="flex flex-col">
                    <h3 className="font-headline-sm text-headline-sm text-primary font-semibold">
                      {category.title}
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5 leading-snug">
                      {category.description}
                    </p>
                  </div>
                </div>

                {/* Skills List / Rows */}
                <div
                  className={`pt-1 ${
                    isFull
                      ? 'grid grid-cols-1 md:grid-cols-3 gap-space-md'
                      : 'flex flex-col gap-3'
                  }`}
                >
                  {category.skills.map((skill, skillIndex) => {
                    const widthVal = inView ? `${skill.percentage}%` : '0%';
                    const barDelay = inView ? `${180 + skillIndex * 80}ms` : '0ms';

                    return (
                      <div key={skill.name} className="flex flex-col tech-row-hover">
                        <div className="flex items-center justify-between text-body-sm mb-1.5">
                          <span className="flex items-center gap-2 text-primary font-medium">
                            <Icon
                              name={skill.icon}
                              size={16}
                              className="text-primary-fixed-dim tech-icon-interactive"
                            />
                            <span>{skill.name}</span>
                          </span>
                          <span className="font-label-code text-label-code text-on-surface-variant font-medium">
                            {skill.percentage}%
                          </span>
                        </div>
                        <div className="h-1.5 rounded-full bg-surface-container-high overflow-hidden">
                          <div
                            className="h-full rounded-full skill-bar-inner"
                            style={{
                              width: widthVal,
                              transitionDelay: barDelay,
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
