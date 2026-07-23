import React, { useState } from 'react';
import { QuizQuestion } from '../types';
import { speakJapanese } from '../utils/audio';
import { Award, CheckCircle, XCircle, RotateCcw, Volume2, Sparkles } from 'lucide-react';

const QUIZ_DATA: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'জাপানি ভাষার মূল হিরাগানা (Hiragana) বর্ণমালার মোট কতটি হরফ থাকে?',
    options: ['২৬টি', '৪৬টি', '৫২টি', '৬৪টি'],
    correctIndex: 1,
    explanationBn: 'জাপানি ভাষার মূল হিরাগানা এবং কাটাকানা উভয়েই ৪৬টি করে মূল বর্ণ থাকে।',
  },
  {
    id: 'q2',
    question: 'জাপানি "本 [ほん]" শব্দটির বাংলা অর্থ কি?',
    jpText: '本 [ほん]',
    options: ['গাছ', 'কলম', 'বই', 'গাড়ি'],
    correctIndex: 2,
    explanationBn: '本 (Hon = বোই / বই) একটি ২-অক্ষরের জাপানি শব্দ।',
  },
  {
    id: 'q3',
    question: 'জাপানি ভাষায় "১০ (দশ)" এর জোড় সংখ্যা গণনা কোনটি?',
    jpText: '十 [じゅう]',
    options: ['いち (Ichi)', 'に (Ni)', 'じゅう (Juu)', 'ひゃく (Hyaku)'],
    correctIndex: 2,
    explanationBn: '১০ বা 十 হলো じゅう (Juu) এবং এটি একটি জোড় সংখ্যা (Even Number)।',
  },
  {
    id: 'q4',
    question: 'জাপানি বাক্য গঠনের সঠিক ক্রম (Sentence Pattern) কোনটি?',
    options: ['Subject + Verb + Object', 'Subject + Object + Verb (SOV)', 'Verb + Subject + Object', 'Object + Verb + Subject'],
    correctIndex: 1,
    explanationBn: 'জাপানি বাক্যের শেষে সর্বদাই ক্রিয়া (Verb) বসে, যা বাংলা ভাষার গঠনের সাথে ১০০% মিল যুক্ত (SOV)।',
  },
  {
    id: 'q5',
    question: 'নিচের সাউন্ড শুনে সঠিক অর্থ চিহ্নিত করুন (Audio Listening Test):',
    jpText: 'こんにちは (Konnichiwa)',
    options: ['ধন্যবাদ', 'শুভ অপরাহ্ন / কেমন আছেন', 'শুভরাত্রি', 'বিদায়'],
    correctIndex: 1,
    explanationBn: 'こんにちは (Konnichiwa) হলো বহুল ব্যবহৃত জাপানি সাধারণ অভিবাদন।',
  },
  {
    id: 'q6',
    question: '"パイナップル" (Painappuru) শব্দটির বাংলা অর্থ কি?',
    jpText: 'パイナップル',
    options: ['আনারস', 'কাঁঠাল', 'আম', 'কমলা'],
    correctIndex: 0,
    explanationBn: 'パイナップル হলো কাটাকানায় লেখা ৫-অক্ষরের শব্দ আনারস (Pineapple)।',
  },
  {
    id: 'q7',
    question: 'জাপানি ভাষায় ১ জন মানুষকে গণনার কাউন্টার রূপ (Counter for People) কোনটি?',
    jpText: '一人',
    options: ['ひとつ (Hitotsu)', 'ひとり (Hitori)', 'いちにん (Ichinin)', 'いっこ (Ikko)'],
    correctIndex: 1,
    explanationBn: 'জাপানিতে ১ জন মানুষকে 一人 (ひとり - Hitori) বলা হয়।',
  },
  {
    id: 'q8',
    question: 'নিচের বাক্যটি শুনুন এবং এর বাংলা অর্থ চিহ্নিত করুন:',
    jpText: '水 [みず]',
    options: ['দুধ', 'চা', 'পানি', 'জুস'],
    correctIndex: 2,
    explanationBn: '水 [みず] (Mizu) মানে হলো পানি।',
  },
  {
    id: 'q9',
    question: 'জাপানি কর্পোরেট বা অফিসিয়াল ইমেইলের শুরুতে অভিবাদন হিসেবে কোনটি ব্যবহৃত হয়?',
    jpText: 'いつもお世話になっております。',
    options: ['ただいま！', 'いつもお世話になっております。', 'さようなら！', 'いただきます！'],
    correctIndex: 1,
    explanationBn: 'いつもお世話になっております (Itsumo osewa ni natte orimasu) হলো অফিসিয়াল ইমেইল ও ক্লায়েন্ট মিটিংয়ের প্রমিত অভিবাদন।',
  },
  {
    id: 'q10',
    question: '"車 [くるま]" (Kuruma) শব্দটি কতটি অক্ষরের / সিলেবলের शब्द?',
    jpText: '車 [くるま]',
    options: ['২ অক্ষরের', '৩ অক্ষরের', '৪ অক্ষরের', '৫ অক্ষরের'],
    correctIndex: 1,
    explanationBn: 'く + る + ま = ৩টি সিলেবল/মোরা নিয়ে তৈরি শব্দ।',
  },
  {
    id: 'q11',
    question: 'জাপানি কারখানার নিরাপত্তা স্লোগান "安全第一" (Anzen Daiichi) এর অর্থ কি?',
    jpText: '安全第一',
    options: ['কাজের গতি প্রথম', 'নিরাপত্তা প্রথম অগ্রাধিকার', 'সময়ানুবর্তিতা', 'গুণগত মান'],
    correctIndex: 1,
    explanationBn: '安全 (নিরাপত্তা) + 第一 (প্রথম) = নিরাপত্তা প্রথম অগ্রাধিকার।',
  },
  {
    id: 'q12',
    question: 'কানসাই অঞ্চলের আঞ্চলিক ডায়ালেক্টে "খুব বেশি/দারুণ" বোঝাতে কোন শব্দটি ব্যবহৃত হয়?',
    jpText: 'めっちゃ (Meccha)',
    options: ['とても (Totemo)', 'めっちゃ (Meccha)', 'あまり (Amari)', 'ぜんぜん (Zenzen)'],
    correctIndex: 1,
    explanationBn: 'めっちゃ (Meccha) হলো ওসাকা/কানসাই এলাকার অত্যন্ত জনপ্রিয় স্ল্যাং/আঞ্চলিক শব্দ।',
  },
];

export const QuizPracticeView: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState<number>(0);
  const [showResult, setShowResult] = useState<boolean>(false);
  const [answeredState, setAnsweredState] = useState<boolean>(false);

  const currentQ = QUIZ_DATA[currentIndex];

  const handleSelectOption = (index: number) => {
    if (answeredState) return;
    setSelectedOption(index);
    setAnsweredState(true);

    if (index === currentQ.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < QUIZ_DATA.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setAnsweredState(false);
    } else {
      setShowResult(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setShowResult(false);
    setAnsweredState(false);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="bg-white border-2 border-indigo-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-3">
        <div className="flex items-center gap-2 text-indigo-600 text-xs font-black uppercase tracking-widest">
          <Award className="w-4 h-4 text-emerald-600" />
          <span>জাপানি কুইজ ও আত্মমূল্যায়ন (Quiz Test)</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-indigo-950">
          জাপানি ভাষা শিক্ষা কুইজ ও লিসেনিং টেস্ট
        </h1>
        <p className="text-stone-600 text-xs sm:text-sm font-medium">
          বর্ণমালা, শব্দ অর্থ, সংখ্যা এবং অডিও লিসেনিং দিয়ে আপনার জাপানি ভাষা শেখার দক্ষতা পরীক্ষা করুন।
        </p>
      </div>

      {!showResult ? (
        <div className="bg-white border-2 border-indigo-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          {/* Progress Bar */}
          <div className="flex items-center justify-between text-xs text-indigo-950 font-black">
            <span>প্রশ্ন {currentIndex + 1} / {QUIZ_DATA.length}</span>
            <span className="bg-amber-100 text-amber-950 px-3 py-1 rounded-full border border-amber-200">
              স্কোর: {score}
            </span>
          </div>

          <div className="w-full bg-indigo-50 h-3 rounded-full overflow-hidden p-0.5 border border-indigo-100">
            <div
              className="bg-indigo-600 h-full rounded-full transition-all"
              style={{ width: `${((currentIndex + 1) / QUIZ_DATA.length) * 100}%` }}
            />
          </div>

          {/* Question Box */}
          <div className="space-y-4">
            <h2 className="text-xl font-black text-indigo-950">
              {currentQ.question}
            </h2>

            {currentQ.jpText && (
              <div className="flex items-center justify-between gap-3 bg-yellow-50/50 p-5 rounded-2xl border-2 border-amber-200">
                <span className="text-3xl font-black text-indigo-950 font-jp">
                  {currentQ.jpText}
                </span>
                <button
                  onClick={() => speakJapanese(currentQ.jpText!)}
                  className="px-4 py-2 rounded-2xl bg-red-600 text-white text-xs font-black flex items-center gap-1.5 hover:bg-red-700 transition-colors shadow"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>অডিও শুনুন</span>
                </button>
              </div>
            )}
          </div>

          {/* Options Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {currentQ.options.map((option, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrect = idx === currentQ.correctIndex;

              let btnClass =
                'bg-white border-2 border-indigo-100 text-indigo-950 hover:border-indigo-400 hover:bg-indigo-50';

              if (answeredState) {
                if (isCorrect) {
                  btnClass = 'bg-emerald-50 border-2 border-emerald-500 text-emerald-950 font-black';
                } else if (isSelected && !isCorrect) {
                  btnClass = 'bg-red-50 border-2 border-red-500 text-red-950 font-black';
                }
              }

              return (
                <button
                  key={idx}
                  disabled={answeredState}
                  onClick={() => handleSelectOption(idx)}
                  className={`p-4 rounded-2xl border-2 text-left text-sm font-extrabold transition-all flex items-center justify-between ${btnClass}`}
                >
                  <span>{option}</span>
                  {answeredState && isCorrect && <CheckCircle className="w-5 h-5 text-emerald-600" />}
                  {answeredState && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-red-600" />}
                </button>
              );
            })}
          </div>

          {/* Explanation Box */}
          {answeredState && (
            <div className="bg-indigo-50/60 p-5 rounded-2xl border-2 border-indigo-100 text-xs text-stone-700 space-y-3 font-medium">
              <div className="font-black text-indigo-950 flex items-center gap-1.5 text-sm">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>ব্যাখ্যা:</span>
              </div>
              <p className="text-stone-800 font-bold">{currentQ.explanationBn}</p>

              <div className="pt-2 flex justify-end">
                <button
                  onClick={handleNext}
                  className="px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs shadow-md shadow-indigo-200"
                >
                  {currentIndex + 1 < QUIZ_DATA.length ? 'পরবর্তী প্রশ্ন →' : 'ফলাফল দেখুন'}
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Result Screen */
        <div className="bg-white border-2 border-indigo-100 rounded-3xl p-8 sm:p-12 text-center space-y-6 shadow-sm">
          <div className="w-20 h-20 rounded-3xl bg-amber-100 text-amber-950 font-black flex items-center justify-center mx-auto text-3xl border-2 border-amber-300">
            🏆
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-indigo-950">
              কুইজ সম্পন্ন হয়েছে!
            </h2>
            <p className="text-sm font-bold text-stone-600">
              আপনি {QUIZ_DATA.length} টি প্রশ্নের মধ্যে <span className="font-black text-indigo-600 text-xl">{score}</span> টি সঠিক উত্তর দিয়েছেন।
            </p>
          </div>

          <button
            onClick={handleRestart}
            className="px-8 py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-sm inline-flex items-center gap-2 shadow-lg shadow-indigo-200"
          >
            <RotateCcw className="w-4 h-4" />
            <span>পুনরায় কুইজ দিন</span>
          </button>
        </div>
      )}
    </div>
  );
};
