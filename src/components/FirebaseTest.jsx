import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { ref, set, get } from 'firebase/database';
import { auth, database } from '../config/firebase';

const TEST_DATA_PATH = 'test/sdkConnectionTest';

export default function FirebaseTest() {
  const [user, setUser] = useState(null);
  const [authChecking, setAuthChecking] = useState(true);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [isAuthLoading, setIsAuthLoading] = useState(false);
  const [isWriting, setIsWriting] = useState(false);
  const [isReading, setIsReading] = useState(false);
  const [isVerifyingBackend, setIsVerifyingBackend] = useState(false);

  const [statusMessage, setStatusMessage] = useState({ type: null, text: '' });
  const [readResult, setReadResult] = useState(null);
  const [backendVerifyResult, setBackendVerifyResult] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      auth,
      (currentUser) => {
        setUser(currentUser);
        setAuthChecking(false);
      },
      (err) => {
        setStatusMessage({
          type: 'error',
          text: `Auth listener error: ${err.message}`,
        });
        setAuthChecking(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const handleSignIn = async (e) => {
    e.preventDefault();
    setStatusMessage({ type: null, text: '' });

    const cleanEmail = email.trim();
    if (!cleanEmail || !password) {
      setStatusMessage({
        type: 'error',
        text: 'Please enter both email and password.',
      });
      return;
    }

    try {
      setIsAuthLoading(true);
      const credential = await signInWithEmailAndPassword(auth, cleanEmail, password);
      setPassword('');
      setStatusMessage({
        type: 'success',
        text: `Signed in successfully. UID: ${credential.user.uid}`,
      });
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: `Sign in failed (${err.code || 'error'}): ${err.message}`,
      });
    } finally {
      setIsAuthLoading(false);
    }
  };

  const handleSignOut = async () => {
    setStatusMessage({ type: null, text: '' });
    try {
      setIsAuthLoading(true);
      await signOut(auth);
      setReadResult(null);
      setBackendVerifyResult(null);
      setStatusMessage({
        type: 'success',
        text: 'Signed out of Firebase Authentication.',
      });
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: `Sign out failed: ${err.message}`,
      });
    } finally {
      setIsAuthLoading(false);
    }
  };

  const handleWriteTestData = async () => {
    setStatusMessage({ type: null, text: '' });
    if (!user) {
      setStatusMessage({
        type: 'error',
        text: 'You must sign in before writing test data.',
      });
      return;
    }

    try {
      setIsWriting(true);
      const payload = {
        status: 'connected',
        message: 'Firebase SDK connection verified',
        uid: user.uid,
        updatedAt: new Date().toISOString(),
      };

      await set(ref(database, TEST_DATA_PATH), payload);
      setStatusMessage({
        type: 'success',
        text: `Successfully wrote test record to /${TEST_DATA_PATH}.`,
      });
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: `Write failed (${err.code || 'error'}): ${err.message}`,
      });
    } finally {
      setIsWriting(false);
    }
  };

  const handleReadTestData = async () => {
    setStatusMessage({ type: null, text: '' });
    if (!user) {
      setStatusMessage({
        type: 'error',
        text: 'You must sign in before reading test data.',
      });
      return;
    }

    try {
      setIsReading(true);
      const snapshot = await get(ref(database, TEST_DATA_PATH));
      if (snapshot.exists()) {
        setReadResult(snapshot.val());
        setStatusMessage({
          type: 'success',
          text: `Successfully read record from /${TEST_DATA_PATH}.`,
        });
      } else {
        setReadResult(null);
        setStatusMessage({
          type: 'error',
          text: `No data found at /${TEST_DATA_PATH}. Write test data first.`,
        });
      }
    } catch (err) {
      setReadResult(null);
      setStatusMessage({
        type: 'error',
        text: `Read failed (${err.code || 'error'}): ${err.message}`,
      });
    } finally {
      setIsReading(false);
    }
  };

  const handleVerifyBackendToken = async () => {
    setStatusMessage({ type: null, text: '' });
    setBackendVerifyResult(null);

    if (!auth.currentUser) {
      setStatusMessage({
        type: 'error',
        text: 'No user is currently signed in. Please sign in first before verifying the backend token.',
      });
      return;
    }

    try {
      setIsVerifyingBackend(true);
      const idToken = await auth.currentUser.getIdToken(true);

      const res = await fetch('/api/firebase-test/verify', {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${idToken}`,
          Accept: 'application/json',
        },
      });

      const data = await res.json().catch(() => null);
      const responseMsg =
        data?.message || (res.ok ? 'Token verified.' : 'Unauthorized or verification failed.');

      setBackendVerifyResult({
        ok: res.ok,
        status: res.status,
        message: responseMsg,
        data,
      });

      setStatusMessage({
        type: res.ok ? 'success' : 'error',
        text: `Backend verification HTTP ${res.status}: ${responseMsg}`,
      });
    } catch (err) {
      setBackendVerifyResult({
        ok: false,
        status: 'Network Error',
        message: err.message || 'Unable to reach /api/firebase-test/verify.',
      });
      setStatusMessage({
        type: 'error',
        text: `Backend verification request failed: ${err.message || 'Network error'}`,
      });
    } finally {
      setIsVerifyingBackend(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#08080a] text-[#e5e2e0] flex flex-col items-center justify-center p-4 sm:p-6 font-body-md">
      <div className="w-full max-w-xl bg-[#101013] border border-white/10 rounded-2xl p-6 sm:p-8 shadow-2xl flex flex-col gap-6">
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <p className="font-label-code text-[11px] uppercase tracking-widest text-[#e5b974]">
              Temporary Diagnostics Route
            </p>
            <h1 className="text-xl font-display font-semibold text-white mt-1">
              Firebase Auth &amp; RTDB Test
            </h1>
            <p className="text-xs text-[#9c978f] mt-1">
              Isolated test targeting <code className="text-[#67e8f9]">/{TEST_DATA_PATH}</code>
            </p>
          </div>
          <Link
            to="/"
            className="text-xs font-label-code text-[#9c978f] hover:text-white border border-white/10 rounded-lg px-3 py-1.5 transition-colors shrink-0"
          >
            Portfolio
          </Link>
        </div>

        {/* Status Feedback */}
        {statusMessage.text && (
          <div
            role="status"
            className={`p-3.5 rounded-xl border text-xs leading-relaxed ${
              statusMessage.type === 'success'
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
            }`}
          >
            {statusMessage.text}
          </div>
        )}

        {/* Auth Session Section */}
        {authChecking ? (
          <div className="text-xs font-label-code text-[#9c978f] py-4">
            Checking Firebase Auth state...
          </div>
        ) : user ? (
          <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-label-code text-emerald-400 uppercase tracking-wider">
                Authenticated
              </span>
              <button
                type="button"
                onClick={handleSignOut}
                disabled={isAuthLoading || isWriting || isReading}
                className="px-3 py-1.5 rounded-lg text-xs font-medium text-rose-300 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 transition-colors disabled:opacity-50"
              >
                {isAuthLoading ? 'Signing out...' : 'Sign Out'}
              </button>
            </div>
            <div className="text-xs flex flex-col gap-1 font-label-code">
              <div>
                <span className="text-[#9c978f]">Email: </span>
                <span className="text-white">{user.email}</span>
              </div>
              <div className="break-all">
                <span className="text-[#9c978f]">UID: </span>
                <span className="text-[#e5b974]">{user.uid}</span>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSignIn} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="firebase-test-email"
                className="text-xs font-label-code text-[#9c978f] uppercase tracking-wider"
              >
                Email
              </label>
              <input
                id="firebase-test-email"
                type="email"
                autoComplete="email"
                required
                disabled={isAuthLoading}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@example.com"
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#08080a] border border-white/10 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#e5b974]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="firebase-test-password"
                className="text-xs font-label-code text-[#9c978f] uppercase tracking-wider"
              >
                Password
              </label>
              <input
                id="firebase-test-password"
                type="password"
                autoComplete="current-password"
                required
                disabled={isAuthLoading}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#08080a] border border-white/10 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#e5b974]"
              />
            </div>

            <button
              type="submit"
              disabled={isAuthLoading}
              className="w-full py-2.5 px-4 rounded-lg bg-[#e5e0d8] text-[#141313] font-display font-semibold text-sm hover:bg-white transition-colors disabled:opacity-50"
            >
              {isAuthLoading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>
        )}

        {/* RTDB Read / Write Actions */}
        <div className="flex flex-col gap-3 pt-2 border-t border-white/10">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={handleWriteTestData}
              disabled={!user || isWriting || isReading || isAuthLoading}
              className="py-2.5 px-4 rounded-lg text-xs font-medium bg-[#e5b974]/15 text-[#e5b974] hover:bg-[#e5b974]/25 border border-[#e5b974]/30 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {isWriting ? 'Writing...' : 'Write Test Data'}
            </button>

            <button
              type="button"
              onClick={handleReadTestData}
              disabled={!user || isReading || isWriting || isAuthLoading}
              className="py-2.5 px-4 rounded-lg text-xs font-medium bg-cyan-500/15 text-cyan-300 hover:bg-cyan-500/25 border border-cyan-500/30 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {isReading ? 'Reading...' : 'Read Test Data'}
            </button>
          </div>

          <button
            type="button"
            onClick={handleVerifyBackendToken}
            disabled={isVerifyingBackend || isAuthLoading}
            className="w-full py-2.5 px-4 rounded-lg text-xs font-medium bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25 border border-emerald-500/30 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {isVerifyingBackend ? 'Verifying Backend Token...' : 'Verify Backend Token'}
          </button>

          {backendVerifyResult && (
            <div className="flex flex-col gap-1.5 mt-1">
              <span className="text-[11px] font-label-code text-[#9c978f] uppercase tracking-wider">
                Backend Verification Result (HTTP {backendVerifyResult.status})
              </span>
              <pre
                className={`p-3.5 rounded-xl bg-[#08080a] border border-white/10 text-xs font-label-code overflow-x-auto ${
                  backendVerifyResult.ok ? 'text-emerald-300' : 'text-rose-300'
                }`}
              >
                {JSON.stringify(
                  backendVerifyResult.data || { message: backendVerifyResult.message },
                  null,
                  2
                )}
              </pre>
            </div>
          )}

          {readResult !== null && (
            <div className="flex flex-col gap-1.5 mt-1">
              <span className="text-[11px] font-label-code text-[#9c978f] uppercase tracking-wider">
                Retrieved Data from /{TEST_DATA_PATH}
              </span>
              <pre className="p-3.5 rounded-xl bg-[#08080a] border border-white/10 text-xs font-label-code text-emerald-300 overflow-x-auto">
                {JSON.stringify(readResult, null, 2)}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
