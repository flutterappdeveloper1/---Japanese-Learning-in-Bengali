import React, { useState } from 'react';
import { useAuth, SubscriptionRequest } from '../context/AuthContext';
import {
  X,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  Clock,
  Phone,
  CreditCard,
  User as UserIcon,
  Copy,
  Check,
  Search,
  Filter,
  RefreshCw,
  Sparkles,
} from 'lucide-react';

export const AdminRequestsModal: React.FC = () => {
  const {
    isAdmin,
    isAdminModalOpen,
    closeAdminModal,
    pendingRequestsList,
    approveSubscriptionRequest,
    rejectSubscriptionRequest,
  } = useAuth();

  const [activeFilter, setActiveFilter] = useState<'pending' | 'approved' | 'rejected' | 'all'>('pending');
  const [searchTerm, setSearchTerm] = useState('');
  const [copiedTrxId, setCopiedTrxId] = useState<string | null>(null);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  if (!isAdminModalOpen || !isAdmin) return null;

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedTrxId(text);
    setTimeout(() => setCopiedTrxId(null), 2000);
  };

  const filteredRequests = pendingRequestsList.filter((req) => {
    const matchesFilter =
      activeFilter === 'all' ? true : req.status === activeFilter;
    const matchesSearch =
      req.userName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      req.userEmail?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      req.senderPhone?.includes(searchTerm) ||
      req.trxId?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      req.planName?.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const pendingCount = pendingRequestsList.filter((r) => r.status === 'pending').length;

  const handleApprove = async (req: SubscriptionRequest) => {
    setActionLoading(req.id);
    try {
      await approveSubscriptionRequest(req.id, req.uid, req.planName);
    } catch (err) {
      console.error('Approval failed:', err);
      alert('এপ্রুভ করতে ব্যর্থ হয়েছে। আবার চেষ্টা করুন।');
    } finally {
      setActionLoading(null);
    }
  };

  const handleReject = async (req: SubscriptionRequest) => {
    if (!confirm('আপনি কি নিশ্চিত যে এই পেমেন্ট অনুরোধটি বাতিল করতে চান?')) return;
    setActionLoading(req.id);
    try {
      await rejectSubscriptionRequest(req.id, req.uid);
    } catch (err) {
      console.error('Reject failed:', err);
      alert('বাতিল করতে ব্যর্থ হয়েছে। আবার চেষ্টা করুন।');
    } finally {
      setActionLoading(null);
    }
  };

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-stone-900/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-3xl bg-white border-4 border-yellow-300 rounded-3xl shadow-2xl overflow-hidden text-stone-900 max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-950 via-indigo-950 to-purple-900 p-6 text-white relative shrink-0 border-b-2 border-yellow-400">
          <button
            onClick={closeAdminModal}
            className="absolute right-4 top-4 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3">
            <div className="p-3 bg-yellow-400 text-indigo-950 rounded-2xl shadow-lg border-2 border-yellow-300">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-yellow-400 text-indigo-950 font-black text-[10px] uppercase tracking-wider">
                  Admin Control Panel
                </span>
                <span className="text-xs text-yellow-300 font-bold flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> সাবস্ক্রিপশন ম্যানজমেন্ট
                </span>
              </div>
              <h2 className="text-xl font-black text-white mt-1">
                পেমেন্ট ও সাবস্ক্রিপশন এপ্রুভাল প্যানেল
              </h2>
            </div>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="p-4 bg-stone-50 border-b border-stone-200 shrink-0 space-y-3">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            {/* Filter Tabs */}
            <div className="flex items-center gap-1 bg-stone-200/80 p-1 rounded-2xl w-full sm:w-auto text-xs font-bold">
              {[
                { id: 'pending', label: `পেন্ডিং (${pendingCount})`, color: 'bg-amber-400 text-stone-950' },
                { id: 'approved', label: 'অনুমোদিত', color: 'bg-emerald-600 text-white' },
                { id: 'rejected', label: 'বাতিলকৃত', color: 'bg-red-600 text-white' },
                { id: 'all', label: 'সকল রিকোয়েস্ট', color: 'bg-indigo-950 text-white' },
              ].map((tab) => {
                const isActive = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveFilter(tab.id as any)}
                    className={`px-3 py-1.5 rounded-xl transition-all ${
                      isActive ? `${tab.color} font-black shadow-sm` : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Search Input */}
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
              <input
                type="text"
                placeholder="নাম, ফোন বা TrxID সার্চ..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl border-2 border-stone-200 focus:border-indigo-600 focus:outline-none bg-white font-medium"
              />
            </div>
          </div>
        </div>

        {/* Request List */}
        <div className="p-6 overflow-y-auto flex-1 space-y-4">
          {filteredRequests.length === 0 ? (
            <div className="py-12 text-center text-stone-400 space-y-2">
              <Clock className="w-12 h-12 mx-auto text-stone-300" />
              <p className="text-sm font-black text-stone-600">কোন পেমেন্ট অনুরোধ পাওয়া যায়নি</p>
              <p className="text-xs font-medium">এখানে ব্যবহারকারীদের পাঠানো পেমেন্ট ট্রানজেকশন ফিল্টার অনুযায়ী প্রদর্শিত হবে।</p>
            </div>
          ) : (
            filteredRequests.map((req) => (
              <div
                key={req.id}
                className={`p-5 rounded-2xl border-2 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                  req.status === 'pending'
                    ? 'bg-amber-50/60 border-amber-300 shadow-sm'
                    : req.status === 'approved'
                    ? 'bg-emerald-50/50 border-emerald-200'
                    : 'bg-stone-50 border-stone-200 opacity-75'
                }`}
              >
                {/* User & Request Info */}
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                        req.status === 'pending'
                          ? 'bg-amber-400 text-amber-950 animate-pulse'
                          : req.status === 'approved'
                          ? 'bg-emerald-600 text-white'
                          : 'bg-red-600 text-white'
                      }`}
                    >
                      {req.status === 'pending'
                        ? '⏳ পেন্ডিং এপ্রুভাল'
                        : req.status === 'approved'
                        ? '✓ অনুমোদিত (Approved)'
                        : '✕ বাতিলকৃত (Rejected)'}
                    </span>

                    <span className="px-2.5 py-0.5 rounded-full bg-indigo-950 text-yellow-300 text-[10px] font-black">
                      {req.planName} ({req.price})
                    </span>

                    <span className="text-[10px] text-stone-400 font-bold ml-auto sm:ml-0">
                      {req.createdAt ? new Date(req.createdAt).toLocaleString('bn-BD') : ''}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-1">
                    {/* User Details */}
                    <div className="p-3 bg-white border border-stone-200 rounded-xl space-y-1">
                      <p className="font-extrabold text-stone-900 flex items-center gap-1.5">
                        <UserIcon className="w-3.5 h-3.5 text-indigo-600" />
                        <span>{req.userName}</span>
                      </p>
                      <p className="text-[11px] text-stone-500 font-mono truncate">
                        {req.userEmail || req.userPhone || 'ইমেইল বিহীন'}
                      </p>
                    </div>

                    {/* Payment Details */}
                    <div className="p-3 bg-white border border-stone-200 rounded-xl space-y-1">
                      <p className="font-bold text-stone-800 flex items-center justify-between">
                        <span className="flex items-center gap-1">
                          <Phone className="w-3.5 h-3.5 text-pink-600" />
                          <span>প্রেরিত নম্বর:</span>
                        </span>
                        <span className="font-mono font-black text-indigo-950">{req.senderPhone}</span>
                      </p>
                      <p className="font-bold text-stone-800 flex items-center justify-between">
                        <span className="flex items-center gap-1">
                          <CreditCard className="w-3.5 h-3.5 text-indigo-600" />
                          <span>মেথড:</span>
                        </span>
                        <span className="font-black uppercase text-xs text-stone-900">{req.paymentMethod}</span>
                      </p>
                    </div>
                  </div>

                  {/* Trx ID Highlight */}
                  <div className="p-2.5 bg-indigo-950 text-white rounded-xl flex items-center justify-between gap-2 border border-yellow-300">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] uppercase tracking-wider font-extrabold text-yellow-300">
                        TrxID:
                      </span>
                      <span className="font-mono font-black text-sm tracking-widest text-white">
                        {req.trxId}
                      </span>
                    </div>
                    <button
                      onClick={() => handleCopy(req.trxId)}
                      className="p-1 px-2.5 bg-white/10 hover:bg-white/20 rounded-lg text-[10px] font-bold text-yellow-300 flex items-center gap-1 transition-all"
                    >
                      {copiedTrxId === req.trxId ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-400" />
                          <span>কপি হয়েছে</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>কপি TrxID</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex md:flex-col gap-2 shrink-0 justify-end">
                  {req.status === 'pending' ? (
                    <>
                      <button
                        disabled={actionLoading === req.id}
                        onClick={() => handleApprove(req)}
                        className="flex-1 md:flex-initial py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-black text-xs transition-all shadow-md flex items-center justify-center gap-1.5 disabled:opacity-50"
                      >
                        {actionLoading === req.id ? (
                          <RefreshCw className="w-4 h-4 animate-spin" />
                        ) : (
                          <CheckCircle2 className="w-4 h-4" />
                        )}
                        <span>এপ্রুভ করুন (Approve)</span>
                      </button>

                      <button
                        disabled={actionLoading === req.id}
                        onClick={() => handleReject(req)}
                        className="flex-1 md:flex-initial py-2.5 px-4 bg-red-600 hover:bg-red-700 text-white rounded-xl font-black text-xs transition-all shadow-sm flex items-center justify-center gap-1.5 disabled:opacity-50"
                      >
                        <XCircle className="w-4 h-4" />
                        <span>বাতিল করুন (Reject)</span>
                      </button>
                    </>
                  ) : req.status === 'approved' ? (
                    <div className="px-3 py-2 bg-emerald-100 text-emerald-800 rounded-xl text-xs font-black flex items-center gap-1 justify-center">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>প্রো আনলকড</span>
                    </div>
                  ) : (
                    <div className="px-3 py-2 bg-red-100 text-red-800 rounded-xl text-xs font-black flex items-center gap-1 justify-center">
                      <XCircle className="w-4 h-4 text-red-600" />
                      <span>বাতিল করা হয়েছে</span>
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-stone-100 border-t border-stone-200 text-center text-[10px] text-stone-500 font-bold shrink-0">
          🛡️ এডমিন এপ্রুভালের সাথে সাথে ব্যবহারকারীর একাউন্ট সাথে সাথেই প্রো মেম্বারশিপে আপডেট হবে।
        </div>
      </div>
    </div>
  );
};
