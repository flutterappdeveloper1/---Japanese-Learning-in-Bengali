import React from 'react';
import { useAuth } from '../context/AuthContext';
import {
  BookOpen,
  Volume2,
  GraduationCap,
  Sparkles,
  Layers,
  Hash,
  MessageSquareQuote,
  HelpCircle,
  Award,
  User as UserIcon,
  LogIn,
  LogOut,
  Crown,
  ShieldCheck,
  Bell,
} from 'lucide-react';

export type TabType =
  | 'plan'
  | 'alphabets'
  | 'words'
  | 'numbers'
  | 'sentences'
  | 'aitutor'
  | 'quiz';

interface NavbarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab }) => {
  const {
    currentUser,
    isAdmin,
    isPro,
    userPlan,
    pendingRequestsList,
    logout,
    openAuthModal,
    openSubscriptionModal,
    openAdminModal,
  } = useAuth();

  const pendingCount = pendingRequestsList.filter((r) => r.status === 'pending').length;

  const navItems: { id: TabType; labelBn: string; icon: React.ReactNode; badge?: string; emoji?: string }[] = [
    {
      id: 'plan',
      labelBn: 'শিক্ষা প্ল্যান ও গাইড',
      emoji: '🗺️',
      icon: <BookOpen className="w-4 h-4 text-indigo-600" />,
    },
    {
      id: 'alphabets',
      labelBn: 'বর্ণমালা (Hiragana & Katakana)',
      emoji: 'あ',
      icon: <Layers className="w-4 h-4 text-pink-600" />,
    },
    {
      id: 'words',
      labelBn: 'ভোকাবুলারি (N5 Vocabulary)',
      emoji: '📚',
      icon: <GraduationCap className="w-4 h-4 text-emerald-600" />,
    },
    {
      id: 'numbers',
      labelBn: 'সংখ্যা ও গণনা (Numbers)',
      emoji: '🔢',
      icon: <Hash className="w-4 h-4 text-amber-600" />,
    },
    {
      id: 'sentences',
      labelBn: 'দৈনন্দিন বাক্য (Sentences)',
      emoji: '💬',
      icon: <MessageSquareQuote className="w-4 h-4 text-purple-600" />,
    },
    {
      id: 'quiz',
      labelBn: 'JLPT N5 কুইজ ও পরীক্ষা',
      emoji: '📝',
      icon: <HelpCircle className="w-4 h-4 text-red-600" />,
      badge: 'PRO',
    },
    {
      id: 'aitutor',
      labelBn: 'Gemini AI সেনসেই',
      emoji: '🤖',
      icon: <Sparkles className="w-4 h-4 text-yellow-500" />,
      badge: 'AI PRO',
    },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b-4 border-yellow-300 shadow-sm text-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 py-2">
          {/* Brand Logo */}
          <div
            onClick={() => setActiveTab('plan')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-12 h-12 rounded-full bg-red-500 flex items-center justify-center text-white font-black text-2xl shadow-lg shadow-red-200 group-hover:scale-105 transition-transform">
              あ
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-black text-indigo-950 tracking-tight">
                  নিহঙ্গ শিখি (Nihongo Shikhi)
                </h1>
                <span className="bg-yellow-200 text-yellow-900 font-extrabold text-[10px] px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                  বাংলা মাধ্যম
                </span>
              </div>
              <p className="text-xs font-bold text-stone-500 uppercase tracking-widest">
                জাপানি ভাষা শিক্ষার সহজ মাধ্যম • অডিও ও এআই সহ
              </p>
            </div>
          </div>

          {/* Quick Stats & User Profile / Subscription / Login Button */}
          <div className="flex items-center gap-2.5">
            {/* Admin Approval Notification Button */}
            {isAdmin && (
              <button
                onClick={openAdminModal}
                className="relative px-3.5 py-1.5 rounded-2xl bg-purple-950 text-yellow-300 border-2 border-yellow-400 text-xs font-black transition-all flex items-center gap-1.5 shadow-md hover:bg-purple-900"
                title="এডমিন পেমেন্ট এপ্রুভাল প্যানেল"
              >
                <ShieldCheck className="w-4 h-4 text-yellow-300 shrink-0" />
                <span className="hidden sm:inline">পেমেন্ট নোটিফিকেশন</span>
                {pendingCount > 0 ? (
                  <span className="px-2 py-0.5 rounded-full bg-red-600 text-white text-[10px] font-black animate-bounce shadow-md">
                    {pendingCount}
                  </span>
                ) : (
                  <span className="px-2 py-0.5 rounded-full bg-purple-800 text-yellow-200 text-[9px] font-bold">
                    0
                  </span>
                )}
              </button>
            )}

            {/* Pro / Subscription Button */}
            <button
              onClick={openSubscriptionModal}
              className={`px-3.5 py-1.5 rounded-2xl border-2 text-xs font-black transition-all flex items-center gap-1.5 shadow-sm ${
                isAdmin
                  ? 'bg-gradient-to-r from-purple-900 to-indigo-950 text-yellow-300 border-yellow-400'
                  : isPro
                  ? 'bg-emerald-600 text-white border-emerald-400'
                  : 'bg-yellow-400 text-indigo-950 border-yellow-300 hover:bg-yellow-300 animate-pulse'
              }`}
            >
              <Crown className="w-4 h-4 text-yellow-300 fill-yellow-300" />
              <span>
                {isAdmin ? 'অ্যাডমিন VIP' : isPro ? `প্রো (${userPlan})` : 'সাবস্ক্রাইব প্রো'}
              </span>
            </button>

            <div className="hidden lg:flex items-center gap-2 bg-indigo-50 border-2 border-indigo-100 px-3.5 py-1.5 rounded-2xl">
              <span className="text-base">🔥</span>
              <div className="flex flex-col">
                <span className="text-[9px] font-bold text-indigo-500 uppercase tracking-wider">আপনার লেভেল</span>
                <span className="text-xs font-black text-indigo-950">
                  {isAdmin ? 'অ্যাডমিন মডারেটর' : isPro ? 'JLPT N5 প্রাকটিস প্রো' : 'শিক্ষানবিশ'}
                </span>
              </div>
            </div>

            {currentUser ? (
              <div className="flex items-center gap-2 bg-yellow-50 border-2 border-yellow-300 pl-2 pr-3 py-1 rounded-2xl">
                {currentUser.photoURL ? (
                  <img
                    src={currentUser.photoURL}
                    alt={currentUser.displayName || 'User'}
                    className="w-8 h-8 rounded-full border border-indigo-900 object-cover"
                  />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-indigo-950 text-yellow-300 font-black flex items-center justify-center text-sm">
                    {currentUser.displayName ? currentUser.displayName[0].toUpperCase() : <UserIcon className="w-4 h-4" />}
                  </div>
                )}
                <div className="hidden sm:flex flex-col">
                  <span className="text-xs font-black text-stone-900 truncate max-w-[120px] flex items-center gap-1">
                    {currentUser.displayName || 'জাপানি শিক্ষার্থী'}
                    {isAdmin && <ShieldCheck className="w-3.5 h-3.5 text-indigo-600" />}
                  </span>
                  <span className="text-[9px] font-bold text-stone-500 truncate max-w-[120px]">
                    {currentUser.email || currentUser.phoneNumber}
                  </span>
                </div>
                <button
                  onClick={() => logout()}
                  title="লগআউট করুন"
                  className="p-1.5 ml-1 rounded-xl bg-red-100 text-red-700 hover:bg-red-600 hover:text-white transition-all text-xs font-bold flex items-center gap-1"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span className="hidden md:inline">লগআউট</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => openAuthModal('login')}
                  className="px-4 py-2 bg-indigo-950 text-yellow-300 hover:bg-indigo-900 rounded-2xl text-xs font-black transition-all shadow-md shadow-indigo-950/20 flex items-center gap-2 border-2 border-yellow-300"
                >
                  <LogIn className="w-4 h-4" />
                  <span>সাইন ইন / লগইন</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Scrollable Navigation Tabs */}
        <div className="flex items-center space-x-2 overflow-x-auto py-2.5 no-scrollbar border-t border-stone-100 text-sm">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-2xl font-black transition-all whitespace-nowrap text-xs border-2 ${
                  isActive
                    ? 'bg-indigo-950 text-yellow-300 border-yellow-300 shadow-md shadow-indigo-950/20 scale-[1.02]'
                    : 'bg-stone-50/80 text-stone-700 border-stone-200/80 hover:bg-stone-100 hover:border-stone-300'
                }`}
              >
                <span className="text-sm">{item.emoji}</span>
                <span>{item.labelBn}</span>
                {item.badge && (
                  <span
                    className={`text-[9px] px-2 py-0.5 rounded-full font-black ${
                      isActive
                        ? 'bg-yellow-400 text-indigo-950'
                        : 'bg-indigo-900 text-yellow-300'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
