import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { auth } from '../../config/firebase';

const AuthContext = createContext(null);

const mapFirebaseAuthError = (err) => {
  const code = err?.code || '';
  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Invalid credentials. Please verify your email and password.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/too-many-requests':
      return 'Too many failed sign-in attempts. Please try again later.';
    case 'auth/network-request-failed':
      return 'Network error while contacting Firebase Authentication.';
    default:
      return err?.message || 'Login failed. Please check your credentials.';
  }
};

/**
 * Helper to perform authenticated API requests using the current Firebase ID token.
 * Automatically refreshes once if the backend returns HTTP 401.
 */
export async function authenticatedFetch(url, options = {}) {
  const currentUser = auth.currentUser;
  if (!currentUser) {
    throw new Error('Not authenticated. Please sign in.');
  }

  const makeRequest = async (forceRefresh) => {
    const token = await currentUser.getIdToken(forceRefresh);
    const headers = new Headers(options.headers || {});
    headers.set('Authorization', `Bearer ${token}`);
    if (!headers.has('Accept')) {
      headers.set('Accept', 'application/json');
    }

    return fetch(url, {
      ...options,
      headers,
    });
  };

  let res = await makeRequest(false);
  if (res.status === 401) {
    res = await makeRequest(true);
  }
  return res;
}

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState(null);

  const verifyBackendAdmin = useCallback(async (firebaseUser) => {
    const token = await firebaseUser.getIdToken();
    const res = await fetch('/api/admin/me', {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json().catch(() => null);
    if (!res.ok || !data?.success || !data?.admin) {
      throw new Error(data?.message || 'Account is not authorized for admin access.');
    }
    return data.admin;
  }, []);

  useEffect(() => {
    let isMounted = true;

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (!isMounted) return;

      if (!firebaseUser) {
        setAdmin(null);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const verifiedAdmin = await verifyBackendAdmin(firebaseUser);
        if (isMounted) {
          setAdmin(verifiedAdmin);
          setAuthError(null);
        }
      } catch (err) {
        console.warn('Admin authorization check failed:', err.message);
        await signOut(auth).catch(() => {});
        if (isMounted) {
          setAdmin(null);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    });

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, [verifyBackendAdmin]);

  const checkAuth = useCallback(async () => {
    if (!auth.currentUser) {
      setAdmin(null);
      return false;
    }
    try {
      const verifiedAdmin = await verifyBackendAdmin(auth.currentUser);
      setAdmin(verifiedAdmin);
      return true;
    } catch {
      await signOut(auth).catch(() => {});
      setAdmin(null);
      return false;
    }
  }, [verifyBackendAdmin]);

  /**
   * Log in admin with Firebase Email/Password Authentication and verify UID on backend
   */
  const login = async (email, password) => {
    try {
      setAuthError(null);
      const credential = await signInWithEmailAndPassword(auth, email, password);
      const verifiedAdmin = await verifyBackendAdmin(credential.user);
      setAdmin(verifiedAdmin);
      return { success: true, admin: verifiedAdmin };
    } catch (err) {
      await signOut(auth).catch(() => {});
      const errorMsg = mapFirebaseAuthError(err);
      setAuthError(errorMsg);
      return { success: false, message: errorMsg };
    }
  };

  /**
   * Log out from Firebase Authentication
   */
  const logout = async () => {
    try {
      await signOut(auth);
    } catch (err) {
      console.warn('Logout request warning:', err.message);
    } finally {
      setAdmin(null);
      setAuthError(null);
    }
  };

  const value = {
    admin,
    loading,
    authError,
    setAuthError,
    login,
    logout,
    checkAuth,
    authenticatedFetch,
    isAuthenticated: Boolean(admin),
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

/**
 * Route guard for protected admin pages.
 * Redirects unauthenticated visitors to /admin/login.
 */
export function ProtectedRoute({ children }) {
  const { admin, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#08080a] flex flex-col items-center justify-center text-on-surface">
        <div className="relative w-12 h-12 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border border-white/10 animate-ping opacity-30"></div>
          <div className="w-8 h-8 rounded-full border-2 border-t-transparent border-[#e5b974] animate-spin"></div>
        </div>
        <p className="mt-4 font-label-code text-xs text-on-surface-variant tracking-wider uppercase">
          Verifying Session...
        </p>
      </div>
    );
  }

  if (!admin) {
    return <Navigate to="/admin/login" state={{ from: location }} replace />;
  }

  return children;
}

/**
 * Route guard for public-only pages like /admin/login.
 * Redirects already-authenticated admins directly to /admin/dashboard.
 */
export function PublicOnlyRoute({ children }) {
  const { admin, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#08080a] flex flex-col items-center justify-center text-on-surface">
        <div className="w-8 h-8 rounded-full border-2 border-t-transparent border-[#e5b974] animate-spin"></div>
      </div>
    );
  }

  if (admin) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  return children;
}
