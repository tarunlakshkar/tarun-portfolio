import React, { useState, useEffect, useCallback } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import AdminSidebar from '../components/AdminSidebar';
import AdminHeader from '../components/AdminHeader';
import { authenticatedFetch } from '../context/AuthContext';
import '../styles/admin.css';

export default function AdminLayout() {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const location = useLocation();

  // Fetch unread count for sidebar badge
  const fetchUnreadCount = useCallback(async () => {
    try {
      const res = await authenticatedFetch('/api/admin/stats');
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.stats) {
          setUnreadCount(data.stats.unread || 0);
        }
      }
    } catch (err) {
      // Silently handle background refresh failures
    }
  }, []);

  useEffect(() => {
    fetchUnreadCount();
  }, [fetchUnreadCount, location.pathname]);

  // Derive header title from current route
  const getHeaderTitle = () => {
    if (location.pathname.includes('/admin/messages')) {
      return { title: 'Messages', subtitle: 'Contact Inquiries & Feedback' };
    }
    return { title: 'Dashboard', subtitle: 'Overview & Portfolio Analytics' };
  };

  const { title, subtitle } = getHeaderTitle();

  return (
    <div className="min-h-screen bg-[#08080a] text-on-surface flex flex-col relative font-body-md selection:bg-[#e5b974]/20 selection:text-white">
      {/* Background ambient subtle glow */}
      <div className="admin-ambient-glow top-0 right-1/4 w-[500px] h-[500px] bg-[#e5b974]" />
      <div className="admin-ambient-glow bottom-1/4 left-1/3 w-[450px] h-[450px] bg-[#67e8f9]" />

      {/* Sidebar Navigation */}
      <AdminSidebar
        isMobileOpen={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
        unreadCount={unreadCount}
      />

      {/* Main Content Area (offset by 72 (w-72) on lg screens) */}
      <div className="lg:pl-72 flex-1 flex flex-col min-w-0 relative z-10">
        <AdminHeader
          onToggleMobile={() => setIsMobileSidebarOpen((prev) => !prev)}
          title={title}
          subtitle={subtitle}
        />

        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto admin-page-transition">
          <Outlet context={{ unreadCount, setUnreadCount, refreshUnreadCount: fetchUnreadCount }} />
        </main>
      </div>
    </div>
  );
}
