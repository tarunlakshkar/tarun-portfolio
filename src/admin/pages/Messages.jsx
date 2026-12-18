import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams, useOutletContext } from 'react-router-dom';
import Icon from '../../components/Icon';
import MessageCard from '../components/MessageCard';
import { authenticatedFetch } from '../context/AuthContext';

export default function Messages() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { setUnreadCount, refreshUnreadCount } = useOutletContext() || {};

  const currentStatusParam = searchParams.get('status') || 'all';

  const [statusFilter, setStatusFilter] = useState(currentStatusParam);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [page, setPage] = useState(1);

  const [messages, setMessages] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [selectedMessage, setSelectedMessage] = useState(null);

  // Sync state with URL search params if user navigated via link e.g. /admin/messages?status=unread
  useEffect(() => {
    const param = searchParams.get('status');
    if (param && ['all', 'unread', 'read'].includes(param)) {
      setStatusFilter(param);
    }
  }, [searchParams]);

  // Debounce search input
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setPage(1); // Reset to page 1 on new search
    }, 350);

    return () => clearTimeout(handler);
  }, [searchTerm]);

  // Fetch messages from backend
  const fetchMessages = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const query = new URLSearchParams();
      if (statusFilter !== 'all') {
        query.set('status', statusFilter);
      }
      if (debouncedSearch.trim()) {
        query.set('search', debouncedSearch.trim());
      }
      query.set('page', page.toString());
      query.set('limit', '25');

      const res = await authenticatedFetch(`/api/admin/messages?${query.toString()}`);

      if (!res.ok) {
        throw new Error(`Failed to load messages (HTTP ${res.status})`);
      }

      const data = await res.json();
      if (data.success) {
        setMessages(data.messages || []);
        setTotalCount(data.total || 0);
        setTotalPages(data.pages || 1);
      } else {
        throw new Error(data.message || 'Unable to retrieve messages');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [statusFilter, debouncedSearch, page]);

  useEffect(() => {
    fetchMessages();
  }, [fetchMessages]);

  // Update filter tab
  const handleTabChange = (newStatus) => {
    setStatusFilter(newStatus);
    setPage(1);
    if (newStatus === 'all') {
      searchParams.delete('status');
      setSearchParams(searchParams);
    } else {
      setSearchParams({ status: newStatus });
    }
  };

  // Toggle Read/Unread
  const handleToggleRead = async (id, currentStatus) => {
    try {
      const res = await authenticatedFetch(`/api/admin/messages/${id}/read`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ isRead: !currentStatus }),
      });

      if (res.ok) {
        // Optimistically update list
        setMessages((prev) =>
          prev.map((msg) => (msg._id === id ? { ...msg, isRead: !currentStatus } : msg))
        );
        if (refreshUnreadCount) refreshUnreadCount();
      }
    } catch (err) {
      console.error('Error toggling read status:', err);
    }
  };

  // Delete message
  const handleDelete = async (id) => {
    try {
      const res = await authenticatedFetch(`/api/admin/messages/${id}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        setMessages((prev) => prev.filter((msg) => msg._id !== id));
        setTotalCount((prev) => Math.max(0, prev - 1));
        if (refreshUnreadCount) refreshUnreadCount();
      }
    } catch (err) {
      console.error('Error deleting message:', err);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Top Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/5">
        <div>
          <h2 className="text-xl sm:text-2xl font-display font-semibold text-primary">
            Contact Messages & Inquiries
          </h2>
          <p className="text-xs sm:text-sm text-on-surface-variant/70 mt-0.5">
            View, filter, manage read status, reply, and organize visitor correspondence.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={fetchMessages}
            disabled={loading}
            className="px-3.5 py-2 rounded-lg text-xs font-medium text-on-surface-variant hover:text-primary bg-white/5 hover:bg-white/10 border border-white/10 transition-colors flex items-center gap-1.5"
            title="Refresh messages list"
          >
            <Icon name="refresh" size={16} className={loading ? 'animate-spin' : ''} />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* Filter Tabs & Search Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Status Filter Tabs */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-surface-container-lowest/80 border border-white/10 self-start">
          <button
            onClick={() => handleTabChange('all')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${statusFilter === 'all'
              ? 'bg-white/10 text-primary border border-white/15 shadow-sm'
              : 'text-on-surface-variant hover:text-primary'
              }`}
          >
            All Messages
          </button>

          <button
            onClick={() => handleTabChange('unread')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors ${statusFilter === 'unread'
              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30 shadow-sm'
              : 'text-on-surface-variant hover:text-amber-300'
              }`}
          >
            <span className="admin-unread-dot"></span>
            <span>Unread</span>
          </button>

          <button
            onClick={() => handleTabChange('read')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${statusFilter === 'read'
              ? 'bg-white/10 text-primary border border-white/15 shadow-sm'
              : 'text-on-surface-variant hover:text-primary'
              }`}
          >
            Read
          </button>
        </div>

        {/* Search Input Bar */}
        <div className="relative flex-1 max-w-md">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant/50 pointer-events-none">
            <Icon name="search" size={18} />
          </span>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by name, email, or subject..."
            className="w-full pl-10 pr-9 py-2 rounded-xl bg-surface-container-lowest/80 border border-white/10 text-primary text-xs sm:text-sm placeholder:text-on-surface-variant/40 focus:outline-none focus:border-[#e5b974] focus:ring-1 focus:ring-[#e5b974] transition-all font-body-md"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant/50 hover:text-primary p-0.5"
              aria-label="Clear search"
            >
              <Icon name="close" size={16} />
            </button>
          )}
        </div>
      </div>

      {/* Error Banner */}
      {error && (
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
          <Icon name="error" size={18} className="text-rose-400" />
          <span>{error}</span>
        </div>
      )}

      {/* Message Count Summary */}
      <div className="flex items-center justify-between text-xs font-label-code text-on-surface-variant/60 px-1">
        <span>
          Showing {messages.length} of {totalCount} inquiries
        </span>
        {statusFilter !== 'all' && (
          <span className="uppercase text-[#e5b974]">Filter: {statusFilter}</span>
        )}
      </div>

      {/* Messages Listing */}
      {loading ? (
        <div className="flex flex-col gap-3.5">
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              className="h-32 rounded-xl bg-white/5 border border-white/5 animate-pulse"
            />
          ))}
        </div>
      ) : messages.length === 0 ? (
        <div className="admin-glass-card rounded-2xl p-12 text-center flex flex-col items-center justify-center gap-3">
          <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-on-surface-variant">
            <Icon name="mark_email_read" size={28} />
          </div>
          <h4 className="font-display font-medium text-base text-primary">
            No inquiries match this criteria
          </h4>
          <p className="text-xs text-on-surface-variant max-w-sm">
            {searchTerm
              ? `No messages matched the search query "${searchTerm}".`
              : statusFilter === 'unread'
                ? 'All messages have been processed! No pending unread inquiries.'
                : 'There are no messages in this view.'}
          </p>
          {(searchTerm || statusFilter !== 'all') && (
            <button
              onClick={() => {
                setSearchTerm('');
                handleTabChange('all');
              }}
              className="mt-2 px-3 py-1.5 rounded-lg text-xs font-medium text-[#e5b974] bg-[#e5b974]/10 border border-[#e5b974]/20 hover:bg-[#e5b974]/20 transition-colors"
            >
              Reset Filters
            </button>
          )}
        </div>
      ) : (
        <div className="flex flex-col gap-3.5">
          {messages.map((msg) => (
            <MessageCard
              key={msg._id}
              message={msg}
              onToggleRead={handleToggleRead}
              onDelete={handleDelete}
              onViewDetails={setSelectedMessage}
            />
          ))}
        </div>
      )}

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between pt-4 border-t border-white/5">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page <= 1 || loading}
            className="px-3.5 py-1.5 rounded-lg text-xs font-medium text-on-surface-variant hover:text-primary bg-white/5 hover:bg-white/10 border border-white/10 disabled:opacity-30 disabled:pointer-events-none transition-colors flex items-center gap-1"
          >
            <Icon name="chevron_left" size={16} />
            <span>Previous</span>
          </button>

          <span className="text-xs font-label-code text-on-surface-variant/70">
            Page {page} of {totalPages}
          </span>

          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page >= totalPages || loading}
            className="px-3.5 py-1.5 rounded-lg text-xs font-medium text-on-surface-variant hover:text-primary bg-white/5 hover:bg-white/10 border border-white/10 disabled:opacity-30 disabled:pointer-events-none transition-colors flex items-center gap-1"
          >
            <span>Next</span>
            <Icon name="chevron_right" size={16} />
          </button>
        </div>
      )}

      {/* Message Inspection Modal */}
      {selectedMessage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
          onClick={() => setSelectedMessage(null)}
        >
          <div
            className="w-full max-w-2xl bg-[#121215] border border-white/15 rounded-2xl p-6 sm:p-8 shadow-2xl admin-modal-animate flex flex-col gap-5 max-h-[90vh] overflow-y-auto admin-custom-scroll"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between pb-4 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center font-display font-bold text-primary">
                  {selectedMessage.name ? selectedMessage.name.charAt(0).toUpperCase() : 'U'}
                </div>
                <div>
                  <h3 className="font-display font-semibold text-primary text-base">
                    {selectedMessage.name}
                  </h3>
                  <a
                    href={`mailto:${selectedMessage.email}`}
                    className="text-xs font-label-code text-[#e5b974] hover:underline"
                  >
                    {selectedMessage.email}
                  </a>
                </div>
              </div>

              <button
                onClick={() => setSelectedMessage(null)}
                className="p-1.5 text-on-surface-variant hover:text-primary rounded-lg hover:bg-white/5 transition-colors"
                aria-label="Close message inspect modal"
              >
                <Icon name="close" size={20} />
              </button>
            </div>

            {/* Subject and Date */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 rounded-xl bg-white/5 border border-white/5">
              <div>
                <span className="text-xs font-label-code text-on-surface-variant/60">Subject: </span>
                <span className="text-sm font-medium text-primary">
                  {selectedMessage.subject || '(No Subject)'}
                </span>
              </div>
              <span className="text-xs font-label-code text-on-surface-variant/60 shrink-0">
                {new Date(selectedMessage.createdAt).toLocaleString()}
              </span>
            </div>

            {/* Message Body */}
            <div className="flex flex-col gap-2">
              <span className="text-xs font-label-code text-on-surface-variant/60 uppercase tracking-wider">
                Message Content:
              </span>
              <div className="p-4 rounded-xl bg-surface-container-lowest/90 border border-white/10 text-sm text-on-surface leading-relaxed whitespace-pre-wrap font-body-md selection:bg-amber-500/20">
                {selectedMessage.message}
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/10">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={async () => {
                    await handleToggleRead(selectedMessage._id, selectedMessage.isRead);
                    setSelectedMessage((prev) => ({ ...prev, isRead: !prev.isRead }));
                  }}
                  className={`px-3.5 py-2 rounded-lg text-xs font-medium border flex items-center gap-1.5 transition-colors ${selectedMessage.isRead
                    ? 'text-on-surface-variant hover:text-primary border-white/10'
                    : 'text-amber-300 bg-amber-500/10 border-amber-500/20 hover:bg-amber-500/20'
                    }`}
                >
                  <Icon
                    name={selectedMessage.isRead ? 'mark_email_unread' : 'mark_email_read'}
                    size={16}
                  />
                  <span>{selectedMessage.isRead ? 'Mark as Unread' : 'Mark as Read'}</span>
                </button>

                <a
                  href={`mailto:${selectedMessage.email}?subject=Re: ${encodeURIComponent(
                    selectedMessage.subject || 'Portfolio Inquiry'
                  )}`}
                  className="px-3.5 py-2 rounded-lg text-xs font-medium text-cyan-300 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/20 flex items-center gap-1.5 transition-colors"
                >
                  <Icon name="reply" size={16} />
                  <span>Reply via Email</span>
                </a>
              </div>

              <button
                type="button"
                onClick={async () => {
                  await handleDelete(selectedMessage._id);
                  setSelectedMessage(null);
                }}
                className="px-3.5 py-2 rounded-lg text-xs font-medium text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 border border-white/10 hover:border-rose-500/30 flex items-center gap-1.5 transition-colors"
              >
                <Icon name="delete" size={16} />
                <span>Delete Message</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
