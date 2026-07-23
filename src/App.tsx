import React, { useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import { AuthModal } from './components/AuthModal';
import { SubscriptionModal } from './components/SubscriptionModal';
import { AdminRequestsModal } from './components/AdminRequestsModal';
import { Navbar, TabType } from './components/Navbar';
import { PlanGuideView } from './components/PlanGuideView';
import { AlphabetView } from './components/AlphabetView';
import { WordBuildingView } from './components/WordBuildingView';
import { NumberView } from './components/NumberView';
import { SentenceLabView } from './components/SentenceLabView';
import { AiTutorView } from './components/AiTutorView';
import { QuizPracticeView } from './components/QuizPracticeView';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('plan');

  return (
    <AuthProvider>
      <div className="min-h-screen bg-yellow-50/60 text-stone-900 flex flex-col font-sans selection:bg-indigo-600 selection:text-white">
        {/* Top Header & Navbar */}
        <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* Modals */}
        <AuthModal />
        <SubscriptionModal />
        <AdminRequestsModal />

        {/* Main Tab Content Area */}
        <main className="flex-1 pb-16 pt-4">
          {activeTab === 'plan' && <PlanGuideView setActiveTab={setActiveTab} />}
          {activeTab === 'alphabets' && <AlphabetView />}
          {activeTab === 'words' && <WordBuildingView />}
          {activeTab === 'numbers' && <NumberView />}
          {activeTab === 'sentences' && <SentenceLabView />}
          {activeTab === 'aitutor' && <AiTutorView />}
          {activeTab === 'quiz' && <QuizPracticeView />}
        </main>

        {/* Footer */}
        <footer className="bg-indigo-950 text-indigo-200 text-xs py-8 border-t-4 border-yellow-300 text-center shadow-inner">
          <div className="max-w-7xl mx-auto px-4 space-y-2">
            <div className="flex items-center justify-center gap-2 text-sm font-black text-white">
              <span className="text-xl">🇯🇵</span>
              <span>নিহঙ্গ শিখি (Nihongo Shikhi) — সহজ জাপানি ভাষা শিক্ষা</span>
            </div>
            <p className="text-indigo-300 font-medium">
              হিরাগানা • কাটাকানা • শব্দ গঠন • গণনা ১-১০০ • ব্যাকরণ ও বাক্য ল্যাব • Gemini AI Sensei
            </p>
            <p className="text-[11px] text-indigo-400/80 uppercase tracking-widest font-bold">
              Vibrant Japanese Learning Engine for Bengali Speakers
            </p>
          </div>
        </footer>
      </div>
    </AuthProvider>
  );
}
