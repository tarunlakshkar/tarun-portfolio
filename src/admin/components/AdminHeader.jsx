import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Icon from '../../components/Icon';

export default function AdminHeader({ onToggleMobile, title = 'Dashboard', subtitle }) {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  return (
    <header className="sticky top-0 z-30 h-20 bg-[#0a0a0d]/85 backdrop-blur-md border-b border-white/10 px-4 sm:px-8 flex items-center justify-between transition-colors">
      {/* Left: Mobile hamburger & breadcrumbs */}
      <div className="flex items-center gap-3 sm:gap-4">
        <button
          onClick={onToggleMobile}
          className="lg:hidden p-2 text-on-surface-variant hover:text-primary rounded-lg hover:bg-white/5 border border-white/10 transition-colors"
          aria-label="Open mobile navigation menu"
        >
          <Icon name="menu" size={20} />
        </button>

        <div className="flex flex-col">
          <div className="flex items-center gap-2 text-xs font-label-code text-on-surface-variant/70">
            <span>Admin</span>
            <span>/</span>
            <span className="text-[#e5b974]">{title}</span>
          </div>
          <h1 className="text-base sm:text-lg font-display font-semibold text-primary tracking-tight">
            {subtitle || title}
          </h1>
        </div>
      </div>

      {/* Right: Status badge & Quick Actions */}
      <div className="flex items-center gap-3 sm:gap-4">
        {/* System Health / Firebase RTDB Badge */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-label-code">
          <span className="admin-online-dot"></span>
          <span>Firebase Connected</span>
        </div>

        {/* View Live Site Link */}
        <Link
          to="/"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium text-on-surface-variant hover:text-primary bg-white/5 hover:bg-white/10 border border-white/10 transition-all"
        >
          <span>Live Site</span>
          <Icon name="arrow_outward" size={14} />
        </Link>

        {/* Admin Quick Logout Pill */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium text-on-surface-variant hover:text-rose-300 hover:bg-rose-500/10 border border-white/10 hover:border-rose-500/30 transition-all"
          title="Sign out of Admin Session"
        >
          <Icon name="logout" size={16} />
          <span className="hidden sm:inline">Sign Out</span>
        </button>
      </div>
    </header>
  );
}
