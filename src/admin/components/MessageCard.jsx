import React, { useState } from 'react';
import Icon from '../../components/Icon';

/**
 * Format timestamp into clean human-readable date and time
 */
const formatMessageDate = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return '';

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
};

export default function MessageCard({
  message,
  onToggleRead,
  onDelete,
  onViewDetails,
}) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);
  const [isTogglingRead, setIsTogglingRead] = useState(false);

  const handleToggleRead = async (e) => {
    e.stopPropagation();
    try {
      setIsTogglingRead(true);
      await onToggleRead(message._id, message.isRead);
    } finally {
      setIsTogglingRead(false);
    }
  };

  const handleConfirmDelete = async (e) => {
    e.stopPropagation();
    try {
      setIsDeleting(true);
      await onDelete(message._id);
    } finally {
      setIsDeleting(false);
      setShowConfirmDelete(false);
    }
  };

  const handleReplyEmail = (e) => {
    e.stopPropagation();
    const mailtoUrl = `mailto:${encodeURIComponent(message.email)}?subject=${encodeURIComponent(
      `Re: ${message.subject || 'Portfolio Inquiry'}`
    )}&body=${encodeURIComponent(
      `Hi ${message.name},\n\nThank you for reaching out through my portfolio website.\n\n---\nOriginal Message:\n"${message.message}"\n`
    )}`;
    window.location.href = mailtoUrl;
  };

  return (
    <>
      <div
        onClick={() => onViewDetails(message)}
        className={`group relative rounded-xl transition-all duration-200 cursor-pointer admin-glass-card p-5 sm:p-6 ${
          !message.isRead ? 'admin-card-glow-amber border-amber-500/30' : 'hover:border-white/20'
        }`}
      >
        {/* Top Header: Sender info, status badge, date */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-3 border-b border-white/5">
          <div className="flex items-center gap-3">
            {/* Sender Initials Avatar */}
            <div
              className={`w-9 h-9 rounded-lg flex items-center justify-center font-display font-semibold text-xs border ${
                !message.isRead
                  ? 'bg-amber-500/15 border-amber-500/30 text-amber-300'
                  : 'bg-white/5 border-white/10 text-on-surface-variant'
              }`}
            >
              {message.name ? message.name.charAt(0).toUpperCase() : 'U'}
            </div>

            <div className="flex flex-col min-w-0">
              <span className="font-semibold text-sm text-primary group-hover:text-white transition-colors truncate">
                {message.name}
              </span>
              <span className="font-label-code text-xs text-on-surface-variant/80 truncate">
                {message.email}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 self-end sm:self-center">
            {/* Read / Unread Status Pill */}
            {!message.isRead ? (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-label-code font-medium bg-amber-500/15 text-amber-300 border border-amber-500/30 shadow-sm">
                <span className="admin-unread-dot"></span>
                <span>Unread</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-label-code text-on-surface-variant/60 bg-white/5 border border-white/10">
                <Icon name="done_all" size={13} className="text-on-surface-variant/60" />
                <span>Read</span>
              </span>
            )}

            {/* Formatted Date */}
            <span className="font-label-code text-xs text-on-surface-variant/60 shrink-0">
              {formatMessageDate(message.createdAt)}
            </span>
          </div>
        </div>

        {/* Middle Body: Subject & Snippet */}
        <div className="py-3.5 flex flex-col gap-1.5">
          <h3 className="font-display font-medium text-sm sm:text-base text-primary tracking-tight">
            {message.subject || '(No Subject)'}
          </h3>
          <p className="text-xs sm:text-sm text-on-surface-variant/80 line-clamp-2 leading-relaxed">
            {message.message}
          </p>
        </div>

        {/* Bottom Actions Bar */}
        <div className="pt-3 border-t border-white/5 flex items-center justify-between">
          <span className="text-[11px] font-label-code text-on-surface-variant/50 group-hover:text-[#e5b974] transition-colors flex items-center gap-1">
            <span>Click card to inspect</span>
            <Icon name="arrow_forward" size={12} />
          </span>

          <div className="flex items-center gap-2">
            {/* Toggle Read/Unread Action */}
            <button
              onClick={handleToggleRead}
              disabled={isTogglingRead}
              className={`p-2 rounded-lg text-xs font-medium border transition-colors flex items-center gap-1.5 ${
                message.isRead
                  ? 'text-on-surface-variant hover:text-primary hover:bg-white/10 border-white/10'
                  : 'text-amber-300 bg-amber-500/10 hover:bg-amber-500/20 border-amber-500/20'
              }`}
              title={message.isRead ? 'Mark as Unread' : 'Mark as Read'}
              aria-label={message.isRead ? 'Mark as Unread' : 'Mark as Read'}
            >
              <Icon
                name={message.isRead ? 'mark_email_unread' : 'mark_email_read'}
                size={16}
              />
              <span className="hidden sm:inline">
                {message.isRead ? 'Mark Unread' : 'Mark Read'}
              </span>
            </button>

            {/* Email Reply Action */}
            <button
              onClick={handleReplyEmail}
              className="p-2 rounded-lg text-xs font-medium text-on-surface-variant hover:text-cyan-300 hover:bg-cyan-500/10 border border-white/10 hover:border-cyan-500/30 transition-colors flex items-center gap-1.5"
              title="Reply via Email Client"
              aria-label="Reply via Email"
            >
              <Icon name="reply" size={16} />
              <span className="hidden sm:inline">Reply</span>
            </button>

            {/* Delete Action */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowConfirmDelete(true);
              }}
              className="p-2 rounded-lg text-xs font-medium text-on-surface-variant hover:text-rose-400 hover:bg-rose-500/10 border border-white/10 hover:border-rose-500/30 transition-colors"
              title="Delete Message"
              aria-label="Delete Message"
            >
              <Icon name="delete" size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Dialog Modal */}
      {showConfirmDelete && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={(e) => {
            e.stopPropagation();
            setShowConfirmDelete(false);
          }}
        >
          <div
            className="w-full max-w-md bg-[#121215] border border-rose-500/30 rounded-2xl p-6 shadow-2xl admin-modal-animate flex flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-rose-500/15 border border-rose-500/30 flex items-center justify-center text-rose-400">
                <Icon name="warning" size={22} />
              </div>
              <div>
                <h4 className="font-display font-semibold text-primary text-base">
                  Delete Message Permanently?
                </h4>
                <p className="text-xs text-on-surface-variant font-label-code">
                  This action cannot be undone.
                </p>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-white/5 border border-white/5 text-xs text-on-surface-variant flex flex-col gap-1">
              <div>
                <span className="text-on-surface-variant/60">From: </span>
                <span className="text-primary font-medium">{message.name}</span> ({message.email})
              </div>
              <div className="truncate">
                <span className="text-on-surface-variant/60">Subject: </span>
                <span className="text-primary">{message.subject}</span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowConfirmDelete(false)}
                disabled={isDeleting}
                className="px-4 py-2 rounded-lg text-xs font-medium text-on-surface-variant hover:text-primary hover:bg-white/10 transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                disabled={isDeleting}
                className="px-4 py-2 rounded-lg text-xs font-medium bg-rose-600 hover:bg-rose-500 text-white flex items-center gap-1.5 shadow-lg shadow-rose-900/30 transition-colors disabled:opacity-50"
              >
                {isDeleting ? (
                  <>
                    <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span>Deleting...</span>
                  </>
                ) : (
                  <>
                    <Icon name="delete_forever" size={16} />
                    <span>Confirm Delete</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
