import React, { useState } from 'react';
import { SENTENCES_DATABASE } from '../data/sentences';
import { SentenceCategory, SentenceItem, JlptLevel } from '../types';
import { speakJapanese } from '../utils/audio';
import {
  Volume2,
  MessageSquareQuote,
  Search,
  ChevronDown,
  ChevronUp,
  Home,
  Building,
  HardHat,
  FolderGit2,
  GraduationCap,
  Sparkles,
  Plane,
  ShoppingBag,
  Utensils,
  HeartPulse,
  Award,
} from 'lucide-react';

export const SentenceLabView: React.FC = () => {
  const [selectedLevel, setSelectedLevel] = useState<JlptLevel | 'all'>('all');
  const [selectedCat, setSelectedCat] = useState<SentenceCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [expandedId, setExpandedId] = useState<string | null>('s-gen-1');
  const [playingSentenceId, setPlayingSentenceId] = useState<string | null>(null);

  const jlptLevels: { id: JlptLevel | 'all'; labelBn: string; badgeBg: string }[] = [
    { id: 'all', labelBn: `সকল লেভেল (${SENTENCES_DATABASE.length}+)`, badgeBg: 'bg-indigo-900 text-white' },
    { id: 'N5', labelBn: 'JLPT N5 (প্রাথমিক)', badgeBg: 'bg-emerald-600 text-white' },
    { id: 'N4', labelBn: 'JLPT N4 (মাধ্যমিক)', badgeBg: 'bg-blue-600 text-white' },
    { id: 'N3', labelBn: 'JLPT N3 (ইন্টারমিডিয়েট)', badgeBg: 'bg-purple-600 text-white' },
    { id: 'N2', labelBn: 'JLPT N2 (অ্যাডভান্সড)', badgeBg: 'bg-amber-600 text-white' },
    { id: 'N1', labelBn: 'JLPT N1 (মাস্টারি)', badgeBg: 'bg-rose-600 text-white' },
  ];

  const categoryList: { id: SentenceCategory | 'all'; labelBn: string; icon: React.ReactNode }[] = [
    { id: 'all', labelBn: `সকল ক্যাটাগরি`, icon: <MessageSquareQuote className="w-4 h-4 text-indigo-600" /> },
    { id: 'general', labelBn: 'সাধারণ বাক্য', icon: <MessageSquareQuote className="w-4 h-4 text-blue-600" /> },
    { id: 'family', labelBn: 'পারিবারিক বাক্য', icon: <Home className="w-4 h-4 text-emerald-600" /> },
    { id: 'official', labelBn: 'অফিসিয়াল বাক্য', icon: <Building className="w-4 h-4 text-purple-600" /> },
    { id: 'workplace', labelBn: 'কর্মস্থল ও কারখানা', icon: <HardHat className="w-4 h-4 text-amber-600" /> },
    { id: 'travel', labelBn: 'ভ্রমণ ও যাতায়াত', icon: <Plane className="w-4 h-4 text-sky-600" /> },
    { id: 'shopping', labelBn: 'কেনাকাটা', icon: <ShoppingBag className="w-4 h-4 text-pink-600" /> },
    { id: 'restaurant', labelBn: 'রেস্তোরাঁ ও খাবার', icon: <Utensils className="w-4 h-4 text-orange-600" /> },
    { id: 'health', labelBn: 'স্বাস্থ্য ও ইমার্জেন্সি', icon: <HeartPulse className="w-4 h-4 text-red-600" /> },
    { id: 'project', labelBn: 'প্রজেক্ট ও প্রযুক্তি', icon: <FolderGit2 className="w-4 h-4 text-cyan-600" /> },
    { id: 'textbook', labelBn: 'পাঠ্যবই ও গ্রামার', icon: <GraduationCap className="w-4 h-4 text-indigo-600" /> },
    { id: 'regional', labelBn: 'আঞ্চলিক ডায়ালেক্ট', icon: <Sparkles className="w-4 h-4 text-amber-500" /> },
  ];

  const filteredSentences = SENTENCES_DATABASE.filter((item) => {
    const matchesLevel = selectedLevel === 'all' || item.jlptLevel === selectedLevel || (!item.jlptLevel && selectedLevel === 'N5');
    const matchesCat = selectedCat === 'all' || item.category === selectedCat;
    const q = searchQuery.toLowerCase().trim();
    const matchesQuery =
      !q ||
      item.jp.toLowerCase().includes(q) ||
      item.romaji.toLowerCase().includes(q) ||
      item.bn.includes(q) ||
      (item.contextBn && item.contextBn.includes(q));

    return matchesLevel && matchesCat && matchesQuery;
  });

  const handlePlaySentence = (sentence: SentenceItem) => {
    setPlayingSentenceId(sentence.id);
    speakJapanese(sentence.jp).then(() => setPlayingSentenceId(null));
  };

  const handlePlayWord = (wordJp: string) => {
    speakJapanese(wordJp);
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto px-4 py-6">
      {/* Top Banner */}
      <div className="bg-white border-2 border-indigo-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
        <div className="flex items-center gap-2 text-indigo-600 text-xs font-black uppercase tracking-widest">
          <MessageSquareQuote className="w-4 h-4 text-purple-600" />
          <span>বাক্য গঠন ও ব্যাকরণ ল্যাব (Sentence Laboratory)</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-indigo-950">
          জাপানি বাক্য গঠন, JLPT (N5-N1) ও বিষয়ভিত্তিক বাক্য ল্যাব ({SENTENCES_DATABASE.length}+ বাক্য)
        </h1>
        <p className="text-stone-600 text-xs sm:text-sm max-w-3xl leading-relaxed font-medium">
          জাপানি ব্যাকরণগত বাক্য গঠন বাংলায় সাজানো অত্যন্ত সহজ কারণ উভয় ভাষারই স্ট্রাকচার SOV (Subject + Object + Verb)। নিচে JLPT N5 থেকে N1 লেভেলের বাক্যসমূহের অডিও ও বিস্তারিত শব্দে শব্দে বিশ্লেষণ দেওয়া হলো।
        </p>

        {/* JLPT Level Progression Bar */}
        <div className="pt-2 space-y-2 border-t border-indigo-50">
          <div className="flex items-center gap-2 text-xs font-black text-stone-700">
            <Award className="w-4 h-4 text-amber-500" />
            <span>JLPT গ্রামার লেভেল বাছাই করুন (Sentence Levels):</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {jlptLevels.map((lvl) => (
              <button
                key={lvl.id}
                onClick={() => setSelectedLevel(lvl.id)}
                className={`px-3.5 py-2 rounded-2xl font-black text-xs transition-all border-2 flex items-center gap-1.5 ${
                  selectedLevel === lvl.id
                    ? `${lvl.badgeBg} border-transparent shadow-md scale-105`
                    : 'bg-stone-50 border-stone-200 text-stone-700 hover:bg-stone-100'
                }`}
              >
                <span>{lvl.labelBn}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Category Filter Buttons */}
        <div className="flex flex-wrap gap-2 pt-2">
          {categoryList.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCat(cat.id)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-2xl text-xs font-black transition-all border-2 ${
                selectedCat === cat.id
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-200'
                  : 'bg-white border-indigo-100 text-indigo-950 hover:bg-indigo-50'
              }`}
            >
              {cat.icon}
              <span>{cat.labelBn}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Search Input */}
      <div className="flex justify-end">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
          <input
            type="text"
            placeholder="বাক্য, উচ্চারণ বা অনুবাদ খুঁজুন..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 text-xs rounded-2xl bg-white border-2 border-indigo-100 text-stone-900 focus:outline-none focus:border-indigo-500 font-medium shadow-sm"
          />
        </div>
      </div>

      {/* List of Sentences */}
      <div className="space-y-4">
        {filteredSentences.map((item) => {
          const isExpanded = expandedId === item.id;
          const isPlaying = playingSentenceId === item.id;
          const levelTag = item.jlptLevel || 'N5';

          return (
            <div
              key={item.id}
              className={`bg-white border-2 rounded-3xl shadow-sm transition-all overflow-hidden ${
                isExpanded
                  ? 'border-indigo-600 ring-4 ring-indigo-400/20'
                  : 'border-indigo-100 hover:border-indigo-300'
              }`}
            >
              {/* Sentence Main Header */}
              <div
                onClick={() => setExpandedId(isExpanded ? null : item.id)}
                className="p-6 cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white"
              >
                <div className="space-y-2 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] font-black bg-indigo-950 text-yellow-300 border border-indigo-900 px-3 py-1 rounded-full uppercase">
                      {levelTag}
                    </span>
                    <span className="text-[10px] font-black bg-indigo-100 text-indigo-950 border border-indigo-200 px-3 py-1 rounded-full uppercase">
                      {item.categoryNameBn}
                    </span>
                    {item.contextBn && (
                      <span className="text-xs text-stone-500 font-bold italic">
                        • {item.contextBn}
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl sm:text-2xl font-black text-indigo-950 font-jp leading-snug">
                    {item.jp}
                  </h3>

                  <div className="text-xs font-mono font-bold text-stone-500">
                    [{item.romaji}]
                  </div>

                  <div className="text-sm font-extrabold text-stone-800">
                    বাংলা অনুবাদ: <span className="text-indigo-900 font-black">{item.bn}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 self-end sm:self-center">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePlaySentence(item);
                    }}
                    className={`px-4 py-2.5 rounded-2xl text-xs font-black flex items-center gap-2 transition-all ${
                      isPlaying
                        ? 'bg-red-600 text-white shadow-md animate-pulse'
                        : 'bg-red-50 text-red-700 border-2 border-red-200 hover:bg-red-600 hover:text-white'
                    }`}
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>অডিও শুনুন</span>
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setExpandedId(isExpanded ? null : item.id);
                    }}
                    className="p-2.5 rounded-2xl bg-indigo-50 text-indigo-900 hover:bg-indigo-100 transition-colors"
                  >
                    {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Expanded Word Breakdown & Grammar Tips */}
              {isExpanded && (
                <div className="p-6 border-t-2 border-indigo-100 bg-yellow-50/30 space-y-4">
                  {item.grammarTipBn && (
                    <div className="bg-yellow-100/80 border-2 border-yellow-200 rounded-2xl p-4 text-xs font-bold text-yellow-950">
                      <span className="font-black text-indigo-950">💡 ব্যাকরণ টিপস: </span>
                      {item.grammarTipBn}
                    </div>
                  )}

                  {item.breakdown && item.breakdown.length > 0 && (
                    <div className="space-y-2.5">
                      <h4 className="text-xs font-black text-indigo-950 uppercase tracking-wider">
                        শব্দে শব্দে বিশ্লেষণ (Word-by-Word Breakdown):
                      </h4>

                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                        {item.breakdown.map((part, idx) => (
                          <div
                            key={idx}
                            onClick={() => handlePlayWord(part.jp)}
                            className="bg-white border-2 border-indigo-100 rounded-2xl p-3.5 cursor-pointer hover:border-indigo-400 transition-all space-y-1 shadow-sm"
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-jp font-black text-indigo-950 text-base">
                                {part.jp}
                              </span>
                              <Volume2 className="w-3.5 h-3.5 text-indigo-500" />
                            </div>

                            <div className="text-[11px] font-mono font-bold text-stone-500">
                              [{part.romaji}]
                            </div>

                            <div className="text-xs font-black text-stone-800">
                              {part.bn}
                            </div>

                            <div className="text-[9px] font-black text-indigo-600 uppercase bg-indigo-50 px-2 py-0.5 rounded-md inline-block">
                              {part.role}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {filteredSentences.length === 0 && (
        <div className="text-center py-12 bg-white rounded-3xl border-2 border-indigo-100">
          <p className="text-stone-500 font-bold text-sm">
            কোনো বাক্য পাওয়া যায়নি।
          </p>
        </div>
      )}
    </div>
  );
};
