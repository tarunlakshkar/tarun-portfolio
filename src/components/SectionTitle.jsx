import React from 'react';

/**
 * Reusable Section Title with Metallic Shimmer or Clean Grotesk Typography
 */
export default function SectionTitle({
  tag,
  title,
  description,
  center = false,
  shimmer = false,
  className = ''
}) {
  return (
    <div className={`flex flex-col gap-1 ${center ? 'items-center text-center' : 'items-start text-left'} ${className}`}>
      {tag && (
        <div className="font-label-code text-primary-fixed-dim text-xs uppercase tracking-widest flex items-center gap-2 mb-1">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]"></span>
          <span>{tag}</span>
        </div>
      )}
      <h2
        className={`font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary font-semibold tracking-tight uppercase ${
          shimmer ? 'metallic-shimmer-title' : ''
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className="font-body-sm text-body-sm text-on-surface-variant max-w-2xl leading-relaxed mt-0.5">
          {description}
        </p>
      )}
    </div>
  );
}
