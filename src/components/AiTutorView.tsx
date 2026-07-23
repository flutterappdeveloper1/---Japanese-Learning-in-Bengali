import React, { useState } from 'react';
import { speakJapanese } from '../utils/audio';
import { Sparkles, Send, Bot, User, Volume2, Loader2, BookOpen, CheckCircle, Lightbulb } from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}

export const AiTutorView: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'ai',
      text: `কোন্নিচিওয়া (こんにちは)! আমি আপনার এআই জাপানি শিক্ষক (Sensei)। 
আপনার জাপানি ভাষা শেখার যেকোনো প্রশ্ন, বর্ণমালা, ব্যাকরণ, শব্দার্থ বা বাক্য গঠনের জন্য আমাকে প্রশ্ন করতে পারেন। 
উদাহরণস্বরূপ: "অফিসে কথা বলার জন্য ৫টি বাক্য দাও" অথবা "আমি বাজারে যাচ্ছি - এটির জাপানি অনুবাদ কি হবে?"`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const [inputPrompt, setInputPrompt] = useState<string>('');
  const [tutorMode, setTutorMode] = useState<'general' | 'sentence_breakdown' | 'practice_check'>('general');
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const presetQueries = [
    'জাপানি ও বাংলা বাক্য গঠনের প্রধান পার্থক্য কি?',
    'অফিসে ব্যবহারের জন্য ৫টি প্রয়োজনীয় জাপানি বাক্য ও অনুবাদ দাও',
    'হিরাগানা ও কাটাকানার মধ্যে সহজ পার্থক্য কি?',
    'আমার বাক্যটি সঠিক নাকি বলুন: 私は 日本語が 好きです',
  ];

  const handleSendMessage = async (textToSend?: string) => {
    const prompt = textToSend || inputPrompt;
    if (!prompt.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: prompt,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputPrompt('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/ai/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, mode: tutorMode }),
      });

      const data = await response.json();

      if (data.result) {
        const aiMsg: ChatMessage = {
          id: (Date.now() + 1).toString(),
          sender: 'ai',
          text: data.result,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
        setMessages((prev) => [...prev, aiMsg]);
      } else {
        const errorMsg: ChatMessage = {
          id: (Date.now() + 1).toString(),
          sender: 'ai',
          text: 'দুঃখিত, কোনো সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
        setMessages((prev) => [...prev, errorMsg]);
      }
    } catch (err) {
      console.error('Error fetching AI tutor:', err);
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: 'সার্ভারে সংযোগে সমস্যা হচ্ছে। আপনার ইন্টারনেট বা সিক্রেট কি চেক করুন।',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  // Helper to extract Japanese text snippets inside double quotes or Japanese characters for audio playback
  const handleSpeakSnippet = (fullText: string) => {
    const jpRegex = /[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FAF]+/g;
    const matches = fullText.match(jpRegex);
    if (matches && matches.length > 0) {
      speakJapanese(matches.slice(0, 3).join(' '));
    } else {
      speakJapanese(fullText.slice(0, 50));
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="bg-white border-2 border-indigo-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
        <div className="flex items-center gap-2 text-indigo-600 text-xs font-black uppercase tracking-widest">
          <Sparkles className="w-4 h-4 text-amber-500" />
          <span>Gemini Powered AI Japanese Sensei</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-indigo-950">
          জাপানি ভাষা শেখার এআই শিক্ষক (Sensei Tutor)
        </h1>
        <p className="text-stone-600 text-xs sm:text-sm max-w-3xl leading-relaxed font-medium">
          আপনার যেকোনো জাপানি বাক্য, ব্যাকরণ, শব্দার্থ, বা অনুবাদ পরীক্ষা করতে এআই শিক্ষককে বাংলায় প্রশ্ন করুন।
        </p>

        {/* Mode Buttons */}
        <div className="flex flex-wrap gap-2.5 pt-2 text-xs">
          <button
            onClick={() => setTutorMode('general')}
            className={`px-4 py-2 rounded-2xl font-black transition-all border-2 ${
              tutorMode === 'general'
                ? 'bg-amber-400 text-amber-950 border-amber-400 shadow-md shadow-amber-100'
                : 'bg-white border-indigo-100 text-indigo-950 hover:bg-indigo-50'
            }`}
          >
            সাধারণ প্রশ্ন ও ব্যাকরণ শিক্ষক
          </button>
          <button
            onClick={() => setTutorMode('sentence_breakdown')}
            className={`px-4 py-2 rounded-2xl font-black transition-all border-2 ${
              tutorMode === 'sentence_breakdown'
                ? 'bg-amber-400 text-amber-950 border-amber-400 shadow-md shadow-amber-100'
                : 'bg-white border-indigo-100 text-indigo-950 hover:bg-indigo-50'
            }`}
          >
            বাক্য বিশ্লেষণ (Sentence Breakdown)
          </button>
          <button
            onClick={() => setTutorMode('practice_check')}
            className={`px-4 py-2 rounded-2xl font-black transition-all border-2 ${
              tutorMode === 'practice_check'
                ? 'bg-amber-400 text-amber-950 border-amber-400 shadow-md shadow-amber-100'
                : 'bg-white border-indigo-100 text-indigo-950 hover:bg-indigo-50'
            }`}
          >
            বাক্য সংশোধন পরীক্ষা (Grammar Check)
          </button>
        </div>
      </div>

      {/* Preset Question Chips */}
      <div className="space-y-2">
        <span className="text-xs font-black text-stone-600 flex items-center gap-1">
          <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
          <span>দ্রুত প্রশ্ন করার নমুনা:</span>
        </span>
        <div className="flex flex-wrap gap-2">
          {presetQueries.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(q)}
              className="text-xs font-bold bg-white border-2 border-indigo-100 hover:border-indigo-300 text-indigo-950 px-4 py-2 rounded-2xl transition-all shadow-sm text-left hover:bg-indigo-50"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Messages Box */}
      <div className="bg-white border-2 border-indigo-100 rounded-3xl p-4 sm:p-6 shadow-sm min-h-[380px] max-h-[500px] overflow-y-auto space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start gap-3 ${
              msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'
            }`}
          >
            <div
              className={`w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0 text-white font-black shadow-md ${
                msg.sender === 'user'
                  ? 'bg-amber-500 text-amber-950'
                  : 'bg-indigo-600 text-white'
              }`}
            >
              {msg.sender === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
            </div>

            <div
              className={`max-w-[82%] rounded-3xl p-5 text-sm leading-relaxed whitespace-pre-line shadow-sm space-y-2 border-2 ${
                msg.sender === 'user'
                  ? 'bg-indigo-600 text-white border-indigo-600 rounded-tr-none'
                  : 'bg-yellow-50/50 border-indigo-100 text-indigo-950 rounded-tl-none font-medium'
              }`}
            >
              <div className="flex items-center justify-between gap-2 border-b border-indigo-100 pb-2 text-xs">
                <span className="font-black">
                  {msg.sender === 'user' ? 'আপনি' : 'জাপানি এআই শিক্ষক (Sensei)'}
                </span>
                <span className="text-[10px] font-bold opacity-70">{msg.timestamp}</span>
              </div>

              <div className="text-xs sm:text-sm font-medium">{msg.text}</div>

              {msg.sender === 'ai' && (
                <div className="pt-2 flex justify-end">
                  <button
                    onClick={() => handleSpeakSnippet(msg.text)}
                    className="text-xs font-black text-indigo-600 flex items-center gap-1.5 hover:underline bg-white px-3 py-1 rounded-full border border-indigo-100"
                  >
                    <Volume2 className="w-3.5 h-3.5 text-red-500" />
                    <span>জাপানি অংশ অডিও শুনুন</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex items-center gap-3 text-stone-600 text-xs font-bold p-3">
            <Loader2 className="w-5 h-5 animate-spin text-indigo-600" />
            <span>এআই শিক্ষক আপনার উত্তর তৈরি করছেন...</span>
          </div>
        )}
      </div>

      {/* Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage();
        }}
        className="flex gap-2"
      >
        <input
          type="text"
          placeholder="বাংলা বা জাপানি ভাষায় আপনার প্রশ্ন লিখুন..."
          value={inputPrompt}
          onChange={(e) => setInputPrompt(e.target.value)}
          className="flex-1 px-5 py-3.5 text-xs sm:text-sm rounded-2xl bg-white border-2 border-indigo-100 text-stone-900 focus:outline-none focus:border-indigo-500 font-medium shadow-sm"
        />
        <button
          type="submit"
          disabled={!inputPrompt.trim() || isLoading}
          className="px-6 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-black flex items-center gap-2 transition-all shadow-md shadow-indigo-200"
        >
          <span>পাঠান</span>
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
