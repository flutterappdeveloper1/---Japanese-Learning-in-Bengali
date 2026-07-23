import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  X,
  Mail,
  Lock,
  User as UserIcon,
  Eye,
  EyeOff,
  LogIn,
  UserPlus,
  AlertCircle,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';

export const AuthModal: React.FC = () => {
  const {
    isAuthModalOpen,
    closeAuthModal,
    authModalMode,
    setAuthModalMode,
    loginWithEmail,
    signupWithEmail,
    loginWithGoogle,
  } = useAuth();

  // Email/Password state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Reset internal states when modal closes or mode changes
  useEffect(() => {
    setErrorMsg('');
    setSuccessMsg('');
  }, [authModalMode, isAuthModalOpen]);

  if (!isAuthModalOpen) return null;

  const handleTranslateError = (code: string, rawMessage: string) => {
    if (code.includes('invalid-credential') || code.includes('wrong-password') || code.includes('user-not-found')) {
      return 'ইমেইল অথবা পাসওয়ার্ড সঠিক নয়। দয়া করে সঠিক তথ্য দিন।';
    }
    if (code.includes('email-already-in-use')) {
      return 'এই ইমেইলটি দিয়ে ইতোমধ্যেই একাউন্ট খোলা রয়েছে। লগইন করার চেষ্টা করুন।';
    }
    if (code.includes('weak-password')) {
      return 'পাসওয়ার্ড অত্যন্ত দুর্বল। অন্তত ৬ অক্ষরের শক্তিশালী পাসওয়ার্ড দিন।';
    }
    if (code.includes('invalid-email')) {
      return 'সঠিক ইমেইল এড্রেস প্রদান করুন।';
    }
    if (code.includes('popup-closed-by-user')) {
      return 'পপআপ উইন্ডোটি বন্ধ করা হয়েছে। আবার চেষ্টা করুন।';
    }
    if (code.includes('too-many-requests')) {
      return 'অতিরিক্ত চেষ্টা করা হয়েছে। কিছুক্ষণ পর আবার চেষ্টা করুন।';
    }
    return rawMessage || 'একটি সমস্যা দেখা দিয়েছে। আবার চেষ্টা করুন।';
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!email || !password) {
      setErrorMsg('দয়া করে ইমেইল এবং পাসওয়ার্ড উভয়ই ইনপুট দিন।');
      return;
    }

    if (authModalMode === 'signup' && !name.trim()) {
      setErrorMsg('দয়া করে আপনার পূর্ণ নাম লিখুন।');
      return;
    }

    if (password.length < 6) {
      setErrorMsg('পাসওয়ার্ড অন্তত ৬ অক্ষরের হতে হবে।');
      return;
    }

    setLoading(true);

    try {
      if (authModalMode === 'signup') {
        await signupWithEmail(name.trim(), email.trim(), password);
        setSuccessMsg('আপনার একাউন্ট সফলভাবে তৈরি হয়েছে!');
        setTimeout(() => {
          closeAuthModal();
        }, 1200);
      } else {
        await loginWithEmail(email.trim(), password);
        setSuccessMsg('সফলভাবে লগইন হয়েছে!');
        setTimeout(() => {
          closeAuthModal();
        }, 1200);
      }
    } catch (err: any) {
      console.error('Auth error:', err);
      const translated = handleTranslateError(err.code || '', err.message || '');
      setErrorMsg(translated);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setErrorMsg('');
    setSuccessMsg('');
    setLoading(true);
    try {
      await loginWithGoogle();
      setSuccessMsg('গুগল একাউন্ট দিয়ে সফলভাবে প্রবেশ করেছেন!');
      setTimeout(() => {
        closeAuthModal();
      }, 1000);
    } catch (err: any) {
      console.error('Google auth error:', err);
      const translated = handleTranslateError(err.code || '', err.message || '');
      setErrorMsg(translated);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-md bg-white border-4 border-yellow-300 rounded-3xl shadow-2xl overflow-hidden text-stone-900">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-950 via-indigo-900 to-purple-900 p-6 text-white relative">
          <button
            onClick={closeAuthModal}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            title="বন্ধ করুন"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-yellow-400 text-indigo-950 font-black flex items-center justify-center text-xl shadow-md">
              あ
            </div>
            <div>
              <h2 className="text-xl font-black text-white flex items-center gap-2">
                নিহঙ্গ শিখি একাউন্ট
                <Sparkles className="w-4 h-4 text-yellow-300" />
              </h2>
              <p className="text-xs text-indigo-200">
                {authModalMode === 'login'
                  ? 'আপনার একাউন্টে প্রবেশ করুন'
                  : 'নতুন একাউন্ট তৈরি করুন'}
              </p>
            </div>
          </div>

          {/* Mode Switcher Tabs (Login & Signup only) */}
          <div className="grid grid-cols-2 gap-1.5 mt-6 p-1 bg-indigo-950/60 rounded-2xl border border-indigo-700/50 text-xs">
            <button
              type="button"
              onClick={() => setAuthModalMode('login')}
              className={`py-2 rounded-xl font-black transition-all flex items-center justify-center gap-1.5 ${
                authModalMode === 'login'
                  ? 'bg-yellow-400 text-indigo-950 shadow-md'
                  : 'text-indigo-200 hover:text-white'
              }`}
            >
              <LogIn className="w-4 h-4" />
              <span>লগইন</span>
            </button>

            <button
              type="button"
              onClick={() => setAuthModalMode('signup')}
              className={`py-2 rounded-xl font-black transition-all flex items-center justify-center gap-1.5 ${
                authModalMode === 'signup'
                  ? 'bg-yellow-400 text-indigo-950 shadow-md'
                  : 'text-indigo-200 hover:text-white'
              }`}
            >
              <UserPlus className="w-4 h-4" />
              <span>সাইন আপ</span>
            </button>
          </div>
        </div>

        {/* Form Body */}
        <div className="p-6 space-y-4">
          {errorMsg && (
            <div className="p-3.5 rounded-2xl bg-red-50 border-2 border-red-200 text-red-700 text-xs font-bold flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="p-3.5 rounded-2xl bg-emerald-50 border-2 border-emerald-200 text-emerald-800 text-xs font-bold flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* Quick Google Auth Option */}
          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={loading}
            className="w-full py-3 px-4 bg-white border-2 border-stone-200 rounded-2xl font-black text-xs text-stone-700 hover:bg-stone-50 hover:border-stone-300 transition-all flex items-center justify-center gap-3 shadow-sm disabled:opacity-50"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            <span>গুগল দিয়ে প্রবেশ করুন (Google Sign In)</span>
          </button>

          <div className="relative flex items-center justify-center my-2">
            <div className="border-t border-stone-200 w-full"></div>
            <span className="bg-white px-3 text-[11px] font-black text-stone-400 uppercase tracking-widest absolute">
              অথবা ইমেইল দিয়ে
            </span>
          </div>

          {/* EMAIL / PASSWORD FORM */}
          <form onSubmit={handleEmailSubmit} className="space-y-3.5">
            {authModalMode === 'signup' && (
              <div>
                <label className="block text-xs font-black text-stone-700 mb-1">
                  আপনার নাম (Full Name)
                </label>
                <div className="relative">
                  <UserIcon className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
                  <input
                    type="text"
                    required
                    placeholder="যেমন: আহমদ শরিফ"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 text-xs rounded-2xl border-2 border-stone-200 focus:border-indigo-600 focus:outline-none font-semibold text-stone-900 bg-stone-50/50"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-black text-stone-700 mb-1">
                ইমেইল ঠিকানা (Email Address)
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
                <input
                  type="email"
                  required
                  placeholder="example@mail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 text-xs rounded-2xl border-2 border-stone-200 focus:border-indigo-600 focus:outline-none font-semibold text-stone-900 bg-stone-50/50"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-black text-stone-700 mb-1">
                পাসওয়ার্ড (Password)
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="অন্তত ৬ অক্ষরের পাসওয়ার্ড"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-2.5 text-xs rounded-2xl border-2 border-stone-200 focus:border-indigo-600 focus:outline-none font-semibold text-stone-900 bg-stone-50/50"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 px-4 bg-indigo-950 text-yellow-300 rounded-2xl font-black text-xs hover:bg-indigo-900 transition-all shadow-md shadow-indigo-900/20 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <span>অপেক্ষা করুন...</span>
              ) : authModalMode === 'login' ? (
                <>
                  <LogIn className="w-4 h-4" />
                  <span>লগইন করুন</span>
                </>
              ) : (
                <>
                  <UserPlus className="w-4 h-4" />
                  <span>সাইন আপ করুন</span>
                </>
              )}
            </button>
          </form>

          <p className="text-[11px] text-center text-stone-500 font-medium">
            সাইন ইন করার মাধ্যমে আপনি আমাদের শর্তাবলী ও গোপনীয়তা নীতি মেনে নিচ্ছেন।
          </p>
        </div>
      </div>
    </div>
  );
};
