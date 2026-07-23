import React, { useState } from 'react';
import { HIRAGANA_CHARS, KATAKANA_CHARS } from '../data/alphabets';
import { AlphabetChar } from '../types';
import { speakJapanese } from '../utils/audio';
import { Volume2, Search, Sparkles, Layers } from 'lucide-react';

export const AlphabetView: React.FC = () => {
  const [scriptType, setScriptType] = useState<'hiragana' | 'katakana'>('hiragana');
  const [selectedRow, setSelectedRow] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activePlaying, setActivePlaying] = useState<string | null>(null);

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
    </div>
  );
};
