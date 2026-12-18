import React, { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate, useOutletContext } from 'react-router-dom';
import { useAuth, authenticatedFetch } from '../context/AuthContext';
import Icon from '../../components/Icon';
import MessageCard from '../components/MessageCard';

export default function Dashboard() {
  const { admin } = useAuth();
  const navigate = useNavigate();
  const { setUnreadCount, refreshUnreadCount } = useOutletContext() || {};

  const [stats, setStats] = useState({ total: 0, unread: 0, read: 0 });
  const [recentMessages, setRecentMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedMessage, setSelectedMessage] = useState(null);

  // Fetch dashboard stats from backend
  const fetchDashboardStats = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await authenticatedFetch('/api/admin/stats');

      if (!res.ok) {
        throw new Error(`Failed to load stats (HTTP ${res.status})`);
      }

      const data = await res.json();
      if (data.success) {
        setStats(data.stats || { total: 0, unread: 0, read: 0 });
        setRecentMessages(data.recentMessages || []);
        if (setUnreadCount) {
          setUnreadCount(data.stats?.unread || 0);
        }
      } else {
        throw new Error(data.message || 'Unable to retrieve dashboard metrics');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [setUnreadCount]);

  useEffect(() => {
    fetchDashboardStats();
  }, [fetchDashboardStats]);

  // Handle toggle read status from card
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
        // Optimistically update recent messages and stats
        setRecentMessages((prev) =>
          prev.map((msg) => (msg._id === id ? { ...msg, isRead: !currentStatus } : msg))
        );
        fetchDashboardStats();
        if (refreshUnreadCount) refreshUnreadCount();
      }
    } catch (err) {
      console.error('Error toggling read status:', err);
    }
  };

  // Handle delete from card
  const handleDelete = async (id) => {
    try {
      const res = await authenticatedFetch(`/api/admin/messages/${id}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        setRecentMessages((prev) => prev.filter((msg) => msg._id !== id));
        fetchDashboardStats();
        if (refreshUnreadCount) refreshUnreadCount();
      }
    } catch (err) {
      console.error('Error deleting message:', err);
    }
  };

  return (
    <div className="flex flex-col gap-8">
      {/* Top Greeting & Quick Summary */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/5">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-label-code text-on-surface-variant/70 mb-1">
            <span>Portfolio Atelier</span>
            <span>•</span>
            <span className="text-[#e5b974]">Firebase RTDB Connected</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-display font-semibold text-primary">
            Welcome back, {admin?.name || 'Administrator'}
          </h2>
          <p className="text-xs sm:text-sm text-on-surface-variant/70 mt-0.5">
            Here is the latest snapshot of your portfolio visitor inquiries and system metrics.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={fetchDashboardStats}
            disabled={loading}
            className="px-3.5 py-2 rounded-lg text-xs font-medium text-on-surface-variant hover:text-primary bg-white/5 hover:bg-white/10 border border-white/10 transition-colors flex items-center gap-1.5"
            title="Refresh statistics"
          >
            <Icon name="refresh" size={16} className={loading ? 'animate-spin' : ''} />
            <span className="hidden sm:inline">Refresh Data</span>
          </button>

          <Link
            to="/admin/messages"
            className="px-4 py-2 rounded-lg text-xs font-medium bg-[#e5e0d8] text-[#141313] hover:bg-white font-display font-semibold transition-colors flex items-center gap-1.5 shadow-sm"
          >
            <Icon name="inbox" size={16} />
            <span>Manage All Messages</span>
          </Link>
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {/* Total Messages Card */}
        <div className="admin-glass-card rounded-2xl p-5 flex flex-col justify-between relative overflow-hidden group">
          <div className="flex items-center justify-between">
            <span className="text-xs font-label-code text-on-surface-variant uppercase tracking-wider">
              Total Messages
            </span>
            <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-primary">
              <Icon name="mail" size={18} />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <span className="text-3xl font-display font-semibold text-primary">
              {loading ? '—' : stats.total}
            </span>
            <span className="text-[11px] font-label-code text-on-surface-variant/60">
              Firebase RTDB
            </span>
          </div>
        </div>

        {/* Unread Messages Card */}
        <div
          onClick={() => navigate('/admin/messages?status=unread')}
          className="admin-glass-card admin-card-glow-amber rounded-2xl p-5 flex flex-col justify-between cursor-pointer group hover:border-amber-500/40 transition-colors"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-label-code text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
              <span className="admin-unread-dot"></span>
              <span>Pending Unread</span>
            </span>
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-300">
              <Icon name="mark_email_unread" size={18} />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <span className="text-3xl font-display font-semibold text-amber-300">
              {loading ? '—' : stats.unread}
            </span>
            <span className="text-[11px] font-label-code text-amber-300/70 group-hover:underline flex items-center gap-0.5">
              <span>Filter unread</span>
              <Icon name="arrow_forward" size={12} />
            </span>
          </div>
        </div>

        {/* Read Messages Card */}
        <div
          onClick={() => navigate('/admin/messages?status=read')}
          className="admin-glass-card rounded-2xl p-5 flex flex-col justify-between cursor-pointer group hover:border-white/20 transition-colors"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-label-code text-on-surface-variant uppercase tracking-wider">
              Processed / Read
            </span>
            <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-on-surface-variant">
              <Icon name="done_all" size={18} />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <span className="text-3xl font-display font-semibold text-on-surface">
              {loading ? '—' : stats.read}
            </span>
            <span className="text-[11px] font-label-code text-on-surface-variant/60 group-hover:underline flex items-center gap-0.5">
              <span>Filter read</span>
              <Icon name="arrow_forward" size={12} />
            </span>
          </div>
        </div>

        {/* Database & System Card */}
        <div className="admin-glass-card rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-label-code text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
              <span className="admin-online-dot"></span>
              <span>Database Cluster</span>
            </span>
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <Icon name="database" size={18} />
            </div>
          </div>
          <div className="mt-4 flex flex-col">
            <span className="text-sm font-semibold text-primary truncate">
              Firebase Realtime DB
            </span>
            <span className="text-[11px] font-label-code text-on-surface-variant/60 truncate">
              tarun-portfolio-fd505
            </span>
          </div>
        </div>
      </div>

      {/* Recent Messages Section */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-display font-semibold text-primary">
              Recent Inquiries
            </h3>
            <span className="px-2 py-0.5 rounded-full text-[11px] font-label-code bg-white/5 text-on-surface-variant border border-white/10">
              Latest {recentMessages.length}
            </span>
          </div>

          <Link
            to="/admin/messages"
            className="text-xs font-label-code text-[#e5b974] hover:underline flex items-center gap-1"
          >
            <span>View Full Inbox</span>
            <Icon name="arrow_forward" size={14} />
          </Link>
        </div>

        {error && (
          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
            <Icon name="error" size={18} className="text-rose-400" />
            <span>{error}</span>
          </div>
        )}

        {loading ? (
          <div className="flex flex-col gap-3">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-28 rounded-xl bg-white/5 border border-white/5 animate-pulse"
              />
            ))}
          </div>
        ) : recentMessages.length === 0 ? (
          <div className="admin-glass-card rounded-2xl p-10 text-center flex flex-col items-center justify-center gap-3">
            <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-on-surface-variant">
              <Icon name="inbox" size={24} />
            </div>
            <h4 className="font-display font-medium text-base text-primary">
              No messages found
            </h4>
            <p className="text-xs text-on-surface-variant max-w-sm">
              Your contact inbox is clear. Messages submitted through the public contact form will appear here.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {recentMessages.map((msg) => (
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
      </div>

      {/* Modular Architecture Roadmap Card (Requirement 12: Future Expansion Readiness) */}
      <div className="admin-glass-card rounded-2xl p-6 sm:p-7 border border-white/10 flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-white/5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[#e5b974]">
              <Icon name="extension" size={18} />
            </div>
            <div>
              <h4 className="font-display font-semibold text-primary text-sm sm:text-base">
                Portfolio Content Direct-Management Architecture
              </h4>
              <p className="text-xs text-on-surface-variant/70">
                Designed to be modular and decoupled for future expansion without restructuring.
              </p>
            </div>
          </div>
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-label-code text-on-surface-variant/60 bg-white/5 border border-white/10 self-start sm:self-center">
            Ready for Phase 5
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 pt-1">
          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 flex flex-col gap-2">
            <div className="flex items-center justify-between text-xs font-semibold text-primary">
              <span className="flex items-center gap-1.5">
                <Icon name="layers" size={16} className="text-on-surface-variant" />
                <span>Projects Manager</span>
              </span>
              <span className="text-[10px] font-label-code text-on-surface-variant/50">Modular</span>
            </div>
            <p className="text-[11px] text-on-surface-variant/60 leading-relaxed">
              Add, update, or remove portfolio showcase projects, live links, and media from the UI.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 flex flex-col gap-2">
            <div className="flex items-center justify-between text-xs font-semibold text-primary">
              <span className="flex items-center gap-1.5">
                <Icon name="terminal" size={16} className="text-on-surface-variant" />
                <span>Skills Matrix</span>
              </span>
              <span className="text-[10px] font-label-code text-on-surface-variant/50">Modular</span>
            </div>
            <p className="text-[11px] text-on-surface-variant/60 leading-relaxed">
              Manage core tech stacks, categories, and proficiency tiers dynamically without source edits.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 flex flex-col gap-2">
            <div className="flex items-center justify-between text-xs font-semibold text-primary">
              <span className="flex items-center gap-1.5">
                <Icon name="description" size={16} className="text-on-surface-variant" />
                <span>Resume & Bio</span>
              </span>
              <span className="text-[10px] font-label-code text-on-surface-variant/50">Modular</span>
            </div>
            <p className="text-[11px] text-on-surface-variant/60 leading-relaxed">
              Update about section bio, upload replacement resume PDF, and edit career journey milestones.
            </p>
          </div>
        </div>
      </div>

      {/* Message Inspect Modal (when clicking a message card) */}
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
                  className={`px-3.5 py-2 rounded-lg text-xs font-medium border flex items-center gap-1.5 transition-colors ${
                    selectedMessage.isRead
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
