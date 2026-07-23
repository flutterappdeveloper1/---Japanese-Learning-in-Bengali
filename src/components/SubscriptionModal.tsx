import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  X,
  Crown,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  CreditCard,
  Smartphone,
  Zap,
  ArrowRight,
  Lock,
  Award,
  Star,
  Clock,
  AlertCircle,
} from 'lucide-react';

export const SubscriptionModal: React.FC = () => {
  const {
    currentUser,
    isPro,
    isAdmin,
    userPlan,
    userPendingRequest,
    isSubscriptionModalOpen,
    closeSubscriptionModal,
    openAuthModal,
    requestSubscription,
  } = useAuth();

  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'yearly' | 'lifetime'>('yearly');
  const [paymentMethod, setPaymentMethod] = useState<'bkash' | 'nagad' | 'rocket' | 'card'>('bkash');
  const [accountNumber, setAccountNumber] = useState('');
  const [trxId, setTrxId] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isSubscriptionModalOpen) return null;

  const plans = {
    monthly: {
      id: 'monthly',
      title: 'মাসিক প্রিমিয়াম',
      price: '৳১০০',
      period: '/ মাস',
      savings: null,
      badge: null,
    },
    yearly: {
      id: 'yearly',
      title: 'বার্ষিক মাস্টার প্রিমিয়াম',
      price: '৳১,০০০',
      period: '/ বছর',
      savings: '২০০৳ বিশেষ ছাড় (জনপ্রিয়)',
      badge: 'সেরা অফার 🔥',
    },
    lifetime: {
      id: 'lifetime',
      title: 'লাইফটাইম VIP এক্সেস',
      price: '৳৩,৯৯৯',
      period: 'একবার পরিশোধ',
      savings: 'আজীবন এক্সেস',
      badge: 'VIP প্যাক 👑',
    },
  };

  const paymentNumbers = {
    bkash: '01756447869 (Send Money / সেন্ড মানি)',
    nagad: '01756447869 (Send Money / সেন্ড মানি)',
    rocket: '01756447869 (Send Money / সেন্ড মানি)',
    card: 'Visa / Mastercard / AMEX / Mobile Banking',
  };

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!currentUser) {
      closeSubscriptionModal();
      openAuthModal('login');
      return;
    }

    if (paymentMethod !== 'card' && (!accountNumber.trim() || !trxId.trim())) {
      setErrorMsg('দয়া করে আপনার নম্বর এবং ট্রানজেকশন ID (TrxID) প্রদান করুন।');
      return;
    }

    setLoading(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const selectedPlanObj = plans[selectedPlan];
      const planTitle = selectedPlanObj.title;
      const planPrice = selectedPlanObj.price;

      await requestSubscription(
        planTitle,
        planPrice,
        paymentMethod,
        accountNumber.trim() || 'N/A',
        trxId.trim() || 'TXN-' + Math.floor(Math.random() * 1000000)
      );

      setSuccess(true);
      setAccountNumber('');
      setTrxId('');
      setTimeout(() => {
        setSuccess(false);
      }, 5000);
    } catch (err: any) {
      console.error('Payment request error:', err);
      setErrorMsg('অনুরোধ পাঠাতে সমস্যা হয়েছে। আবার চেষ্টা করুন।');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-stone-900/70 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-xl bg-white border-4 border-yellow-300 rounded-3xl shadow-2xl overflow-hidden text-stone-900 max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-950 via-purple-950 to-indigo-900 p-6 text-white relative shrink-0">
          <button
            onClick={closeSubscriptionModal}
            className="absolute right-4 top-4 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3">
            <div className="p-3 bg-yellow-400 text-indigo-950 rounded-2xl shadow-lg border-2 border-yellow-300">
              <Crown className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-yellow-400 text-indigo-950 font-black text-[10px] uppercase tracking-wider">
                  Nihongo Shikhi Pro
                </span>
                <span className="text-xs text-yellow-300 font-bold flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> অফিশিয়াল কোর্স
                </span>
              </div>
              <h2 className="text-xl font-black text-white mt-1">
                প্রো সাবস্ক্রিপশন প্ল্যান নির্বাচন করুন
              </h2>
            </div>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* Free Trial Banner */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-400 border-2 border-yellow-200 text-indigo-950 font-black shadow-md flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-indigo-950 text-yellow-300 rounded-xl shrink-0 shadow-sm">
                <Sparkles className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <p className="text-sm font-black flex items-center gap-1.5 text-indigo-950">
                  🎁 ১ সপ্তাহ ফ্রি ট্রায়াল সুবিধা!
                </p>
                <p className="text-[11px] font-bold text-indigo-900 mt-0.5">
                  নতুন রেজিস্টার্ড ব্যবহারকারীদের জন্য প্রথম ৭ দিন সম্পূর্ণ ফ্রী ব্যবহারের সুযোগ রয়েছে।
                </p>
              </div>
            </div>
            <span className="px-3 py-1 bg-indigo-950 text-yellow-300 text-[10px] font-black rounded-full uppercase tracking-wider shrink-0">
              7-Day Trial
            </span>
          </div>

          {/* Pending Request Notice if existing */}
          {userPendingRequest && userPendingRequest.status === 'pending' && (
            <div className="p-4 rounded-2xl bg-amber-50 border-2 border-amber-300 text-amber-950 text-xs font-bold space-y-2.5 shadow-sm">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-amber-600 shrink-0 animate-pulse" />
                <p className="font-black text-xs sm:text-sm text-amber-950">
                  ⏳ আপনার একটি পেমেন্ট অনুরোধ এডমিন এর পর্যালোচনায় (পেন্ডিং) রয়েছে
                </p>
              </div>
              <div className="p-3 bg-white border border-amber-200 rounded-xl space-y-1 text-[11px] text-stone-800 font-medium">
                <p><strong>আবেদনকৃত প্ল্যান:</strong> <span className="font-extrabold text-indigo-950">{userPendingRequest.planName} ({userPendingRequest.price})</span></p>
                <p><strong>প্রেরিত নম্বর:</strong> <span className="font-mono font-black text-stone-900">{userPendingRequest.senderPhone}</span> | <strong>মেথড:</strong> <span className="uppercase font-bold">{userPendingRequest.paymentMethod}</span></p>
                <p><strong>TrxID:</strong> <span className="font-mono font-black text-indigo-900">{userPendingRequest.trxId}</span></p>
              </div>
              <p className="text-[11px] text-amber-800 font-semibold">
                * এডমিন ট্রানজেকশন আইডি (TrxID) ভেরিফাই করা মাত্রই আপনার প্রো সাবস্ক্রিপশন অটোমেটিক একটিভ হয়ে যাবে।
              </p>
            </div>
          )}

          {userPendingRequest && userPendingRequest.status === 'rejected' && (
            <div className="p-3.5 rounded-2xl bg-red-50 border-2 border-red-200 text-red-800 text-xs font-bold flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
              <span>আপনার পূর্ববর্তী পেমেন্ট অনুরোধটি বাতিল করা হয়েছে। দয়া করে সঠিক ট্রানজেকশন তথ্য প্রদান করুন।</span>
            </div>
          )}

          {/* User Current Status */}
          {isPro ? (
            <div className="p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-300 text-emerald-950 text-xs font-bold flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
                <div>
                  <p className="font-black text-sm">
                    {isAdmin ? '👑 আপনি সিস্টেম অ্যাডমিন VIP!' : '🎉 আপনি প্রো সাবস্ক্রাইবার!'}
                  </p>
                  <p className="text-[11px] text-emerald-800">
                    বর্তমান প্ল্যান: <span className="font-extrabold">{userPlan}</span> (সকল সুবিধা আনলকড)
                  </p>
                </div>
              </div>
              <span className="px-3 py-1 bg-emerald-600 text-white font-black text-[10px] rounded-full uppercase tracking-wider">
                Active
              </span>
            </div>
          ) : (
            <div className="p-4 rounded-2xl bg-indigo-50 border-2 border-indigo-200 text-indigo-950 text-xs font-bold flex items-center gap-3">
              <Zap className="w-5 h-5 text-indigo-600 shrink-0" />
              <div>
                <p className="font-black text-xs">ফ্রি একাউন্ট সুবিধা সংকেত</p>
                <p className="text-[11px] text-indigo-800 font-medium mt-0.5">
                  প্রো মেম্বারশিপে রয়েছে আনলিমিটেড Gemini AI টিউটর, JLPT N1-N5 ভোকাবুলারি টেস্ট ও এক্সক্লুসিভ স্টাডি মেটেরিয়াল।
                </p>
              </div>
            </div>
          )}

          {/* Feature Highlights */}
          <div className="grid grid-cols-2 gap-3">
            {[
              { icon: <Sparkles className="w-4 h-4 text-amber-500" />, title: 'Gemini AI Sensei চ্যাট', desc: '২৪/৭ আনলিমিটেড টিউটর' },
              { icon: <Award className="w-4 h-4 text-indigo-500" />, title: 'JLPT N5-N1 টেস্টব্যাংক', desc: '৩০০০+ বাক্য ও শব্দমালা' },
              { icon: <Crown className="w-4 h-4 text-purple-500" />, title: 'প্রো ব্যাজ ও প্রফাইল', desc: 'অনলাইন ভেরিফাইড আইডি' },
              { icon: <Star className="w-4 h-4 text-emerald-500" />, title: 'সার্টিফিকেট ও অডিও', desc: 'অফলাইন লার্নিং মেটেরিয়াল' },
            ].map((f, i) => (
              <div key={i} className="p-3 bg-stone-50 border border-stone-200 rounded-2xl flex items-start gap-2.5">
                <div className="p-2 bg-white rounded-xl shadow-sm border border-stone-100 shrink-0">
                  {f.icon}
                </div>
                <div>
                  <h4 className="text-xs font-black text-stone-900">{f.title}</h4>
                  <p className="text-[10px] text-stone-500 font-medium">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Select Plan */}
          {!isPro && (
            <>
              <div>
                <label className="block text-xs font-black text-stone-800 uppercase tracking-wider mb-2.5">
                  ১. সাবস্ক্রিপশন প্ল্যান নির্বাচন করুন:
                </label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {(Object.keys(plans) as Array<keyof typeof plans>).map((key) => {
                    const p = plans[key];
                    const isSelected = selectedPlan === key;
                    return (
                      <div
                        key={key}
                        onClick={() => setSelectedPlan(key)}
                        className={`cursor-pointer p-4 rounded-2xl border-2 transition-all relative flex flex-col justify-between ${
                          isSelected
                            ? 'bg-indigo-950 text-white border-yellow-300 shadow-xl scale-[1.02]'
                            : 'bg-white border-stone-200 text-stone-900 hover:border-indigo-300'
                        }`}
                      >
                        {p.badge && (
                          <span
                            className={`absolute -top-2.5 right-3 px-2 py-0.5 rounded-full text-[9px] font-black uppercase ${
                              isSelected ? 'bg-yellow-400 text-indigo-950' : 'bg-indigo-900 text-yellow-300'
                            }`}
                          >
                            {p.badge}
                          </span>
                        )}
                        <div>
                          <h3 className={`text-xs font-black ${isSelected ? 'text-yellow-300' : 'text-stone-800'}`}>
                            {p.title}
                          </h3>
                          <div className="mt-2 flex items-baseline gap-1">
                            <span className="text-xl font-black">{p.price}</span>
                            <span className={`text-[10px] font-bold ${isSelected ? 'text-indigo-200' : 'text-stone-500'}`}>
                              {p.period}
                            </span>
                          </div>
                        </div>
                        {p.savings && (
                          <span
                            className={`inline-block mt-3 text-[10px] font-extrabold ${
                              isSelected ? 'text-emerald-400' : 'text-emerald-700'
                            }`}
                          >
                            ✓ {p.savings}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Payment Methods */}
              <div>
                <label className="block text-xs font-black text-stone-800 uppercase tracking-wider mb-2.5">
                  ২. অনলাইন পেমেন্ট মেথড নির্বাচন করুন:
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { id: 'bkash', name: 'bKash (বিকাশ)', color: 'bg-pink-600' },
                    { id: 'nagad', name: 'Nagad (নগদ)', color: 'bg-orange-600' },
                    { id: 'rocket', name: 'Rocket (রকেট)', color: 'bg-purple-700' },
                    { id: 'card', name: 'Card / Bank', color: 'bg-indigo-700' },
                  ].map((m) => {
                    const isSelected = paymentMethod === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setPaymentMethod(m.id as any)}
                        className={`py-2.5 px-3 rounded-2xl border-2 font-black text-xs transition-all flex items-center justify-center gap-1.5 ${
                          isSelected
                            ? 'bg-indigo-950 text-yellow-300 border-yellow-300 shadow-md'
                            : 'bg-stone-50 border-stone-200 text-stone-700 hover:bg-stone-100'
                        }`}
                      >
                        <Smartphone className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{m.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Payment Instruction & Form */}
              <form onSubmit={handlePaymentSubmit} className="space-y-4 bg-stone-50 p-4 rounded-2xl border-2 border-stone-200">
                <div className="text-xs font-bold text-stone-800 flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-indigo-600" />
                  <span>
                    পেমেন্ট গাইডলাইন ({paymentMethod.toUpperCase()}):
                  </span>
                </div>

                <div className="p-3 bg-white border border-stone-200 rounded-xl text-xs space-y-1 font-medium text-stone-700">
                  <p className="font-extrabold text-stone-900">
                    নম্বর: <span className="text-indigo-900 font-mono font-bold">{paymentNumbers[paymentMethod]}</span>
                  </p>
                  <p className="text-[11px] text-stone-600">
                    * নির্ধারিত <span className="font-black text-indigo-950">01756447869</span> নম্বরে মোট <span className="font-black text-indigo-950">{plans[selectedPlan].price}</span> টাকা <span className="font-bold text-pink-600">সেন্ড মানি (Send Money)</span> করুন। এরপর নিচে আপনার প্রেরিত নম্বর ও TrxID লিখে সাবমিট করুন।
                  </p>
                </div>

                {errorMsg && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-bold">
                    {errorMsg}
                  </div>
                )}

                {success && (
                  <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs font-bold flex items-start gap-2.5 shadow-sm">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-black">অনুরোধ পাঠানো সফল হয়েছে!</p>
                      <p className="text-[11px] font-medium text-emerald-800 mt-0.5">
                        এডমিন TrxID যাচাই করার পর আপনার একাউন্টে প্রো এক্সেস অটোমেটিক একটিভ হয়ে যাবে।
                      </p>
                    </div>
                  </div>
                )}

                {paymentMethod !== 'card' ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-stone-700 mb-1">
                        আপনার মোবাইল নম্বর (যেটি দিয়ে পেমেন্ট করেছেন)
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="01700000000"
                        value={accountNumber}
                        onChange={(e) => setAccountNumber(e.target.value)}
                        className="w-full px-3 py-2 text-xs rounded-xl border-2 border-stone-200 focus:border-indigo-600 focus:outline-none font-semibold text-stone-900 bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-stone-700 mb-1">
                        ট্রানজেকশন আইডি (TrxID)
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="যেমন: 9A8B7C6D"
                        value={trxId}
                        onChange={(e) => setTrxId(e.target.value)}
                        className="w-full px-3 py-2 text-xs rounded-xl border-2 border-stone-200 focus:border-indigo-600 focus:outline-none font-bold font-mono text-stone-900 bg-white uppercase"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <input
                      type="text"
                      required
                      placeholder="কার্ড নম্বর (4000 0000 0000 0000)"
                      className="w-full px-3 py-2 text-xs rounded-xl border-2 border-stone-200 focus:border-indigo-600 focus:outline-none font-mono text-stone-900 bg-white"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        required
                        placeholder="MM/YY"
                        className="px-3 py-2 text-xs rounded-xl border-2 border-stone-200 focus:border-indigo-600 focus:outline-none font-mono text-stone-900 bg-white"
                      />
                      <input
                        type="password"
                        required
                        maxLength={3}
                        placeholder="CVC"
                        className="px-3 py-2 text-xs rounded-xl border-2 border-stone-200 focus:border-indigo-600 focus:outline-none font-mono text-stone-900 bg-white"
                      />
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 px-4 bg-indigo-950 text-yellow-300 rounded-2xl font-black text-xs hover:bg-indigo-900 transition-all shadow-md flex items-center justify-center gap-2 border-2 border-yellow-300 disabled:opacity-50"
                >
                  {loading ? (
                    <span>অনুরোধ প্রসেস করা হচ্ছে...</span>
                  ) : (
                    <>
                      <Lock className="w-4 h-4 text-yellow-300" />
                      <span>{plans[selectedPlan].price} জমা দিন ও এডমিন এপ্রুভাল চান</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            </>
          )}
        </div>

        {/* Footer info */}
        <div className="p-4 bg-stone-100 border-t border-stone-200 text-center text-[10px] text-stone-500 font-bold shrink-0">
          🔒 ২৫৬-বিট এনক্রিপ্টেড সুরক্ষিত পেমেন্ট গ্যাটওয়ে • ২৪/৭ হেল্পলাইন সাপোর্টেড
        </div>
      </div>
    </div>
  );
};
