import React, { useState } from 'react';
import { NUMBERS_DATA, COUNTERS_DATA, TIME_CALENDAR_DATA } from '../data/numbers';
import { NumberItem } from '../types';
import { speakJapanese } from '../utils/audio';
import { Volume2, Hash, Filter, Info, Users, Box, Clock, Calendar, Repeat, Footprints, Sparkles } from 'lucide-react';

export const NumberView: React.FC = () => {
  const [filterType, setFilterType] = useState<'all' | 'even' | 'odd'>('all');
  const [activeSubTab, setActiveSubTab] = useState<'cardinal' | 'counters' | 'time'>('cardinal');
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

  const handlePlayText = (text: string) => {
    speakJapanese(text);
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="bg-white border-2 border-indigo-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
        <div className="flex items-center gap-2 text-indigo-600 text-xs font-black uppercase tracking-widest">
          <Hash className="w-4 h-4 text-green-600" />
          <span>গণনা, সময় ও ক্যালেন্ডার (Japanese Numbers, Counters & Time)</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-indigo-950">
          সংখ্যা, গণনার একক (Counters), সময় ও ক্যালেন্ডার ল্যাব
        </h1>
        <p className="text-stone-600 text-xs sm:text-sm max-w-3xl leading-relaxed font-medium">
          মাইন্ডম্যাপ অনুযায়ী ১ থেকে ১০,০০০ পর্যন্ত গণনা, বিশেষ কাউন্টার (Frequency Kai, Small Objects Ko, Pairs Soku) এবং সময় (ঘণ্টা, মিনিট) ও ক্যালেন্ডার (বার, মাস, বছর) শিখুন।
        </p>

        {/* Navigation Sub-Tabs */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-indigo-50">
          <button
            onClick={() => setActiveSubTab('cardinal')}
            className={`px-5 py-2.5 rounded-2xl text-xs font-black transition-all border-2 flex items-center gap-2 ${
              activeSubTab === 'cardinal'
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-200'
                : 'bg-white border-indigo-100 text-indigo-950 hover:bg-indigo-50'
            }`}
          >
            <Hash className="w-4 h-4" />
            <span>মূল সংখ্যা (1-100, 1000, 10000)</span>
          </button>
          <button
            onClick={() => setActiveSubTab('counters')}
            className={`px-5 py-2.5 rounded-2xl text-xs font-black transition-all border-2 flex items-center gap-2 ${
              activeSubTab === 'counters'
                ? 'bg-amber-500 text-amber-950 border-amber-500 shadow-md shadow-amber-200'
                : 'bg-white border-indigo-100 text-indigo-950 hover:bg-indigo-50'
            }`}
          >
            <Box className="w-4 h-4" />
            <span>গণনার একক (Counters: Kai, Ko, Soku)</span>
          </button>
          <button
            onClick={() => setActiveSubTab('time')}
            className={`px-5 py-2.5 rounded-2xl text-xs font-black transition-all border-2 flex items-center gap-2 ${
              activeSubTab === 'time'
                ? 'bg-emerald-600 text-white border-emerald-600 shadow-md shadow-emerald-200'
                : 'bg-white border-indigo-100 text-indigo-950 hover:bg-indigo-50'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>সময় ও ক্যালেন্ডার (Time & Calendar)</span>
          </button>
        </div>

        {/* Filter Buttons for Cardinal Numbers */}
        {activeSubTab === 'cardinal' && (
          <div className="flex flex-wrap gap-2.5 pt-2">
            <button
              onClick={() => setFilterType('all')}
              className={`px-4 py-2 rounded-xl text-xs font-black transition-all border ${
                filterType === 'all'
                  ? 'bg-indigo-100 text-indigo-950 border-indigo-300'
                  : 'bg-stone-50 border-stone-200 text-stone-700 hover:bg-stone-100'
              }`}
            >
              সব সংখ্যা
            </button>
            <button
              onClick={() => setFilterType('even')}
              className={`px-4 py-2 rounded-xl text-xs font-black transition-all border ${
                filterType === 'even'
                  ? 'bg-amber-100 text-amber-950 border-amber-300'
                  : 'bg-stone-50 border-stone-200 text-stone-700 hover:bg-stone-100'
              }`}
            >
              জোড় সংখ্যা (Even: ২, ৪, ৬, ৮...)
            </button>
            <button
              onClick={() => setFilterType('odd')}
              className={`px-4 py-2 rounded-xl text-xs font-black transition-all border ${
                filterType === 'odd'
                  ? 'bg-emerald-100 text-emerald-950 border-emerald-300'
                  : 'bg-stone-50 border-stone-200 text-stone-700 hover:bg-stone-100'
              }`}
            >
              বিজোড় সংখ্যা (Odd: ১, ৩, ৫, ৭...)
            </button>
          </div>
        )}
      </div>

      {/* SUB-TAB 1: Cardinal Numbers */}
      {activeSubTab === 'cardinal' && (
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
      )}

      {/* SUB-TAB 2: Counters (Kai, Ko, Soku) */}
      {activeSubTab === 'counters' && (
        <div className="space-y-6">
          {COUNTERS_DATA.map((counterGroup, idx) => (
            <div key={idx} className="bg-white border-2 border-amber-100 rounded-3xl p-6 shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-amber-800 text-sm font-black">
                <Box className="w-5 h-5 text-amber-600" />
                <span>{counterGroup.titleBn}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                {counterGroup.items.map((it, i) => (
                  <div
                    key={i}
                    onClick={() => handlePlayText(it.jp)}
                    className="cursor-pointer bg-amber-50/50 hover:bg-amber-100/60 border border-amber-200 rounded-2xl p-4 transition-all flex flex-col justify-between space-y-2 group"
                  >
                    <div className="text-xl font-black text-amber-950 font-jp group-hover:text-amber-700">
                      {it.jp}
                    </div>
                    <div className="text-xs font-mono font-bold text-stone-600">
                      {it.romaji}
                    </div>
                    <div className="text-xs font-bold text-stone-800 bg-white px-2 py-1 rounded-lg border border-amber-100">
                      {it.bn}
                    </div>
                    <button className="text-[11px] font-black text-amber-700 flex items-center gap-1 pt-1">
                      <Volume2 className="w-3 h-3" />
                      <span>শুনুন</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* SUB-TAB 3: Time & Calendar */}
      {activeSubTab === 'time' && (
        <div className="space-y-6">
          {/* Clock Time */}
          <div className="bg-white border-2 border-emerald-100 rounded-3xl p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-emerald-800 text-sm font-black">
              <Clock className="w-5 h-5 text-emerald-600" />
              <span>সময় গণনা (Clock Time: Hours - Ji & Minutes - Fun/Pun)</span>
            </div>
            
            <div className="space-y-3">
              <h4 className="text-xs font-black text-stone-500 uppercase tracking-widest">ঘণ্টা (Hours - 時 Ji)</h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2.5">
                {TIME_CALENDAR_DATA.clockHours.map((h, i) => (
                  <div
                    key={i}
                    onClick={() => handlePlayText(h.jp)}
                    className="cursor-pointer bg-emerald-50/60 hover:bg-emerald-100 border border-emerald-200 rounded-2xl p-3 text-center space-y-1 transition-all"
                  >
                    <div className="text-lg font-black text-emerald-950 font-jp">{h.jp}</div>
                    <div className="text-[11px] font-mono text-stone-600">{h.romaji}</div>
                    <div className="text-[11px] font-bold text-emerald-800">{h.bn}</div>
                  </div>
                ))}
              </div>

              <h4 className="text-xs font-black text-stone-500 uppercase tracking-widest pt-2">মিনিট (Minutes - 分 Fun/Pun)</h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5">
                {TIME_CALENDAR_DATA.clockMinutes.map((m, i) => (
                  <div
                    key={i}
                    onClick={() => handlePlayText(m.jp)}
                    className="cursor-pointer bg-emerald-50/60 hover:bg-emerald-100 border border-emerald-200 rounded-2xl p-3 text-center space-y-1 transition-all"
                  >
                    <div className="text-lg font-black text-emerald-950 font-jp">{m.jp}</div>
                    <div className="text-[11px] font-mono text-stone-600">{m.romaji}</div>
                    <div className="text-[11px] font-bold text-emerald-800">{m.bn}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Days & Weeks */}
          <div className="bg-white border-2 border-indigo-100 rounded-3xl p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-indigo-900 text-sm font-black">
              <Calendar className="w-5 h-5 text-indigo-600" />
              <span>ক্যালেন্ডার - ৭ দিন ও সপ্তাহ (Days Youbi & Weeks Shuukan)</span>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-2.5">
              {TIME_CALENDAR_DATA.daysOfWeek.map((d, i) => (
                <div
                  key={i}
                  onClick={() => handlePlayText(d.jp)}
                  className="cursor-pointer bg-indigo-50/60 hover:bg-indigo-100 border border-indigo-200 rounded-2xl p-3 text-center space-y-1 transition-all"
                >
                  <div className="text-base font-black text-indigo-950 font-jp">{d.jp}</div>
                  <div className="text-[11px] font-mono text-stone-600">{d.romaji}</div>
                  <div className="text-[11px] font-bold text-indigo-900">{d.bn}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Months & Years */}
          <div className="bg-white border-2 border-purple-100 rounded-3xl p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-purple-900 text-sm font-black">
              <Sparkles className="w-5 h-5 text-purple-600" />
              <span>মাস ও বছর (Months Gatsu & Years Nen)</span>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-5 gap-3">
              {TIME_CALENDAR_DATA.monthsYear.map((m, i) => (
                <div
                  key={i}
                  onClick={() => handlePlayText(m.jp)}
                  className="cursor-pointer bg-purple-50/60 hover:bg-purple-100 border border-purple-200 rounded-2xl p-3 text-center space-y-1 transition-all"
                >
                  <div className="text-lg font-black text-purple-950 font-jp">{m.jp}</div>
                  <div className="text-[11px] font-mono text-stone-600">{m.romaji}</div>
                  <div className="text-[11px] font-bold text-purple-900">{m.bn}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
