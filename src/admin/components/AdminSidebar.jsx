import React from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Icon from '../../components/Icon';

export default function AdminSidebar({ isMobileOpen, onCloseMobile, unreadCount = 0 }) {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  const navItems = [
    {
      to: '/admin/dashboard',
      label: 'Dashboard',
      icon: 'dashboard',
      badge: null,
    },
    {
      to: '/admin/messages',
      label: 'Messages',
      icon: 'mail',
      badge: unreadCount > 0 ? unreadCount : null,
      badgeColor: 'amber',
    },
  ];

  const futureModules = [
    { label: 'Projects', icon: 'layers', badge: 'Soon' },
    { label: 'Skills Matrix', icon: 'terminal', badge: 'Soon' },
    { label: 'Experience', icon: 'timeline', badge: 'Soon' },
  ];

  return (
    <>
      {/* Mobile Backdrop overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/80 backdrop-blur-sm lg:hidden transition-opacity"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      {/* Sidebar Drawer / Container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-72 bg-[#0c0c0f] border-r border-white/10 flex flex-col justify-between transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Top: Branding Header */}
        <div className="flex flex-col">
          <div className="h-20 px-6 border-b border-white/10 flex items-center justify-between">
            <Link to="/admin/dashboard" className="flex items-center gap-3 group" onClick={onCloseMobile}>
              <div className="w-9 h-9 rounded-md bg-gradient-to-br from-white/15 to-white/5 border border-white/20 flex items-center justify-center text-primary font-display font-semibold text-sm shadow-inner group-hover:border-[#e5b974] transition-colors">
                TL
              </div>
              <div className="flex flex-col">
                <span className="font-display font-semibold text-sm tracking-wide text-primary">
                  Tarun Lakshkar
                </span>
                <span className="font-label-code text-[10px] tracking-widest text-[#e5b974] uppercase">
                  Admin Atelier
                </span>
              </div>
            </Link>

            {/* Mobile close button */}
            <button
              onClick={onCloseMobile}
              className="lg:hidden p-1.5 text-on-surface-variant hover:text-primary rounded hover:bg-white/5 transition-colors"
              aria-label="Close sidebar"
            >
              <Icon name="close" size={20} />
            </button>
          </div>

          {/* Main Navigation */}
          <div className="px-4 py-6 flex flex-col gap-6">
            <div>
              <p className="px-3 pb-2 font-label-code text-[11px] font-medium tracking-widest text-on-surface-variant/60 uppercase">
                Core Management
              </p>
              <nav className="flex flex-col gap-1">
                {navItems.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={onCloseMobile}
                    className={({ isActive }) =>
                      `flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 ${
                        isActive
                          ? 'bg-white/10 text-primary border border-white/15 shadow-sm'
                          : 'text-on-surface-variant hover:text-primary hover:bg-white/5 border border-transparent'
                      }`
                    }
                  >
                    <div className="flex items-center gap-3">
                      <Icon name={item.icon} size={18} className="text-on-surface-variant group-hover:text-primary" />
                      <span>{item.label}</span>
                    </div>

                    {item.badge && (
                      <span className="px-2 py-0.5 rounded-full text-[11px] font-label-code font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                        {item.badge}
                      </span>
                    )}
                  </NavLink>
                ))}
              </nav>
            </div>

            {/* Modular Roadmap Section (Disabled / Preview) */}
            <div>
              <div className="flex items-center justify-between px-3 pb-2">
                <p className="font-label-code text-[11px] font-medium tracking-widest text-on-surface-variant/60 uppercase">
                  Future Modules
                </p>
                <span className="text-[10px] font-label-code text-on-surface-variant/40">Ready</span>
              </div>
              <div className="flex flex-col gap-1">
                {futureModules.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between px-3.5 py-2 rounded-lg text-sm text-on-surface-variant/40 cursor-not-allowed select-none border border-transparent"
                    title="Modular placeholder ready for future expansion"
                  >
                    <div className="flex items-center gap-3">
                      <Icon name={item.icon} size={18} className="text-on-surface-variant/30" />
                      <span>{item.label}</span>
                    </div>
                    <span className="px-2 py-0.2 rounded text-[10px] font-label-code bg-white/5 text-on-surface-variant/40 border border-white/5">
                      {item.badge}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section: Profile & Logout */}
        <div className="p-4 border-t border-white/10 flex flex-col gap-3 bg-[#0a0a0c]">
          {/* Quick link to live public website */}
          <Link
            to="/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between px-3.5 py-2 rounded-lg text-xs font-medium text-on-surface-variant hover:text-primary hover:bg-white/5 transition-colors border border-white/5"
          >
            <div className="flex items-center gap-2">
              <Icon name="visibility" size={16} />
              <span>Live Portfolio</span>
            </div>
            <Icon name="open_in_new" size={14} className="text-on-surface-variant/60" />
          </Link>

          {/* Admin identity & logout */}
          <div className="pt-2 flex items-center justify-between border-t border-white/5">
            <div className="flex items-center gap-2.5 overflow-hidden">
              <div className="w-8 h-8 rounded-full bg-surface-container-high border border-white/15 flex items-center justify-center text-xs font-bold text-primary shrink-0">
                {admin?.name?.charAt(0) || 'A'}
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-xs font-semibold text-primary truncate">
                  {admin?.name || 'Administrator'}
                </span>
                <span className="text-[10px] text-on-surface-variant/70 font-label-code truncate">
                  {admin?.email}
                </span>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="p-1.5 text-on-surface-variant/70 hover:text-rose-400 hover:bg-rose-500/10 rounded-md transition-colors"
              title="Sign Out"
              aria-label="Sign Out"
            >
              <Icon name="logout" size={18} />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
