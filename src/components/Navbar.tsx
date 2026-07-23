import React from 'react';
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
  const navItems: { id: TabType; labelBn: string; icon: React.ReactNode; badge?: string; emoji?: string }[] = [
    {
      id: 'plan',
      labelBn: 'পরিকল্পনা ও নির্দেশিকা',
      icon: <HelpCircle className="w-4 h-4 text-indigo-600" />,
      emoji: '💡',
    },
    {
      id: 'alphabets',
      labelBn: 'বর্ণমালা (৯২ হরফ)',
      icon: <Layers className="w-4 h-4 text-orange-600" />,
      emoji: '🔤',
    },
    {
      id: 'words',
      labelBn: 'শব্দ গঠন (২-৫ অক্ষর)',
      icon: <BookOpen className="w-4 h-4 text-blue-600" />,
      emoji: '📖',
    },
    {
      id: 'numbers',
      labelBn: 'গণনা ও সংখ্যা (১-১০০)',
      icon: <Hash className="w-4 h-4 text-green-600" />,
      emoji: '🔢',
    },
    {
      id: 'sentences',
      labelBn: 'বাক্য ল্যাব (৭ বিষয়)',
      icon: <MessageSquareQuote className="w-4 h-4 text-purple-600" />,
      emoji: '💬',
    },
    {
      id: 'aitutor',
      labelBn: 'AI শিক্ষক (Sensei)',
      icon: <Sparkles className="w-4 h-4 text-amber-500" />,
      badge: 'Gemini AI',
      emoji: '🤖',
    },
    {
      id: 'quiz',
      labelBn: 'কুইজ ও টেস্ট',
      icon: <Award className="w-4 h-4 text-emerald-600" />,
      emoji: '🏆',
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

          {/* Quick Stats / Audio Status Pill */}
          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-center gap-2 bg-indigo-50 border-2 border-indigo-100 px-4 py-2 rounded-2xl">
              <span className="text-lg">🔥</span>
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-wider">আপনার লেভেল</span>
                <span className="text-xs font-black text-indigo-950">শিক্ষানবিশ (Level 1)</span>
              </div>
            </div>

            <div className="flex items-center gap-2 px-3 py-2 rounded-2xl bg-red-50 border-2 border-red-100 text-xs text-red-700 font-bold">
              <Volume2 className="w-4 h-4 text-red-500 animate-pulse" />
              <span>জাপানি ভয়েস অডিও প্রস্তুত</span>
            </div>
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
                className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold whitespace-nowrap transition-all border-2 ${
                  isActive
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-200'
                    : 'bg-white hover:bg-indigo-50 text-indigo-950 border-indigo-100'
                }`}
              >
                <span>{item.emoji}</span>
                <span>{item.labelBn}</span>
                {item.badge && (
                  <span className="bg-amber-400 text-amber-950 font-black text-[9px] px-2 py-0.5 rounded-full uppercase">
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
