import React from 'react';
import { portfolioData } from '../data/portfolioData';
import SectionTitle from '../components/SectionTitle';
import Icon from '../components/Icon';

export default function Services() {
  return (
    <section id="services" className="px-gutter py-space-xl relative z-10">
      <div className="max-w-4xl mx-auto flex flex-col gap-space-lg">
        {/* Section Header */}
        <SectionTitle
          title="WHAT I CAN DO"
          description="High-impact engineering services tailored for collaborative teams, startups, and clients."
        />

        {/* Services Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-space-md">
          {portfolioData.services.map((service) => (
            <div
              key={service.title}
              className="bg-surface-container p-space-lg rounded-xl flex flex-col justify-between shadow-sm border border-outline-variant/30 hover:border-outline-variant/60 hover:bg-surface-container-high transition-all duration-300 group"
            >
              <div className="flex flex-col gap-space-sm">
                <div className="w-10 h-10 rounded-lg bg-surface-container-low border border-outline-variant/20 flex items-center justify-center text-primary group-hover:scale-105 transition-transform">
                  <Icon name={service.icon} size={22} />
                </div>
                <h3 className="font-headline-sm text-headline-sm text-primary font-semibold">
                  {service.title}
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                  {service.description}
                </p>
              </div>

              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 text-primary text-body-sm font-medium pt-space-md hover:text-primary-fixed transition-colors"
              >
                <span>Discuss Scope</span>
                <Icon name="arrow_forward" size={16} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
