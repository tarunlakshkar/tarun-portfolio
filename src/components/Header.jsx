import React, { useState, useEffect } from 'react';
import { portfolioData } from '../data/portfolioData';
import Icon from './Icon';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = [
    { label: 'Home', href: '#home', id: 'home' },
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Projects', href: '#projects', id: 'projects' },
    { label: 'Experience', href: '#journey', id: 'journey' },
    { label: 'Skills', href: '#skills', id: 'skills' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ];

  // Close mobile drawer on ESC key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Update active section on scroll
  useEffect(() => {
    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -70% 0px',
      threshold: 0,
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    const sections = document.querySelectorAll('section[id]');
    sections.forEach((sec) => observer.observe(sec));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header className="fixed top-0 w-full z-40 pt-safe bg-surface/85 backdrop-blur-xl border-b border-outline-variant/20 shadow-[0_1px_8px_rgba(0,0,0,0.3)]">
        <div className="max-w-6xl mx-auto h-16 px-gutter flex items-center justify-between gap-space-sm">
          {/* Brand Logo & Name */}
          <div className="flex items-center gap-space-sm">
            <a className="flex items-center gap-space-sm group" href="#home">
              <div className="w-8 h-8 rounded-lg bg-surface-container-high border border-outline-variant/30 flex items-center justify-center text-primary group-hover:border-primary/50 transition-colors">
                <span className="font-label-code text-xs font-bold tracking-tighter">TL</span>
              </div>
              <div className="flex flex-col">
                <span className="font-label-code text-xs font-semibold text-primary tracking-wider uppercase">
                  {portfolioData.name}
                </span>
                <span className="font-label-tag text-[10px] text-on-surface-variant uppercase tracking-wider">
                  Portfolio
                </span>
              </div>
            </a>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden sm:flex items-center gap-space-md" aria-label="Main Navigation">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`font-body-sm text-body-sm transition-colors font-medium py-1 px-1.5 ${
                    isActive
                      ? 'text-primary border-b border-primary/70'
                      : 'text-on-surface-variant hover:text-primary'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Action CTAs & Mobile Hamburger */}
          <div className="flex items-center gap-space-xs">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-1.5 px-space-md py-1.5 rounded-lg bg-primary-container text-on-primary font-medium text-body-sm shadow-sm hover:bg-primary transition-all duration-200"
            >
              <Icon name="mail" size={16} />
              <span>Hire Me</span>
            </a>

            {/* Mobile Menu Button */}
            <button
              type="button"
              aria-label="Open Navigation Menu"
              aria-expanded={mobileMenuOpen}
              className="sm:hidden w-10 h-10 flex items-center justify-center rounded-lg border border-outline-variant/30 text-on-surface hover:text-primary hover:bg-surface-container transition-colors"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Icon name="menu" size={24} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer Overlay */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-surface-container-lowest/95 backdrop-blur-2xl flex flex-col p-gutter sm:hidden animate-in fade-in duration-200"
        >
          {/* Drawer Header */}
          <div className="flex items-center justify-between h-16 border-b border-outline-variant/20">
            <div className="flex items-center gap-space-sm">
              <div className="w-8 h-8 rounded-lg bg-surface-container-high border border-outline-variant/30 flex items-center justify-center text-primary">
                <span className="font-label-code text-xs font-bold">TL</span>
              </div>
              <span className="font-label-code text-label-code text-primary font-medium">
                {portfolioData.name.toUpperCase()}
              </span>
            </div>
            <button
              type="button"
              aria-label="Close Menu"
              className="w-10 h-10 flex items-center justify-center rounded-lg text-on-surface hover:text-primary hover:bg-surface-container transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              <Icon name="close" size={24} />
            </button>
          </div>

          {/* Drawer Links */}
          <div className="my-auto flex flex-col gap-space-md py-space-lg">
            {navLinks.map((link, idx) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-headline-sm text-headline-sm text-on-surface hover:text-primary transition-colors flex items-center justify-between py-2 border-b border-outline-variant/10"
              >
                <span>{`0${idx + 1}. ${link.label}`}</span>
                <Icon name="north_east" size={18} className="text-on-surface-variant" />
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 w-full py-3 rounded-lg bg-primary-container text-on-primary font-medium text-body-sm flex items-center justify-center gap-2 hover:bg-primary transition-colors shadow-md"
            >
              <Icon name="mail" size={18} />
              <span>Hire Me</span>
            </a>
          </div>

          {/* Drawer Footer Status */}
          <div className="pb-safe flex items-center justify-between pt-space-md border-t border-outline-variant/20">
            <span className="font-label-tag text-label-tag text-emerald-400 flex items-center gap-1.5 uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              Status: Active
            </span>
            <span className="font-label-code text-label-code text-primary">
              © {new Date().getFullYear()} {portfolioData.name}
            </span>
          </div>
        </div>
      )}
    </>
  );
}
