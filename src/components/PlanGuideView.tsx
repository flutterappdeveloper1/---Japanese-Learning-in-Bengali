import React from 'react';
import { JAPANESE_PLAN_GUIDE } from '../data/planGuide';
import { TabType } from './Navbar';
import { speakJapanese } from '../utils/audio';
import {
  HelpCircle,
  CheckCircle2,
  Volume2,
  ArrowRight,
  BookOpen,
  Sparkles,
  Zap,
  Info,
} from 'lucide-react';

interface PlanGuideViewProps {
  setActiveTab: (tab: TabType) => void;
}

export const PlanGuideView: React.FC<PlanGuideViewProps> = ({ setActiveTab }) => {
  return (
    <div className="space-y-8 max-w-5xl mx-auto px-4 py-6">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-900 via-indigo-800 to-purple-900 border-4 border-indigo-100 p-8 sm:p-10 text-white shadow-xl">
        <div className="absolute top-0 right-0 w-72 h-72 bg-yellow-400/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 space-y-4">
          <div className="inline-flex items-center gap-2 bg-yellow-300 text-yellow-950 font-black px-3.5 py-1 rounded-full text-xs uppercase tracking-wider">
            <CheckCircle2 className="w-4 h-4 text-yellow-950" />
            <span>সঠিক পরিকল্পনা ও রোডম্যাপ</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black text-white leading-tight">
            {JAPANESE_PLAN_GUIDE.appTitle}
          </h1>

          <p className="text-indigo-100 text-sm sm:text-base leading-relaxed max-w-3xl font-medium">
            {JAPANESE_PLAN_GUIDE.summaryText}
          </p>

          <div className="pt-3 flex flex-wrap gap-3">
            <button
              onClick={() => setActiveTab('alphabets')}
              className="px-6 py-3.5 rounded-2xl bg-indigo-500 hover:bg-indigo-400 text-white font-black text-xs sm:text-sm flex items-center gap-2 transition-all shadow-lg shadow-indigo-950/40"
            >
              <span>বর্ণমালা শেখা শুরু করুন (৯২ হরফ)</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => setActiveTab('aitutor')}
              className="px-6 py-3.5 rounded-2xl bg-white hover:bg-yellow-50 text-indigo-950 font-black text-xs sm:text-sm flex items-center gap-2 transition-all shadow-md"
            >
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>এআই শিক্ষককে প্রশ্ন করুন</span>
            </button>
          </div>
        </div>
      </div>

      {/* Answers & Fixes to User Questions Section */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-red-500 text-white font-black flex items-center justify-center text-xl shadow-md">
            ?
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-indigo-950">
              বিষয়ভিত্তিক প্রশ্নের উত্তর ও বাংলা vs জাপানি তুলনা
            </h2>
            <p className="text-xs font-bold text-stone-500 uppercase tracking-widest">
              জাপানি ভাষা গঠন সহজ করার পূর্ণাঙ্গ নির্দেশিকা
            </p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-1">
          {JAPANESE_PLAN_GUIDE.qaSection.map((item, idx) => (
            <div
              key={idx}
              className="bg-white border-2 border-indigo-100 hover:border-indigo-300 rounded-3xl p-6 shadow-sm space-y-3 transition-all"
            >
              <div className="flex items-start gap-3">
                <span className="w-8 h-8 rounded-xl bg-indigo-600 text-white font-black flex items-center justify-center text-xs flex-shrink-0 shadow-sm">
                  Q{idx + 1}
                </span>
                <h3 className="font-black text-indigo-950 text-lg">
                  {item.q}
                </h3>
              </div>
              <div className="pl-11 text-stone-700 text-sm whitespace-pre-line leading-relaxed border-l-4 border-indigo-200 pl-4 font-medium">
                {item.a}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mind Map Overview & Special Rules */}
      <div className="bg-gradient-to-br from-indigo-900 via-purple-900 to-stone-900 rounded-3xl p-6 sm:p-8 text-white space-y-6 shadow-xl border-2 border-indigo-200">
        <div className="flex items-center gap-3 border-b border-indigo-700/60 pb-4">
          <span className="text-3xl">🗺️</span>
          <div>
            <span className="text-xs font-black text-amber-400 uppercase tracking-widest">মাইন্ডম্যাপ সমন্বয় নির্দেশিকা</span>
            <h2 className="text-xl sm:text-2xl font-black text-white">উচ্চারণ নিয়ম ও আত্মপরিচয় (Pronunciation Rules & Jikoshoukai)</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Pronunciation Rules */}
          <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-5 space-y-3">
            <h3 className="text-amber-300 font-black text-base flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-400" />
              <span>উচ্চারণ ও বানানের ৩টি বিশেষ নিয়ম</span>
            </h3>
            <ul className="text-xs text-indigo-100 space-y-2 leading-relaxed">
              <li className="bg-black/20 p-2.5 rounded-xl border border-white/5">
                <strong className="text-white">১. ছোট 'っ' (Small Tsu / Double Consonant):</strong> পরে কোনো ব্যঞ্জনবর্ণ থাকলে উচ্চারণ দ্বিত্ব হয়। যেমন: きっと (Kitto = নিশ্চয়ই), がっこう (Gakkou = স্কুল)।
              </li>
              <li className="bg-black/20 p-2.5 rounded-xl border border-white/5">
                <strong className="text-white">২. -desu / -masu এর উ-ধ্বনি (Light 'u'):</strong> です (Desu) ও ます (Masu) এর শেষে 'u' সাইলেন্ট বা খুব হালকা শুনা যায় (যেমন: ডেস, মাস)।
              </li>
              <li className="bg-black/20 p-2.5 rounded-xl border border-white/5">
                <strong className="text-white">৩. 'ん' (N sound) এর পরিবর্তন:</strong> p, b, m উচ্চারণের আগে 'ん' ধ্বনি 'm' এর মতো শোনায় (যেমন: しんぶん &rarr; Shimbun)।
              </li>
            </ul>
          </div>

          {/* Self Introduction (Jikoshoukai) */}
          <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-5 space-y-3">
            <h3 className="text-emerald-300 font-black text-base flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span>আত্মপরিচয় (Self-Intro / Jikoshoukai - 自己紹介)</span>
            </h3>
            <div className="text-xs text-indigo-100 space-y-2 leading-relaxed">
              <div className="bg-black/20 p-2 rounded-xl border border-white/5 flex items-center justify-between">
                <div>
                  <span className="font-jp text-white text-sm font-bold">初めまして (Hajimemashite)</span>
                  <p className="text-[11px] text-indigo-200">প্রথমবার দেখা হয়ে ভালো লাগলো</p>
                </div>
                <button onClick={() => speakJapanese('初めまして')} className="bg-emerald-500 hover:bg-emerald-400 text-white p-2 rounded-lg font-bold text-[10px]">
                  🔊
                </button>
              </div>

              <div className="bg-black/20 p-2 rounded-xl border border-white/5 flex items-center justify-between">
                <div>
                  <span className="font-jp text-white text-sm font-bold">私は [নাম] です (Watashi wa... desu)</span>
                  <p className="text-[11px] text-indigo-200">আমার নাম [নাম]</p>
                </div>
                <button onClick={() => speakJapanese('私はラヒムです')} className="bg-emerald-500 hover:bg-emerald-400 text-white p-2 rounded-lg font-bold text-[10px]">
                  🔊
                </button>
              </div>

              <div className="bg-black/20 p-2 rounded-xl border border-white/5 flex items-center justify-between">
                <div>
                  <span className="font-jp text-white text-sm font-bold">バングラデシュから 来ました</span>
                  <p className="text-[11px] text-indigo-200">বাংলাদেশ থেকে এসেছি (Banguradeshu kara kimashita)</p>
                </div>
                <button onClick={() => speakJapanese('バングラデシュから来ました')} className="bg-emerald-500 hover:bg-emerald-400 text-white p-2 rounded-lg font-bold text-[10px]">
                  🔊
                </button>
              </div>

              <div className="bg-black/20 p-2 rounded-xl border border-white/5 flex items-center justify-between">
                <div>
                  <span className="font-jp text-white text-sm font-bold">よろしくお願いします (Yoroshiku...)</span>
                  <p className="text-[11px] text-indigo-200">আপনার সহযোগিতা কামনা করছি</p>
                </div>
                <button onClick={() => speakJapanese('よろしくお願いします')} className="bg-emerald-500 hover:bg-emerald-400 text-white p-2 rounded-lg font-bold text-[10px]">
                  🔊
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Audio Tester */}
      <div className="bg-amber-50 border-2 border-amber-200 rounded-3xl p-6 sm:p-8 space-y-4 shadow-sm">
        <div className="flex items-center gap-3">
          <span className="text-2xl">🔊</span>
          <div className="flex flex-col">
            <span className="text-xs font-bold text-amber-700 uppercase tracking-wider">সাউন্ড সিস্টেমের নমুনা পরীক্ষা</span>
            <h3 className="text-lg font-black text-amber-950">জাপানি ভয়েস অডিও টেস্ট করুন</h3>
          </div>
        </div>
        <p className="text-xs sm:text-sm text-stone-700 font-medium">
          নিচের বোতামগুলোতে ক্লিক করে দেখুন। অ্যাপটি যেকোনো বর্ণ, শব্দ ও বাক্যের নির্ভুল জাপানি উচ্চারণ করে শোনাবে:
        </p>
        <div className="flex flex-wrap gap-2.5 pt-1">
          <button
            onClick={() => speakJapanese('あ (A)')}
            className="px-4 py-2.5 rounded-2xl bg-white border-2 border-amber-300 text-xs font-bold text-stone-800 flex items-center gap-2 hover:bg-amber-100 transition-colors shadow-sm"
          >
            <Volume2 className="w-4 h-4 text-red-500" />
            <span>বর্ণ: あ (A)</span>
          </button>
          <button
            onClick={() => speakJapanese('本 [ほん] (Hon)')}
            className="px-4 py-2.5 rounded-2xl bg-white border-2 border-amber-300 text-xs font-bold text-stone-800 flex items-center gap-2 hover:bg-amber-100 transition-colors shadow-sm"
          >
            <Volume2 className="w-4 h-4 text-red-500" />
            <span>২-অক্ষরের শব্দ: 本 (Hon = বই)</span>
          </button>
          <button
            onClick={() => speakJapanese('こんにちは (Konnichiwa)')}
            className="px-4 py-2.5 rounded-2xl bg-white border-2 border-amber-300 text-xs font-bold text-stone-800 flex items-center gap-2 hover:bg-amber-100 transition-colors shadow-sm"
          >
            <Volume2 className="w-4 h-4 text-red-500" />
            <span>বাক্য: こんにちは (কেমন আছেন)</span>
          </button>
        </div>
      </div>

      {/* Structured Roadmap Steps */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-orange-500 text-white font-black flex items-center justify-center text-xl shadow-md">
            🚀
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-indigo-950">
              শেখার সম্পূর্ণ রোডম্যাপ ও ধাপসমূহ (Step-by-Step Learning)
            </h2>
            <p className="text-xs font-bold text-stone-500 uppercase tracking-widest">
              ধাপ অনুযায়ী নিখুঁত জাপানি ভাষা চর্চা
            </p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {JAPANESE_PLAN_GUIDE.roadmapSteps.map((step) => (
            <div
              key={step.stepNum}
              className="bg-white border-2 border-indigo-100 hover:border-indigo-400 rounded-3xl p-6 shadow-sm space-y-4 flex flex-col justify-between transition-all"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-indigo-900 bg-indigo-100 px-3 py-1 rounded-full uppercase tracking-wider">
                    ধাপ {step.stepNum}
                  </span>
                  <span className="text-xs font-jp font-bold text-indigo-400">
                    {step.jpConcept}
                  </span>
                </div>
                <h3 className="font-black text-indigo-950 text-base">
                  {step.titleBn}
                </h3>
                <p className="text-xs text-stone-600 leading-relaxed font-medium">
                  {step.descBn}
                </p>
              </div>

              <div className="pt-3 border-t border-indigo-50">
                <button
                  onClick={() => {
                    if (step.stepNum === 1) setActiveTab('alphabets');
                    else if (step.stepNum === 2) setActiveTab('words');
                    else if (step.stepNum === 3) setActiveTab('numbers');
                    else if (step.stepNum === 4) setActiveTab('sentences');
                    else setActiveTab('aitutor');
                  }}
                  className="w-full py-2.5 rounded-xl bg-indigo-50 hover:bg-indigo-600 text-indigo-900 hover:text-white font-black text-xs flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>মডিউলে যান</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
