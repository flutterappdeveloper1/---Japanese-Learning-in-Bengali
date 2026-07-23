import { WordItem } from '../types';

export const WORDS_LIST_4: WordItem[] = [
  // -------------------------------------------------------------
  // More Essential Verbs (গুরুত্বপূর্ণ ক্রিয়া)
  // -------------------------------------------------------------
  { id: 'w-216', jp: '遊ぶ [あそぶ]', romaji: 'Asobu', bn: 'খেলা করা / ঘুরে বেড়ানো', syllableCount: 3, hasDakuten: true, category: 'verbs', exampleJp: '公園で 遊びます。', exampleBn: 'পার্কে খেলা করি।' },
  { id: 'w-217', jp: '手伝う [てつだう]', romaji: 'Tetsudau', bn: 'সাহায্য করা', syllableCount: 4, hasDakuten: true, category: 'verbs', exampleJp: '仕事を 手伝います。', exampleBn: 'কাজে সাহায্য করি।' },
  { id: 'w-218', jp: '忘れる [わすれる]', romaji: 'Wasureru', bn: 'ভুলে যাওয়া', syllableCount: 4, category: 'verbs', exampleJp: '名前を 忘れました。', exampleBn: 'নাম ভুলে গেছি।' },
  { id: 'w-219', jp: '覚える [おぼえる]', romaji: 'Oboeru', bn: 'মনে রাখা / মুখস্থ করা', syllableCount: 4, hasDakuten: true, category: 'verbs', exampleJp: '単語を 覚えます。', exampleBn: 'শব্দ মুখস্থ করি।' },
  { id: 'w-220', jp: '探す [さがす]', romaji: 'Sagasu', bn: 'খোঁজা', syllableCount: 3, category: 'verbs', exampleJp: '鍵を 探しています。', exampleBn: 'চাবি খুঁজছি।' },
  { id: 'w-221', jp: '払う [はらう]', romaji: 'Harau', bn: 'পরিশোধ করা', syllableCount: 3, category: 'verbs', exampleJp: '現金で 払います。', exampleBn: 'নগদে পরিশোধ করি।' },
  { id: 'w-222', jp: '置く [おく]', romaji: 'Oku', bn: 'রাখা', syllableCount: 2, category: 'verbs', exampleJp: 'ここに 置いてください。', exampleBn: 'এখানে রাখুন।' },
  { id: 'w-223', jp: '持つ [もつ]', romaji: 'Motsu', bn: 'বহন করা / থাকা', syllableCount: 2, category: 'verbs', exampleJp: 'カバンを 持ちます。', exampleBn: 'ব্যাগ বহন করছি।' },
  { id: 'w-224', jp: '脱ぐ [ぬぐ]', romaji: 'Nugu', bn: 'খোলা (জুতো/কাপড়)', syllableCount: 2, hasDakuten: true, category: 'verbs', exampleJp: '靴を 脱ぎます。', exampleBn: 'জুতো খুলি।' },
  { id: 'w-225', jp: '着る [きる]', romaji: 'Kiru', bn: 'পরা (উপরের পোশাক)', syllableCount: 2, category: 'verbs', exampleJp: 'シャツを 着ます。', exampleBn: 'শার্ট পরি।' },
  { id: 'w-226', jp: '履く [はく]', romaji: 'Haku', bn: 'পরা (প্যান্ট/জুতো)', syllableCount: 2, category: 'verbs', exampleJp: 'ズボンを 履きます。', exampleBn: 'প্যান্ট পরি।' },
  { id: 'w-227', jp: '登る [のぼる]', romaji: 'Noboru', bn: 'চড়া / ওঠা', syllableCount: 3, category: 'verbs', exampleJp: '山に 登ります。', exampleBn: 'পাহাড়ে চড়ি।' },
  { id: 'w-228', jp: '降りる [おりる]', romaji: 'Oriru', bn: 'নামা (যানবাহন থেকে)', syllableCount: 3, category: 'verbs', exampleJp: '電車を 降ります。', exampleBn: 'ট্রেন থেকে নামি।' },
  { id: 'w-229', jp: '乗る [のる]', romaji: 'Noru', bn: 'ওঠা (যানবাহনে)', syllableCount: 2, category: 'verbs', exampleJp: 'バスに 乗ります。', exampleBn: 'বাসে উঠি।' },
  { id: 'w-230', jp: '歌う [うたう]', romaji: 'Utau', bn: 'গান গাওয়া', syllableCount: 3, category: 'verbs', exampleJp: '歌を 歌います。', exampleBn: 'গান গাই।' },
  { id: 'w-231', jp: '踊る [おどる]', romaji: 'Odoru', bn: 'নাচা', syllableCount: 3, hasDakuten: true, category: 'verbs', exampleJp: '楽しく 踊ります。', exampleBn: 'আনন্দে নাচি।' },
  { id: 'w-232', jp: '笑う [わらう]', romaji: 'Warau', bn: 'হাসা', syllableCount: 3, category: 'verbs', exampleJp: 'みんなで 笑います。', exampleBn: 'সবাই মিলে হাসি।' },
  { id: 'w-233', jp: '泣く [なく]', romaji: 'Naku', bn: 'কান্না করা', syllableCount: 2, category: 'verbs', exampleJp: '赤ちゃんが 泣きます。', exampleBn: 'বাচ্চাটি কাঁদছে।' },
  { id: 'w-234', jp: '住む [すむ]', romaji: 'Sumu', bn: 'বাস করা', syllableCount: 2, category: 'verbs', exampleJp: '東京に 住んでいます。', exampleBn: 'টোকিওতে বাস করি।' },
  { id: 'w-235', jp: '働く [はたらく]', romaji: 'Hataraku', bn: 'কাজ করা / চাকরি করা', syllableCount: 4, category: 'verbs', exampleJp: '工場で 働きます。', exampleBn: 'কারখানায় কাজ করি।' },

  // -------------------------------------------------------------
  // Work, Business & Industry (কর্মক্ষেত্র)
  // -------------------------------------------------------------
  { id: 'w-236', jp: '仕事 [しごと]', romaji: 'Shigoto', bn: 'কাজ / চাকরি', syllableCount: 3, hasDakuten: true, category: 'work', exampleJp: '大切な 仕事です。', exampleBn: 'গুরুত্বপূর্ণ কাজ।' },
  { id: 'w-237', jp: '工場 [こうじょう]', romaji: 'Koujou', bn: 'কারখানা / ফ্যাক্টরি', syllableCount: 4, hasDakuten: true, category: 'work', exampleJp: '自動車 工場です。', exampleBn: 'গাড়ির কারখানা।' },
  { id: 'w-238', jp: '事務所 [じむしょ]', romaji: 'Jimusho', bn: 'অফিস / কার্যালয়', syllableCount: 4, hasDakuten: true, category: 'work', exampleJp: '事務所で 会議を します。', exampleBn: 'অফিসে মিটিং করছি।' },
  { id: 'w-239', jp: '会議 [かいぎ]', romaji: 'Kaigi', bn: 'সভা / মিটিং', syllableCount: 3, hasDakuten: true, category: 'work', exampleJp: '10時から 会議です。', exampleBn: '১০টা থেকে মিটিং।' },
  { id: 'w-240', jp: '社長 [しゃちょう]', romaji: 'Shachou', bn: 'প্রেসিডেন্ট / সিইও', syllableCount: 4, category: 'work', exampleJp: '社長の 挨拶です。', exampleBn: 'প্রেসিডেন্টের বক্তব্য।' },
  { id: 'w-241', jp: '部長 [ぶちょう]', romaji: 'Buchou', bn: 'ডিパートমেন্ট হেড / ম্যানেজার', syllableCount: 4, hasDakuten: true, category: 'work', exampleJp: '部長に 報告します。', exampleBn: 'ম্যানেজারকে রিপোর্ট দিচ্ছি।' },
  { id: 'w-242', jp: '書類 [しょるい]', romaji: 'Shorui', bn: 'কাগজপত্র / ডকুমেন্ট', syllableCount: 3, category: 'work', exampleJp: '書類を 確認します。', exampleBn: 'ডকুমেন্ট চেক করছি।' },
  { id: 'w-243', jp: '安全 [あんぜん]', romaji: 'Anzen', bn: 'নিরাপত্তা', syllableCount: 4, category: 'work', exampleJp: '安全 第一です。', exampleBn: 'নিরাপত্তা সর্বাগ্রে।' },
  { id: 'w-244', jp: '危険 [きけん]', romaji: 'Kiken', bn: 'বিপদ / বিপজ্জনক', syllableCount: 3, category: 'work', exampleJp: 'ここは 危険です。', exampleBn: 'এই জায়গাটি বিপজ্জনক।' },
  { id: 'w-245', jp: '注意 [ちゅうい]', romaji: 'Chuui', bn: 'সতর্কতা', syllableCount: 3, category: 'work', exampleJp: '足元に 注意してください。', exampleBn: 'পায়ের দিকে খেয়াল রাখুন।' },
  { id: 'w-246', jp: '残業 [ざんぎょう]', romaji: 'Zangyou', bn: 'ওভারটাইম কাজ', syllableCount: 4, hasDakuten: true, category: 'work', exampleJp: '今日は 残業します。', exampleBn: 'আজ ওভারটাইম করব।' },
  { id: 'w-247', jp: '給料 [きゅうりょう]', romaji: 'Kyuuryou', bn: 'বেতন', syllableCount: 4, category: 'work', exampleJp: '給料日です。', exampleBn: 'আজ বেতনের দিন।' },
  { id: 'w-248', jp: '休み [やすみ]', romaji: 'Yasumi', bn: 'ছুটি / বিশ্রাম', syllableCount: 3, category: 'work', exampleJp: '明日は 休みです。', exampleBn: 'আগামীকাল ছুটি।' },
  { id: 'w-249', jp: '計画 [けいかく]', romaji: 'Keikaku', bn: 'পরিকল্পনা / প্রজেক্ট প্ল্যান', syllableCount: 4, category: 'work', exampleJp: '新計画を 立てます。', exampleBn: 'নতুন প্ল্যান করছি।' },
  { id: 'w-250', jp: '成功 [せいこう]', romaji: 'Seikou', bn: 'সফলতা', syllableCount: 4, category: 'work', exampleJp: 'プロジェクトの 成功です。', exampleBn: 'প্রজেক্টের সফলতা।' },
];
