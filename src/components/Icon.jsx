import React from 'react';

/**
 * Reusable wrapper for Google Material Symbols Outlined
 */
export default function Icon({ name, className = '', size = 20 }) {
  return (
    <span
      className={`material-symbols-outlined select-none inline-flex items-center justify-center leading-none ${className}`}
      style={{ fontSize: typeof size === 'number' ? `${size}px` : size }}
      aria-hidden="true"
    >
      {name}
    </span>
  );
}
