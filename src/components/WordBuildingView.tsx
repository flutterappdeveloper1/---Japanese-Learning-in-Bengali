import React, { useState, useMemo } from 'react';
import { WORD_DATABASE } from '../data/words';
import { WordItem, JlptLevel } from '../types';
import { speakJapanese } from '../utils/audio';
import { Volume2, BookOpen, Search, Filter, Sparkles, ChevronLeft, ChevronRight, Award, Flame } from 'lucide-react';

const ITEMS_PER_PAGE = 24;

export const WordBuildingView: React.FC = () => {
  const [selectedLevel, setSelectedLevel] = useState<JlptLevel | 'all'>('all');
  const [selectedSyllable, setSelectedSyllable] = useState<number | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [playingId, setPlayingId] = useState<string | null>(null);

  const jlptLevels: { id: JlptLevel | 'all'; labelBn: string; badgeBg: string }[] = [
    { id: 'all', labelBn: `সকল লেভেল (${WORD_DATABASE.length}+)`, badgeBg: 'bg-indigo-900 text-white' },
    { id: 'N5', labelBn: 'JLPT N5 (প্রাথমিক)', badgeBg: 'bg-emerald-600 text-white' },
    { id: 'N4', labelBn: 'JLPT N4 (মাধ্যমিক)', badgeBg: 'bg-blue-600 text-white' },
    { id: 'N3', labelBn: 'JLPT N3 (ইন্টারমিডিয়েট)', badgeBg: 'bg-purple-600 text-white' },
    { id: 'N2', labelBn: 'JLPT N2 (অ্যাডভান্সড)', badgeBg: 'bg-amber-600 text-white' },
    { id: 'N1', labelBn: 'JLPT N1 (মাস্টারি)', badgeBg: 'bg-rose-600 text-white' },
  ];

  const categories = [
    { id: 'all', label: 'সকল ক্যাটাগরি' },
    { id: 'verbs', label: 'ক্রিয়াপদ (Verbs)' },
    { id: 'adjectives', label: 'বিশেষণ (Adjectives)' },
    { id: 'food', label: 'খাবার ও ফলমূল' },
    { id: 'nature', label: 'প্রকৃতি ও আবহাওয়া' },
    { id: 'items', label: 'জিনিসপত্র' },
    { id: 'transport', label: 'পরিবহন' },
    { id: 'places', label: 'স্থান ও অবস্থান' },
    { id: 'time', label: 'সময় ও ক্যালেন্ডার' },
    { id: 'family', label: 'পরিবার ও মানুষ' },
    { id: 'body', label: 'মানবদেহ ও স্বাস্থ্য' },
    { id: 'clothing', label: 'পোশাক-পরিচ্ছদ' },
    { id: 'work', label: 'কর্মক্ষেত্র ও শিক্ষা' },
    { id: 'feelings', label: 'অনভূতি ও মন' },
    { id: 'business', label: 'ব্যবসা ও প্রফেশনাল' },
    { id: 'advanced', label: 'উচ্চতর শব্দাবলী' },
  ];

  const filteredWords = useMemo(() => {
    return WORD_DATABASE.filter((word) => {
      const matchesLevel = selectedLevel === 'all' || word.jlptLevel === selectedLevel || (!word.jlptLevel && selectedLevel === 'N5');
      const matchesSyllable = selectedSyllable === 'all' || word.syllableCount === selectedSyllable;
      const matchesCategory = selectedCategory === 'all' || word.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesQuery =
        !q ||
        word.jp.toLowerCase().includes(q) ||
        word.romaji.toLowerCase().includes(q) ||
        word.bn.includes(q) ||
        (word.exampleJp && word.exampleJp.includes(q)) ||
        (word.exampleBn && word.exampleBn.includes(q));

      return matchesLevel && matchesSyllable && matchesCategory && matchesQuery;
    });
  }, [selectedLevel, selectedSyllable, selectedCategory, searchQuery]);

  const totalPages = Math.ceil(filteredWords.length / ITEMS_PER_PAGE) || 1;
  const paginatedWords = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredWords.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredWords, currentPage]);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
      window.scrollTo({ top: 200, behavior: 'smooth' });
    }
  };

  const handlePlayWord = (word: WordItem) => {
    setPlayingId(word.id);
    speakJapanese(word.jp).then(() => setPlayingId(null));
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto px-4 py-6">
      {/* Top Banner */}
      <div className="bg-white border-2 border-indigo-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
        <div className="flex items-center gap-2 text-indigo-600 text-xs font-black uppercase tracking-widest">
          <BookOpen className="w-4 h-4 text-blue-600" />
          <span>জাপানি শব্দভাণ্ডার ও লেভেল প্রোগ্রেস (Vocabulary Mastery)</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-indigo-950">
          জাপানি সিলেবল, JLPT (N5-N1) ও বিষয়ভিত্তিক বৃহৎ শব্দভাণ্ডার ({WORD_DATABASE.length}+ শব্দ)
        </h1>
        <p className="text-stone-600 text-xs sm:text-sm max-w-3xl leading-relaxed font-medium">
          জাপানি ভাষায় পারদর্শী হতে নিচে JLPT N5 থেকে N1 লেভেল এবং ২ থেকে ৫+ অক্ষরের হাজারো প্রয়োজনীয় শব্দ, সঠিক বাংলা অর্থ, রোমাজি ও বাক্যের বাস্তব উদাহরণ অডিওসহ সাজানো হয়েছে।
        </p>

        {/* JLPT Level Progression Tabs */}
        <div className="pt-3 space-y-2 border-t border-indigo-50">
          <div className="flex items-center gap-2 text-xs font-black text-stone-700">
            <Award className="w-4 h-4 text-amber-500" />
            <span>JLPT লেভেল বেছে নিয়ে দক্ষতা বৃদ্ধি করুন (Level Progression):</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {jlptLevels.map((lvl) => (
              <button
                key={lvl.id}
                onClick={() => {
                  setSelectedLevel(lvl.id);
                  setCurrentPage(1);
                }}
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

        {/* Category Filters */}
        <div className="pt-2 flex items-center gap-2 overflow-x-auto pb-2 text-xs no-scrollbar">
          <span className="font-black text-stone-400 whitespace-nowrap text-[11px] uppercase tracking-wider flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" /> বিষয়ভিত্তিক ফিল্টার:
          </span>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setSelectedCategory(cat.id);
                setCurrentPage(1);
              }}
              className={`px-3 py-1.5 rounded-xl font-extrabold transition-all whitespace-nowrap text-xs border ${
                selectedCategory === cat.id
                  ? 'bg-indigo-900 text-white border-indigo-900 shadow-sm'
                  : 'bg-stone-50 border-stone-200 text-stone-700 hover:bg-stone-100'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Syllable Filters & Controls */}
      <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
        {/* Syllable Tab Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 text-xs font-bold no-scrollbar">
          <button
            onClick={() => {
              setSelectedSyllable('all');
              setCurrentPage(1);
            }}
            className={`px-4 py-2.5 rounded-2xl border-2 transition-all font-black whitespace-nowrap ${
              selectedSyllable === 'all'
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-200'
                : 'bg-white border-indigo-100 text-indigo-950 hover:bg-indigo-50'
            }`}
          >
            সকল অক্ষরের শব্দ ({filteredWords.length})
          </button>
          <button
            onClick={() => {
              setSelectedSyllable(2);
              setCurrentPage(1);
            }}
            className={`px-4 py-2.5 rounded-2xl border-2 transition-all font-black whitespace-nowrap ${
              selectedSyllable === 2
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-200'
                : 'bg-white border-indigo-100 text-indigo-950 hover:bg-indigo-50'
            }`}
          >
            ২ অক্ষরের শব্দ
          </button>
          <button
            onClick={() => {
              setSelectedSyllable(3);
              setCurrentPage(1);
            }}
            className={`px-4 py-2.5 rounded-2xl border-2 transition-all font-black whitespace-nowrap ${
              selectedSyllable === 3
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-200'
                : 'bg-white border-indigo-100 text-indigo-950 hover:bg-indigo-50'
            }`}
          >
            ৩ অক্ষরের শব্দ
          </button>
          <button
            onClick={() => {
              setSelectedSyllable(4);
              setCurrentPage(1);
            }}
            className={`px-4 py-2.5 rounded-2xl border-2 transition-all font-black whitespace-nowrap ${
              selectedSyllable === 4
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-200'
                : 'bg-white border-indigo-100 text-indigo-950 hover:bg-indigo-50'
            }`}
          >
            ৪ অক্ষরের শব্দ
          </button>
          <button
            onClick={() => {
              setSelectedSyllable(5);
              setCurrentPage(1);
            }}
            className={`px-4 py-2.5 rounded-2xl border-2 transition-all font-black whitespace-nowrap ${
              selectedSyllable === 5
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-200'
                : 'bg-white border-indigo-100 text-indigo-950 hover:bg-indigo-50'
            }`}
          >
            ৫+ অক্ষরের শব্দ
          </button>
        </div>

        {/* Search */}
        <div className="relative min-w-[240px]">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
          <input
            type="text"
            placeholder="শব্দ বা বাংলা অর্থ খুঁজুন..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full pl-10 pr-4 py-2.5 text-xs rounded-2xl bg-white border-2 border-indigo-100 text-stone-900 focus:outline-none focus:border-indigo-500 font-medium shadow-sm"
          />
        </div>
      </div>

      {/* Words Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {paginatedWords.map((word) => {
          const isPlaying = playingId === word.id;
          const levelTag = word.jlptLevel || 'N5';

          return (
            <div
              key={word.id}
              onClick={() => handlePlayWord(word)}
              className={`group cursor-pointer bg-white border-2 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4 ${
                isPlaying
                  ? 'border-red-500 ring-4 ring-red-400/20 bg-red-50/50'
                  : 'border-indigo-100 hover:border-indigo-300'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-black uppercase bg-indigo-950 text-yellow-300 border border-indigo-900 px-2.5 py-0.5 rounded-full">
                      {levelTag}
                    </span>
                    <span className="text-[10px] font-black uppercase tracking-wider bg-indigo-50 text-indigo-900 border border-indigo-100 px-2.5 py-0.5 rounded-full">
                      {word.syllableCount} অক্ষর
                    </span>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePlayWord(word);
                    }}
                    className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                      isPlaying
                        ? 'bg-red-600 text-white animate-bounce'
                        : 'bg-indigo-50 text-indigo-600 hover:bg-indigo-600 hover:text-white shadow-sm'
                    }`}
                    title="উচ্চারণ শুনুন"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Main Japanese Word Kanji / Hiragana */}
                <div>
                  <h3 className="text-2xl font-black text-indigo-950 font-jp group-hover:text-indigo-600 transition-colors">
                    {word.jp}
                  </h3>
                  <div className="flex flex-wrap items-center gap-2 mt-1.5">
                    <span className="font-mono text-xs font-bold text-stone-500">
                      [{word.romaji}]
                    </span>
                    <span className="text-xs font-extrabold text-amber-950 bg-amber-100 px-2.5 py-0.5 rounded-full border border-amber-200">
                      = {word.bn}
                    </span>
                  </div>
                </div>
              </div>

              {/* Example sentence */}
              {word.exampleJp && (
                <div className="pt-3 border-t border-indigo-50 space-y-1">
                  <div className="text-xs font-jp text-stone-800 font-bold">
                    {word.exampleJp}
                  </div>
                  <div className="text-[11px] text-stone-500 font-medium">
                    বাংলা: {word.exampleBn}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {filteredWords.length === 0 && (
        <div className="text-center py-12 bg-white rounded-3xl border-2 border-indigo-100">
          <p className="text-stone-500 font-bold text-sm">
            কোনো শব্দ পাওয়া যায়নি। অনুসন্ধান বা ক্যাটাগরি ফিল্টার পরিবর্তন করুন।
          </p>
        </div>
      )}

      {/* Pagination Bar */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between bg-white border-2 border-indigo-100 rounded-2xl p-4 shadow-sm">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-black bg-indigo-50 text-indigo-900 border border-indigo-200 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-indigo-100 transition-all"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>পূর্ববর্তী</span>
          </button>

          <span className="text-xs font-black text-stone-700">
            পৃষ্ঠা {currentPage} / {totalPages} (মোট {filteredWords.length} টি শব্দ)
          </span>

          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-black bg-indigo-50 text-indigo-900 border border-indigo-200 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-indigo-100 transition-all"
          >
            <span>পরবর্তী</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
