import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import SectionTitle from '../components/SectionTitle';
import Icon from '../components/Icon';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ type: null, message: '' });

  // Configurable API URL through Vite environment variable
  const API_BASE_URL = import.meta.env.VITE_API_URL || '';
  const contactEndpoint = `${API_BASE_URL}/api/contact`;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Prevent duplicate submissions
    if (isSubmitting) return;

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setFeedback({
        type: 'error',
        message: 'Please complete all required fields.',
      });
      return;
    }

    setIsSubmitting(true);
    setFeedback({ type: null, message: '' });

    try {
      const response = await fetch(contactEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json().catch(() => null);

      if (response.ok && data?.success) {
        // Backend successfully saved the document
        setFeedback({
          type: 'success',
          message: data.message || 'Thank you! Your message has been received and saved.',
        });

        // Reset form only on confirmed success
        setFormData({ name: '', email: '', subject: '', message: '' });

        // Auto-dismiss success message after 8 seconds
        setTimeout(() => {
          setFeedback((prev) => (prev.type === 'success' ? { type: null, message: '' } : prev));
        }, 8000);
      } else {
        // Handled backend error (validation or service error)
        setFeedback({
          type: 'error',
          message:
            data?.message ||
            'Failed to save message. Please verify your information or email directly.',
        });
      }
    } catch (err) {
      // Network or connectivity error
      console.error('Contact submission error:', err);
      setFeedback({
        type: 'error',
        message:
          'Unable to reach the backend service. You can write directly to tklakshkar@gmail.com.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="px-gutter py-space-xl bg-surface-container-lowest/60 relative z-10 border-t border-outline-variant/10">
      <div className="max-w-2xl mx-auto flex flex-col gap-space-xl">
        {/* Section Header */}
        <SectionTitle
          title="LET'S CONNECT"
          description="Have an engineering project in mind, an internship opportunity, or wish to explore a collaboration? Reach out below."
        />

        {/* Contact Form Container */}
        <div className="bg-surface-container p-space-lg rounded-xl shadow-lg flex flex-col gap-space-md border border-outline-variant/30 text-left">
          <form onSubmit={handleSubmit} className="flex flex-col gap-space-md">
            {/* Full Name */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-name"
                className="font-label-tag text-label-tag text-on-surface-variant uppercase tracking-wider"
              >
                Full Name *
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                disabled={isSubmitting}
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Alex Morgan"
                className="w-full px-space-md py-3 rounded bg-surface-container-low text-primary placeholder-on-surface-variant/50 font-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container border border-outline-variant/20 disabled:opacity-60"
              />
            </div>

            {/* Email Address */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-email"
                className="font-label-tag text-label-tag text-on-surface-variant uppercase tracking-wider"
              >
                Email Address *
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                disabled={isSubmitting}
                value={formData.email}
                onChange={handleChange}
                placeholder="e.g. alex@company.com"
                className="w-full px-space-md py-3 rounded bg-surface-container-low text-primary placeholder-on-surface-variant/50 font-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container border border-outline-variant/20 disabled:opacity-60"
              />
            </div>

            {/* Subject */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-subject"
                className="font-label-tag text-label-tag text-on-surface-variant uppercase tracking-wider"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                disabled={isSubmitting}
                value={formData.subject}
                onChange={handleChange}
                placeholder="e.g. Full-Stack Web Project / Internship Inquiry"
                className="w-full px-space-md py-3 rounded bg-surface-container-low text-primary placeholder-on-surface-variant/50 font-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container border border-outline-variant/20 disabled:opacity-60"
              />
            </div>

            {/* Message */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-message"
                className="font-label-tag text-label-tag text-on-surface-variant uppercase tracking-wider"
              >
                Message *
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                disabled={isSubmitting}
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your product, project scope, timeline, or engineering role..."
                className="w-full px-space-md py-3 rounded bg-surface-container-low text-primary placeholder-on-surface-variant/50 font-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container resize-none border border-outline-variant/20 disabled:opacity-60"
              />
            </div>

            {/* Submit Button */}
            <button
              id="btn-send-message"
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 px-space-lg rounded-lg bg-primary-container text-on-primary font-medium text-body-sm flex items-center justify-center gap-2 hover:bg-primary transition-all duration-200 cursor-pointer shadow-md mt-space-xs disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <Icon name="sync" size={18} className="animate-spin" />
                  <span>Saving Message...</span>
                </>
              ) : (
                <>
                  <Icon name="send" size={18} />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </form>

          {/* Dynamic Feedback Toast */}
          {feedback.type === 'success' && (
            <div className="p-space-md rounded-lg bg-surface-container-lowest text-emerald-400 font-label-code text-label-code flex items-start gap-2.5 border border-emerald-400/30 animate-in fade-in duration-200">
              <Icon name="check_circle" size={20} className="shrink-0 text-emerald-400 mt-0.5" />
              <span>{feedback.message}</span>
            </div>
          )}

          {feedback.type === 'error' && (
            <div className="p-space-md rounded-lg bg-surface-container-lowest text-rose-400 font-label-code text-label-code flex items-start gap-2.5 border border-rose-500/30 animate-in fade-in duration-200">
              <Icon name="error" size={20} className="shrink-0 text-rose-400 mt-0.5" />
              <span>{feedback.message}</span>
            </div>
          )}
        </div>

        {/* Direct Contact Channels */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-space-sm text-left">
          {/* Email */}
          <a
            href={`mailto:${portfolioData.contact.email}`}
            className="p-space-md rounded-lg bg-surface-container border border-outline-variant/20 flex items-center gap-3 hover:bg-surface-container-high hover:border-outline-variant/40 transition-colors"
          >
            <div className="w-10 h-10 rounded-lg bg-surface-container-low flex items-center justify-center text-primary shrink-0">
              <Icon name="mail" size={20} />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-label-tag text-label-tag text-on-surface-variant uppercase">
                Email
              </span>
              <span className="font-body-sm text-body-sm text-primary font-medium truncate">
                {portfolioData.contact.email}
              </span>
            </div>
          </a>

          {/* LinkedIn */}
          <a
            href={portfolioData.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-space-md rounded-lg bg-surface-container border border-outline-variant/20 flex items-center gap-3 hover:bg-surface-container-high hover:border-outline-variant/40 transition-colors"
          >
            <div className="w-10 h-10 rounded-lg bg-surface-container-low flex items-center justify-center text-primary shrink-0">
              <Icon name="badge" size={20} />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-label-tag text-label-tag text-on-surface-variant uppercase">
                Network
              </span>
              <span className="font-body-sm text-body-sm text-primary font-medium truncate">
                LinkedIn Profile
              </span>
            </div>
          </a>

          {/* GitHub */}
          <a
            href={portfolioData.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-space-md rounded-lg bg-surface-container border border-outline-variant/20 flex items-center gap-3 hover:bg-surface-container-high hover:border-outline-variant/40 transition-colors"
          >
            <div className="w-10 h-10 rounded-lg bg-surface-container-low flex items-center justify-center text-primary shrink-0">
              <Icon name="code" size={20} />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-label-tag text-label-tag text-on-surface-variant uppercase">
                Repositories
              </span>
              <span className="font-body-sm text-body-sm text-primary font-medium truncate">
                GitHub Profile
              </span>
            </div>
          </a>
        </div>

        {/* Prominent Call To Action Banner */}
        <div className="bg-surface-container-high rounded-xl p-space-xl flex flex-col items-center text-center gap-space-md shadow-xl border border-outline-variant/30">
          <div className="w-14 h-14 rounded-2xl bg-surface-container flex items-center justify-center text-primary shadow-sm">
            <Icon name="handshake" size={32} />
          </div>
          <div className="flex flex-col gap-1">
            <h3 className="font-headline-sm text-headline-sm text-primary font-semibold">
              Have a project in mind? Let's work together.
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant max-w-md">
              Whether you need a full-stack MVP built from scratch, backend API infrastructure, or an applied AI enhancement for your product.
            </p>
          </div>
          <a
            href={`mailto:${portfolioData.contact.email}?subject=Project%20Inquiry%20-%20Tarun%20Lakshkar`}
            className="px-space-xl py-3 rounded-lg bg-primary-container text-on-primary font-medium text-body-sm hover:bg-primary transition-all shadow-md cursor-pointer"
          >
            Hire Me 
          </a>
        </div>
      </div>
    </section>
  );
}
