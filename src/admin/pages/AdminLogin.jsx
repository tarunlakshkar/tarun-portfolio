import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Icon from '../../components/Icon';
import '../styles/admin.css';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [localError, setLocalError] = useState('');

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/admin/dashboard';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError('');

    if (!email.trim() || !password) {
      setLocalError('Please enter both email and password.');
      return;
    }

    try {
      setIsSubmitting(true);
      const result = await login(email.trim(), password);

      if (result.success) {
        navigate(from, { replace: true });
      } else {
        setLocalError(result.message || 'Invalid credentials. Please verify your email and password.');
      }
    } catch (err) {
      setLocalError('An unexpected network error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#070709] text-on-surface flex flex-col justify-center items-center p-4 relative font-body-md overflow-hidden">
      {/* Ambient background glows */}
      <div className="admin-ambient-glow top-1/4 left-1/3 w-[500px] h-[500px] bg-[#e5b974] opacity-10" />
      <div className="admin-ambient-glow bottom-1/4 right-1/3 w-[450px] h-[450px] bg-[#67e8f9] opacity-10" />

      {/* Decorative Grid Lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Main Login Card */}
      <div className="w-full max-w-md relative z-10 admin-page-transition">
        <div className="admin-glass-card rounded-2xl p-7 sm:p-9 shadow-2xl relative overflow-hidden border border-white/10">
          {/* Top Metallic Sheen Bar */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#e5b974] to-transparent opacity-80" />

          {/* Card Header */}
          <div className="flex flex-col items-center text-center mb-8">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-white/15 to-white/5 border border-white/20 flex items-center justify-center text-primary font-display font-bold text-lg shadow-lg mb-4">
              TL
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-label-code text-[#e5b974] tracking-widest uppercase mb-2">
              <span className="admin-online-dot"></span>
              <span>Obsidian Atelier Admin</span>
            </div>

            <h1 className="text-xl sm:text-2xl font-display font-semibold text-primary tracking-tight">
              Sign In to Portfolio Atelier
            </h1>
            <p className="text-xs sm:text-sm text-on-surface-variant/70 mt-1 max-w-xs">
              Access message management, analytics, and control your portfolio backend.
            </p>
          </div>

          {/* Error Notice Banner */}
          {localError && (
            <div className="mb-6 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-start gap-2.5 admin-modal-animate">
              <Icon name="error" size={18} className="text-rose-400 shrink-0 mt-0.5" />
              <div className="flex-1 leading-relaxed">
                <span>{localError}</span>
              </div>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Email Input */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="admin-email"
                className="text-xs font-label-code text-on-surface-variant uppercase tracking-wider"
              >
                Admin Email
              </label>
              <div className="relative flex items-center">
                <span className="absolute left-3.5 text-on-surface-variant/50 pointer-events-none">
                  <Icon name="mail" size={18} />
                </span>
                <input
                  id="admin-email"
                  type="email"
                  autoComplete="email"
                  autoFocus
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@example.com"
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-surface-container-lowest/80 border border-white/10 text-primary text-sm placeholder:text-on-surface-variant/40 focus:outline-none focus:border-[#e5b974] focus:ring-1 focus:ring-[#e5b974] transition-all font-body-md"
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="admin-password"
                  className="text-xs font-label-code text-on-surface-variant uppercase tracking-wider"
                >
                  Password
                </label>
              </div>
              <div className="relative flex items-center">
                <span className="absolute left-3.5 text-on-surface-variant/50 pointer-events-none">
                  <Icon name="lock" size={18} />
                </span>
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-10 pr-11 py-2.5 rounded-lg bg-surface-container-lowest/80 border border-white/10 text-primary text-sm placeholder:text-on-surface-variant/40 focus:outline-none focus:border-[#e5b974] focus:ring-1 focus:ring-[#e5b974] transition-all font-body-md"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 text-on-surface-variant/60 hover:text-primary transition-colors p-1"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  <Icon name={showPassword ? 'visibility_off' : 'visibility'} size={18} />
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-3 w-full py-2.5 px-4 rounded-lg bg-gradient-to-r from-[#e5e0d8] via-[#ffffff] to-[#cac6be] text-[#141313] font-display font-semibold text-sm hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-[#e5b974] transition-all shadow-lg shadow-white/5 disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-[#141313]/30 border-t-[#141313] rounded-full animate-spin"></div>
                  <span>Authenticating...</span>
                </>
              ) : (
                <>
                  <Icon name="login" size={18} />
                  <span>Sign In</span>
                </>
              )}
            </button>
          </form>

          {/* Security Notice */}
          <div className="mt-6 pt-5 border-t border-white/5 text-center flex flex-col gap-2">
            <div className="flex items-center justify-center gap-1.5 text-[11px] font-label-code text-on-surface-variant/60">
              <Icon name="verified_user" size={14} className="text-emerald-400" />
              <span>Firebase Authentication Protected</span>
            </div>
            <p className="text-[10px] text-on-surface-variant/40">
              Rate limiting active: 5 attempts per 15 minutes.
            </p>
          </div>
        </div>

        {/* Back to Public Portfolio Link */}
        <div className="mt-6 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-label-code text-on-surface-variant/70 hover:text-primary transition-colors"
          >
            <Icon name="arrow_back" size={14} />
            <span>Return to Public Portfolio</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
