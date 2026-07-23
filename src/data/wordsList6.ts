import { WordItem } from '../types';

export const WORDS_LIST_6: WordItem[] = [
  // -------------------------------------------------------------
  // Directions, Positions & Location (দিক ও অবস্থান)
  // -------------------------------------------------------------
  { id: 'w-291', jp: '上 [うえ]', romaji: 'Ue', bn: 'উপরে', syllableCount: 2, category: 'places', exampleJp: '机の 上です。', exampleBn: 'টেবিলের ওপর।' },
  { id: 'w-292', jp: '下 [した]', romaji: 'Shita', bn: 'নিচে', syllableCount: 2, category: 'places', exampleJp: 'ベッドの 下です。', exampleBn: 'বিছানার নিচে।' },
  { id: 'w-293', jp: '前 [まえ]', romaji: 'Mae', bn: 'সামনে', syllableCount: 2, category: 'places', exampleJp: '駅の 前です。', exampleBn: 'স্টেশনের সামনে।' },
  { id: 'w-294', jp: '後ろ [うしろ]', romaji: 'Ushiro', bn: 'পিছনে', syllableCount: 3, category: 'places', exampleJp: '学校の 後ろです。', exampleBn: 'স্কুলের পেছনে।' },
  { id: 'w-295', jp: '右 [みぎ]', romaji: 'Migi', bn: 'ডানে', syllableCount: 2, hasDakuten: true, category: 'places', exampleJp: '右に 曲がります。', exampleBn: 'ডানে মোড় নিন।' },
  { id: 'w-296', jp: '左 [ひだり]', romaji: 'Hidari', bn: 'বামে', syllableCount: 3, hasDakuten: true, category: 'places', exampleJp: '左側に あります。', exampleBn: 'বাম পাশে আছে।' },
  { id: 'w-297', jp: '中 [なか]', romaji: 'Naka', bn: 'ভেতরে', syllableCount: 2, category: 'places', exampleJp: '箱の 中です。', exampleBn: 'বাক্সের ভেতরে।' },
  { id: 'w-298', jp: '外 [そと]', romaji: 'Soto', bn: 'বাইরে', syllableCount: 2, category: 'places', exampleJp: '外は 寒いです。', exampleBn: 'বাইরে ঠান্ডা।' },
  { id: 'w-299', jp: '隣 [となり]', romaji: 'Tonari', bn: 'পাশে / সংলগ্ন', syllableCount: 3, category: 'places', exampleJp: '隣の 部屋です。', exampleBn: 'পাশের রুম।' },
  { id: 'w-300', jp: '近く [ちかく]', romaji: 'Chikaku', bn: 'কাছে / নিকটে', syllableCount: 3, category: 'places', exampleJp: '駅の 近くです。', exampleBn: 'স্টেশনের কাছে।' },
  { id: 'w-301', jp: '遠く [とおく]', romaji: 'Tooku', bn: 'দূরে', syllableCount: 3, category: 'places', exampleJp: '遠くに 山が 見えます。', exampleBn: 'দূরে পাহাড় দেখা যায়।' },
  { id: 'w-302', jp: '北 [きた]', romaji: 'Kita', bn: 'উত্তর দিক', syllableCount: 2, category: 'places', exampleJp: '日本の 北部です。', exampleBn: 'জাপানের উত্তরাঞ্চল।' },
  { id: 'w-303', jp: '南 [みなみ]', romaji: 'Minami', bn: 'দক্ষিণ দিক', syllableCount: 3, category: 'places', exampleJp: '南の 島です。', exampleBn: 'দক্ষিণের দ্বীপ।' },
  { id: 'w-304', jp: '東 [ひがし]', romaji: 'Higashi', bn: 'পূর্ব দিক', syllableCount: 3, hasDakuten: true, category: 'places', exampleJp: '東から 太陽が 昇ります。', exampleBn: 'পূর্ব দিকে সূর্য ওঠে।' },
  { id: 'w-305', jp: '西 [にし]', romaji: 'Nishi', bn: 'পশ্চিম দিক', syllableCount: 2, category: 'places', exampleJp: '西の 空です。', exampleBn: 'পশ্চিমের আকাশ।' },

  // -------------------------------------------------------------
  // Technology, Media & Modern Terms (প্রযুক্তি)
  // -------------------------------------------------------------
  { id: 'w-306', jp: 'インターネット [インターネット]', romaji: 'Intaanetto', bn: 'ইন্টারনেট', syllableCount: 5, category: 'items', exampleJp: 'インターネットで 調べます。', exampleBn: 'ইন্টারনেটে অনুসন্ধান করি।' },
  { id: 'w-307', jp: 'メール [メール]', romaji: 'Meeru', bn: 'ইমেইল', syllableCount: 3, category: 'items', exampleJp: 'メールを 送ります。', exampleBn: 'ইমেইল পাঠাই।' },
  { id: 'w-308', jp: '写真 [しゃしん]', romaji: 'Shashin', bn: 'ছবি / ফটোগ্রাফ', syllableCount: 3, category: 'items', exampleJp: '写真を 撮りましょう。', exampleBn: 'চলুন একটি ছবি তুলি।' },
  { id: 'w-309', jp: 'カメラ [カメラ]', romaji: 'Kamera', bn: 'ক্যামেরা', syllableCount: 3, category: 'items', exampleJp: '新しい カメラです。', exampleBn: 'নতুন ক্যামেরা।' },
  { id: 'w-310', jp: 'テレビ [テレビ]', romaji: 'Terebi', bn: 'টেলিভিশন', syllableCount: 3, hasDakuten: true, category: 'items', exampleJp: 'ニュースを テレビで 見ます。', exampleBn: 'টিভিতে খবর দেখি।' },
  { id: 'w-311', jp: 'ラジオ [ラジオ]', romaji: 'Rajio', bn: 'রেডিও', syllableCount: 3, hasDakuten: true, category: 'items', exampleJp: 'ラジオを 聞きます。', exampleBn: 'রেডিও শুনি।' },
  { id: 'w-312', jp: '新聞 [しんぶん]', romaji: 'Shinbun', bn: 'সংবাদপত্র / পেপার', syllableCount: 4, hasDakuten: true, category: 'items', exampleJp: '毎朝 新聞を 読みます。', exampleBn: 'প্রতি সকালে পেপার পড়ি।' },
  { id: 'w-313', jp: '雑誌 [ざっし]', romaji: 'Zasshi', bn: 'ম্যাগাজিন', syllableCount: 3, hasDakuten: true, category: 'items', exampleJp: 'ファッション 雑誌です。', exampleBn: 'ফ্যাশন ম্যাগাজিন।' },
  { id: 'w-314', jp: '辞書 [じしょ]', romaji: 'Jisho', bn: 'অভিধান / ডিকশনারি', syllableCount: 3, hasDakuten: true, category: 'items', exampleJp: '辞書を 引きます。', exampleBn: 'ডিকশনারি থেকে খুঁজি।' },
  { id: 'w-315', jp: 'ノート [ノート]', romaji: 'Nooto', bn: 'খাতা / নোটবুক', syllableCount: 3, category: 'items', exampleJp: 'ノートに メモします。', exampleBn: 'খাতায় লিখে রাখি।' },

  // -------------------------------------------------------------
  // Shopping, Finance & Services (কেনাকাটা)
  // -------------------------------------------------------------
  { id: 'w-316', jp: '値段 [ねだん]', romaji: 'Nedan', bn: 'দাম / মূল্য', syllableCount: 3, hasDakuten: true, category: 'items', exampleJp: '値段は いくらですか？', exampleBn: 'দাম কত?' },
  { id: 'w-317', jp: 'レジ [レジ]', romaji: 'Reji', bn: 'ক্যাশ কাউন্টার / রেজিস্টার', syllableCount: 2, hasDakuten: true, category: 'items', exampleJp: 'レジで 払います。', exampleBn: 'ক্যাশ কাউন্টারে বিল দিই।' },
  { id: 'w-318', jp: '割引 [わりびき]', romaji: 'Waribiki', bn: 'ডিসকাউন্ট / ছাড়', syllableCount: 4, hasDakuten: true, category: 'items', exampleJp: '50％ 割引です。', exampleBn: '৫০% ডিসকাউন্ট।' },
  { id: 'w-319', jp: '領収書 [りょうしゅうしょ]', romaji: 'Ryoushuusho', bn: 'রশিদ / মেমো', syllableCount: 5, category: 'items', exampleJp: '領収書を ください。', exampleBn: 'রশিদ দিন।' },
  { id: 'w-320', jp: 'カード [カード]', romaji: 'Kaado', bn: 'কার্ড (ক্রেডিট/ডেবিট)', syllableCount: 3, hasDakuten: true, category: 'items', exampleJp: 'カードで 払えますか？', exampleBn: 'কার্ডে পেমেন্ট করা যাবে?' },
];
