import React, { useState } from 'react';
import { HIRAGANA_CHARS, KATAKANA_CHARS } from '../data/alphabets';
import { AlphabetChar } from '../types';
import { speakJapanese } from '../utils/audio';
import { Volume2, Search, Sparkles, Layers, Music, Copy, Check, BookOpen, ExternalLink, X, Play } from 'lucide-react';

export const AlphabetView: React.FC = () => {
  const [scriptType, setScriptType] = useState<'hiragana' | 'katakana'>('hiragana');
  const [selectedRow, setSelectedRow] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activePlaying, setActivePlaying] = useState<string | null>(null);
  const [copiedRhyme, setCopiedRhyme] = useState<boolean>(false);
  const [showVideoModal, setShowVideoModal] = useState<boolean>(false);

  const YOUTUBE_SHORT_URL = 'https://youtube.com/shorts/BCIgA2OTSto?feature=share';

  const hiraganaRhymes = [
    { jp: 'あ . か . さ . た . な', roma: 'a. ka. sa. ta.na' },
    { jp: 'は . ま . や . ら . わ', roma: 'ha. ma. ya. ra. wa .' },
    { jp: 'い . き . し . ち . に', roma: 'i. ki. shi. chi. ni' },
    { jp: 'ひ . み . い . り . い', roma: 'hi. mi. i. ri. i' },
    { jp: 'う . く . す . つ . ぬ', roma: 'u. ku. su. tsu. nu' },
    { jp: 'ふ . む . ゆ . る . う', roma: 'fu. mu. yu. ru. u' },
    { jp: 'え . け . せ . て . ね', roma: 'e, ke. se. te.ne' },
    { jp: 'へ . め . え . れ . え', roma: 'he. me. e. re. e' },
    { jp: 'お . こ . そ . と . の', roma: 'o. ko. so.to. no' },
    { jp: 'ほ . も . よ . ろ . を', roma: 'ho, mo. yo. ro. wo' },
    { jp: 'ん', roma: 'n' },
  ];

  const handleCopyRhyme = () => {
    const rhymeText = hiraganaRhymes
      .map((item) => `${item.jp}\n${item.roma}`)
      .join('\n\n');
    navigator.clipboard.writeText(rhymeText);
    setCopiedRhyme(true);
    setTimeout(() => setCopiedRhyme(false), 2000);
  };

  const handlePlayRhyme = () => {
    setShowVideoModal(true);
  };

  const currentDataset = scriptType === 'hiragana' ? HIRAGANA_CHARS : KATAKANA_CHARS;

  const rows = [
    { id: 'all', label: 'সকল হরফ' },
    { id: 'a', label: 'あ (A সারির হরফ)' },
    { id: 'ka', label: 'か (KA সারির হরফ)' },
    { id: 'sa', label: 'さ (SA সারির হরফ)' },
    { id: 'ta', label: 'た (TA সারির হরফ)' },
    { id: 'na', label: 'な (NA সারির হরফ)' },
    { id: 'ha', label: 'は (HA সারির হরফ)' },
    { id: 'ma', label: 'ま (MA সারির হরফ)' },
    { id: 'ya', label: 'や (YA সারির হরফ)' },
    { id: 'ra', label: 'ら (RA সারির হরফ)' },
    { id: 'wa', label: 'わ (WA সারির হরফ)' },
    { id: 'dakuten', label: 'が/ざ/だ/ば (ডাকুতেন)' },
  ];

  const filteredChars = currentDataset.filter((char) => {
    const matchesRow = selectedRow === 'all' || char.row === selectedRow;
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      char.jp.includes(q) ||
      char.romaji.toLowerCase().includes(q) ||
      char.bn.includes(q) ||
      (char.exampleJp && char.exampleJp.includes(q)) ||
      (char.exampleBn && char.exampleBn.includes(q));
    return matchesRow && matchesSearch;
  });

  const handlePlayChar = (char: AlphabetChar) => {
    setActivePlaying(char.jp);
    speakJapanese(`${char.jp} ${char.romaji}`).then(() => setActivePlaying(null));
  };

  // Vibrant color themes for character cards
  const cardThemes = [
    'bg-orange-50/90 border-2 border-orange-200 text-orange-600 hover:border-orange-400',
    'bg-blue-50/90 border-2 border-blue-200 text-blue-600 hover:border-blue-400',
    'bg-green-50/90 border-2 border-green-200 text-green-600 hover:border-green-400',
    'bg-purple-50/90 border-2 border-purple-200 text-purple-600 hover:border-purple-400',
    'bg-pink-50/90 border-2 border-pink-200 text-pink-600 hover:border-pink-400',
  ];

  return (
    <div className="space-y-6 max-w-6xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border-2 border-indigo-100 rounded-3xl p-6 sm:p-8 shadow-sm">
        <div>
          <div className="flex items-center gap-2 text-xs font-black text-indigo-600 uppercase tracking-widest">
            <Layers className="w-4 h-4 text-orange-500" />
            <span>জাপানি মূল বর্ণমালা (Japanese Alphabets)</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-indigo-950 mt-1">
            হিরাগানা ও কাটাকানা চার্ট (অডিও উচ্চারণ সহ)
          </h1>
          <p className="text-xs sm:text-sm font-medium text-stone-600 mt-1">
            জাপানি ভাষার মূল ৪৬টি হিরাগানা এবং ৪৬টি কাটাকানা বর্ণ। প্রতিটি হরফে ট্যাপ করে সাউন্ড শুনুন।
          </p>
        </div>

        {/* Script Switcher */}
        <div className="flex bg-indigo-50 p-1.5 rounded-2xl border-2 border-indigo-100">
          <button
            onClick={() => {
              setScriptType('hiragana');
              setSelectedRow('all');
            }}
            className={`px-5 py-2.5 rounded-xl text-xs font-black transition-all ${
              scriptType === 'hiragana'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200'
                : 'text-indigo-900 hover:text-indigo-600 font-bold'
            }`}
          >
            ひらがな হিরাগানা (৪৬)
          </button>
          <button
            onClick={() => {
              setScriptType('katakana');
              setSelectedRow('all');
            }}
            className={`px-5 py-2.5 rounded-xl text-xs font-black transition-all ${
              scriptType === 'katakana'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200'
                : 'text-indigo-900 hover:text-indigo-600 font-bold'
            }`}
          >
            カタカナ কাটাকানা (৪৬)
          </button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        {/* Row Filter Buttons */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar text-xs font-bold">
          {rows.map((r) => (
            <button
              key={r.id}
              onClick={() => setSelectedRow(r.id)}
              className={`px-3.5 py-2 rounded-2xl whitespace-nowrap transition-all border-2 text-xs font-black ${
                selectedRow === r.id
                  ? 'bg-indigo-900 text-white border-indigo-900 shadow-md'
                  : 'bg-white border-indigo-100 text-indigo-950 hover:bg-indigo-50'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative min-w-[240px]">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
          <input
            type="text"
            placeholder="বর্ণ বা উচ্চারণ খুঁজুন..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 text-xs rounded-2xl bg-white border-2 border-indigo-100 text-stone-900 focus:outline-none focus:border-indigo-500 font-medium shadow-sm"
          />
        </div>
      </div>

      {/* Grid of Characters */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {filteredChars.map((char, index) => {
          const isPlaying = activePlaying === char.jp;
          const themeStyle = cardThemes[index % cardThemes.length];

          return (
            <div
              key={index}
              onClick={() => handlePlayChar(char)}
              className={`group cursor-pointer rounded-3xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between relative overflow-hidden ${
                isPlaying
                  ? 'border-2 border-red-500 ring-4 ring-red-400/20 bg-red-50'
                  : themeStyle
              }`}
            >
              {/* Play Icon Indicator */}
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-black uppercase tracking-widest text-stone-400">
                  {char.row} row
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePlayChar(char);
                  }}
                  className={`w-8 h-8 rounded-full shadow flex items-center justify-center transition-transform group-hover:scale-110 ${
                    isPlaying
                      ? 'bg-red-600 text-white animate-bounce'
                      : 'bg-white text-indigo-600 hover:bg-indigo-600 hover:text-white'
                  }`}
                  title="উচ্চারণ শুনুন"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>

              {/* Japanese Character Big Display */}
              <div className="text-center my-3">
                <span className="text-4xl sm:text-5xl font-black text-stone-900 group-hover:scale-110 transition-transform inline-block font-jp">
                  {char.jp}
                </span>
              </div>

              {/* Romaji & Bengali representation */}
              <div className="border-t border-stone-200/60 pt-2.5 flex items-center justify-between text-xs">
                <span className="font-extrabold text-stone-800 font-mono">
                  {char.romaji}
                </span>
                <span className="font-black text-indigo-900 bg-white/80 px-2 py-0.5 rounded-lg border border-stone-200/50">
                  {char.bn}
                </span>
              </div>

              {/* Example Word preview if available */}
              {char.exampleJp && (
                <div className="mt-2 pt-2 border-t border-dashed border-stone-300/60 text-[11px] text-stone-600 flex items-center justify-between font-medium">
                  <span className="truncate font-jp font-bold">{char.exampleJp}</span>
                  <span className="text-stone-700 font-bold truncate ml-1">
                    ({char.exampleBn})
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {filteredChars.length === 0 && (
        <div className="text-center py-12 bg-white rounded-3xl border-2 border-indigo-100">
          <p className="text-stone-500 font-bold text-sm">
            কোনো বর্ণ খুঁজে পাওয়া যায়নি। অনুসন্ধান শব্দ পরিবর্তন করে চেষ্টা করুন।
          </p>
        </div>
      )}

      {/* Hiragana Rhyme / Chant Section at the very end */}
      <div className="mt-10 bg-gradient-to-br from-indigo-950 via-purple-950 to-stone-900 border-4 border-yellow-300 rounded-3xl p-6 sm:p-8 text-white shadow-2xl space-y-6 relative overflow-hidden">
        {/* Decorative background glow */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-yellow-400/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-indigo-800/80 pb-6 relative z-10">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-yellow-400 text-indigo-950 rounded-2xl shadow-lg border-2 border-yellow-300 shrink-0">
              <Music className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-yellow-400 text-indigo-950 font-black text-[10px] uppercase tracking-wider">
                  মাস্টার মেমোরি ছন্দ
                </span>
                <span className="text-xs text-yellow-300 font-bold flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> মুখস্থ করার ম্যাজিক ট্রিক
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white mt-1">
                🎵 হিরাগানা সহজ মনে রাখার ছন্দ (Hiragana Rhyme)
              </h2>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={handlePlayRhyme}
              disabled={activePlaying === 'rhyme'}
              className="px-4 py-2.5 bg-yellow-400 hover:bg-yellow-300 text-indigo-950 rounded-2xl font-black text-xs transition-all shadow-md flex items-center gap-2 border-2 border-yellow-300 disabled:opacity-50"
            >
              <Volume2 className={`w-4 h-4 ${activePlaying === 'rhyme' ? 'animate-bounce text-red-600' : ''}`} />
              <span>{activePlaying === 'rhyme' ? 'ছন্দ পড়া হচ্ছে...' : 'ছন্দ সাউন্ড শুনুন'}</span>
            </button>

            <button
              onClick={handleCopyRhyme}
              className="px-4 py-2.5 bg-white/10 hover:bg-white/20 text-yellow-300 rounded-2xl font-bold text-xs transition-all flex items-center gap-2 border border-yellow-300/40"
            >
              {copiedRhyme ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>কপি হয়েছে!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>ছন্দ কপি করুন</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Rhyme Display Box */}
        <div className="relative z-10 bg-indigo-900/60 border-2 border-yellow-300/60 rounded-2xl p-5 sm:p-6 backdrop-blur-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <p className="text-xs text-indigo-200 font-bold flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-yellow-300 shrink-0" />
              <span>হিরাগানা ৫০-ধ্বনি সহজে মুখস্থ রাখার জাপানিজ বর্ণমালা ও উচ্চারণ ছন্দ:</span>
            </p>
            <a
              href={YOUTUBE_SHORT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-yellow-300 hover:text-yellow-200 font-bold underline decoration-yellow-400 decoration-2 underline-offset-4"
            >
              <span>ইউটিউব শর্টসে অডিও সাউন্ড দেখুন</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="font-sans text-sm sm:text-base leading-relaxed bg-stone-950/80 p-4 sm:p-5 rounded-2xl border border-indigo-700/80 space-y-3 selection:bg-yellow-400 selection:text-indigo-950">
            {hiraganaRhymes.map((item, idx) => (
              <div key={idx} className="hover:bg-indigo-900/40 p-3 rounded-xl transition-colors border border-indigo-900/60 flex flex-col gap-1">
                <div className="flex items-center justify-between text-indigo-400 text-[11px] font-mono font-bold">
                  <span>লাইন {String(idx + 1).padStart(2, '0')}</span>
                  <span className="text-[10px] text-yellow-400/80 uppercase font-sans">হিরাগানা + ছন্দ</span>
                </div>
                {/* Japanese Characters */}
                <div className="text-lg sm:text-2xl font-black text-yellow-300 tracking-widest font-sans">
                  {item.jp}
                </div>
                {/* Bangla/English Romanized Rhyme underneath */}
                <div className="text-xs sm:text-sm font-mono font-bold text-stone-200 tracking-wider">
                  {item.roma}
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="text-[11px] text-indigo-300 text-center font-semibold pt-1">
          💡 টিপস: দিনে ২-৩ বার এই ছন্দটি আবৃত্তি করলে সকল হিরাগানা হরফের উচ্চারণ ও ক্রম নিমিষেই আয়ত্তে এসে যাবে!
        </p>
      </div>

      {/* YouTube Rhyme Audio/Video Modal */}
      {showVideoModal && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-stone-900/80 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-lg bg-indigo-950 border-4 border-yellow-300 rounded-3xl shadow-2xl overflow-hidden text-white flex flex-col">
            {/* Modal Header */}
            <div className="p-4 sm:p-5 bg-gradient-to-r from-purple-950 via-indigo-950 to-indigo-900 border-b border-indigo-800 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-red-600 text-white rounded-xl shadow-md">
                  <Play className="w-5 h-5 fill-white" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-black text-white">
                    🎵 হিরাগানা ছন্দ সাউন্ড ও ভিডিও
                  </h3>
                  <p className="text-[11px] text-yellow-300 font-bold">
                    YouTube Shorts অফিশিয়াল অডিও
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowVideoModal(false)}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body / Embedded Player */}
            <div className="p-4 sm:p-6 space-y-4 flex flex-col items-center">
              <div className="w-full aspect-[9/16] max-h-[480px] bg-black rounded-2xl overflow-hidden border-2 border-yellow-300/60 shadow-xl relative">
                <iframe
                  src="https://www.youtube.com/embed/BCIgA2OTSto?autoplay=1"
                  title="Hiragana Rhyme Audio Short"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>

              <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
                <a
                  href={YOUTUBE_SHORT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white font-black text-xs rounded-2xl transition-all shadow-md flex items-center justify-center gap-2"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>YouTube-এ শর্টসটি সরাসরি দেখুন</span>
                </a>

                <button
                  onClick={() => setShowVideoModal(false)}
                  className="w-full sm:w-auto px-5 py-2.5 bg-white/10 hover:bg-white/20 text-indigo-200 font-bold text-xs rounded-2xl transition-all"
                >
                  বন্ধ করুন
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
