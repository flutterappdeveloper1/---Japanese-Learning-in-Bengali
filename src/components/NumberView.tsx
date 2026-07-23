import React, { useState } from 'react';
import { NUMBERS_DATA } from '../data/numbers';
import { NumberItem } from '../types';
import { speakJapanese } from '../utils/audio';
import { Volume2, Hash, Filter, Info, Users, Box } from 'lucide-react';

export const NumberView: React.FC = () => {
  const [filterType, setFilterType] = useState<'all' | 'even' | 'odd'>('all');
  const [playingNum, setPlayingNum] = useState<number | null>(null);

  const filteredNumbers = NUMBERS_DATA.filter((item) => {
    if (filterType === 'even') return item.isEven;
    if (filterType === 'odd') return !item.isEven;
    return true;
  });

  const handlePlayNumber = (item: NumberItem) => {
    setPlayingNum(item.num);
    speakJapanese(`${item.jp}`).then(() => setPlayingNum(null));
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="bg-white border-2 border-indigo-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
        <div className="flex items-center gap-2 text-indigo-600 text-xs font-black uppercase tracking-widest">
          <Hash className="w-4 h-4 text-green-600" />
          <span>গণনা সংখ্যা (Japanese Numbers 1 to 100)</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-indigo-950">
          জাপানি সংখ্যা গণনা, জোড়-বিজোড় ও কাউন্টার ল্যাব
        </h1>
        <p className="text-stone-600 text-xs sm:text-sm max-w-3xl leading-relaxed font-medium">
          ১ থেকে ১০০ পর্যন্ত জাপানি গণনা, জোড় (Even) এবং বিজোড় (Odd) সংখ্যা চেনা এবং জাপানি ভাষায় মানুষ বা বস্তু গণনার বিশেষ কাউন্টার (Counters) শিখুন।
        </p>

        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-2.5 pt-2">
          <button
            onClick={() => setFilterType('all')}
            className={`px-5 py-2.5 rounded-2xl text-xs font-black transition-all border-2 ${
              filterType === 'all'
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-200'
                : 'bg-white border-indigo-100 text-indigo-950 hover:bg-indigo-50'
            }`}
          >
            সব সংখ্যা (১-১০০)
          </button>
          <button
            onClick={() => setFilterType('even')}
            className={`px-5 py-2.5 rounded-2xl text-xs font-black transition-all border-2 ${
              filterType === 'even'
                ? 'bg-amber-400 text-amber-950 border-amber-400 shadow-md shadow-amber-100'
                : 'bg-white border-indigo-100 text-indigo-950 hover:bg-indigo-50'
            }`}
          >
            জোড় সংখ্যা (Even Numbers: ২, ৪, ৬, ৮, ১০...)
          </button>
          <button
            onClick={() => setFilterType('odd')}
            className={`px-5 py-2.5 rounded-2xl text-xs font-black transition-all border-2 ${
              filterType === 'odd'
                ? 'bg-emerald-500 text-white border-emerald-500 shadow-md shadow-emerald-100'
                : 'bg-white border-indigo-100 text-indigo-950 hover:bg-indigo-50'
            }`}
          >
            বিজোড় সংখ্যা (Odd Numbers: ১, ৩, ৫, ৭, ৯...)
          </button>
        </div>
      </div>

      {/* Grid of Numbers */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {filteredNumbers.map((item) => {
          const isPlaying = playingNum === item.num;
          return (
            <div
              key={item.num}
              onClick={() => handlePlayNumber(item)}
              className={`group cursor-pointer bg-white border-2 rounded-3xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-3 relative overflow-hidden ${
                isPlaying
                  ? 'border-red-500 ring-4 ring-red-400/20 bg-red-50'
                  : 'border-indigo-100 hover:border-indigo-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl font-black font-mono text-indigo-950">
                  {item.num}
                </span>

                <span
                  className={`text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase ${
                    item.isEven
                      ? 'bg-amber-100 text-amber-950 border border-amber-200'
                      : 'bg-emerald-100 text-emerald-950 border border-emerald-200'
                  }`}
                >
                  {item.isEven ? 'জোড় (Even)' : 'বিজোড় (Odd)'}
                </span>
              </div>

              <div className="my-1">
                <div className="text-2xl font-black text-indigo-950 font-jp group-hover:text-indigo-600 transition-colors">
                  {item.jp}
                </div>
                <div className="text-xs font-mono font-bold text-stone-500">
                  [{item.romaji}]
                </div>
                <div className="text-xs font-black text-indigo-900 bg-indigo-50 px-2 py-0.5 rounded-lg inline-block mt-1">
                  বাংলা: {item.bn}
                </div>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handlePlayNumber(item);
                }}
                className={`w-full py-2 rounded-2xl text-xs font-black flex items-center justify-center gap-1.5 transition-all ${
                  isPlaying
                    ? 'bg-red-600 text-white shadow'
                    : 'bg-indigo-50 hover:bg-indigo-600 text-indigo-950 hover:text-white'
                }`}
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>উচ্চারণ শুনুন</span>
              </button>

              {item.counterExample && (
                <div className="pt-2 border-t border-indigo-50 text-[10px] space-y-1 font-bold text-stone-600">
                  <div className="flex items-center gap-1">
                    <Users className="w-3 h-3 text-indigo-600" />
                    <span>মানুষ: {item.counterExample.people}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Box className="w-3 h-3 text-amber-600" />
                    <span>বস্তু: {item.counterExample.items}</span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
