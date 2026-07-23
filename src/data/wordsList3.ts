import { WordItem } from '../types';

export const WORDS_LIST_3: WordItem[] = [
  // -------------------------------------------------------------
  // Office, School & Home Supplies (জিনিসপত্র)
  // -------------------------------------------------------------
  { id: 'w-161', jp: '机 [つくえ]', romaji: 'Tsukue', bn: 'টেবিল / ডেক্স', syllableCount: 3, category: 'items', exampleJp: '机の上に 本が あります。', exampleBn: 'টেবিলের ওপর বই আছে।' },
  { id: 'w-162', jp: '椅子 [いす]', romaji: 'Isu', bn: 'চেয়ার', syllableCount: 2, category: 'items', exampleJp: '椅子に 座ってください。', exampleBn: 'চেয়ারে বসুন।' },
  { id: 'w-163', jp: '時計 [とけい]', romaji: 'Tokei', bn: 'ঘড়ি', syllableCount: 3, category: 'items', exampleJp: '壁に 時計が あります。', exampleBn: 'দেওয়ালে ঘড়ি আছে।' },
  { id: 'w-164', jp: '傘 [かさ]', romaji: 'Kasa', bn: 'ছাতা', syllableCount: 2, category: 'items', exampleJp: '雨だから 傘を さします。', exampleBn: 'বৃষ্টি থাকায় ছাতা ব্যবহার করছি।' },
  { id: 'w-165', jp: '鞄 [かばん]', romaji: 'Kaban', bn: 'ব্যাগ', syllableCount: 3, hasDakuten: true, category: 'items', exampleJp: '黒い カバンです。', exampleBn: 'কালো ব্যাগ।' },
  { id: 'w-166', jp: 'ハサミ [ハサミ]', romaji: 'Hasami', bn: 'কাঁচি', syllableCount: 3, category: 'items', exampleJp: 'ハサミで 紙を 切ります。', exampleBn: 'কাঁচি দিয়ে কাগজ কাটি।' },
  { id: 'w-167', jp: '箸 [はし]', romaji: 'Hashi', bn: 'চপস্টিক', syllableCount: 2, category: 'items', exampleJp: '箸で 食べます。', exampleBn: 'চপস্টিক দিয়ে খাই।' },
  { id: 'w-168', jp: 'スプーン [スプーン]', romaji: 'Supuun', bn: 'চামচ', syllableCount: 4, category: 'items', exampleJp: 'スプーンで スープを 飲みます。', exampleBn: 'চামচ দিয়ে সুপ খাই।' },
  { id: 'w-169', jp: 'フォーク [フォーク]', romaji: 'Fooku', bn: 'কাঁটাচামচ', syllableCount: 3, category: 'items', exampleJp: 'フォークを 使います。', exampleBn: 'কাঁটাচামচ ব্যবহার করি।' },
  { id: 'w-170', jp: '皿 [さら]', romaji: 'Sara', bn: 'প্লেট / থালা', syllableCount: 2, category: 'items', exampleJp: '白い 皿です。', exampleBn: 'সাদা প্লেট।' },
  { id: 'w-171', jp: 'コップ [コップ]', romaji: 'Koppu', bn: 'গ্লাস / কাপ', syllableCount: 3, category: 'items', exampleJp: 'コップに 水を 入れます。', exampleBn: 'গ্লাসে পানি ঢালি।' },
  { id: 'w-172', jp: '鏡 [かがみ]', romaji: 'Kagami', bn: 'আয়না', syllableCount: 3, hasDakuten: true, category: 'items', exampleJp: '鏡を 見ます。', exampleBn: 'আয়নায় দেখি।' },
  { id: 'w-173', jp: '窓 [まど]', romaji: 'Mado', bn: 'জানালা', syllableCount: 2, hasDakuten: true, category: 'items', exampleJp: '窓を 開けます。', exampleBn: 'জানালা খুলি।' },
  { id: 'w-174', jp: 'ドア [ドア]', romaji: 'Doa', bn: 'দরজা', syllableCount: 2, hasDakuten: true, category: 'items', exampleJp: 'ドアを 閉めます。', exampleBn: 'দরজা বন্ধ করি।' },
  { id: 'w-175', jp: '鍵 [かぎ]', romaji: 'Kagi', bn: 'তালা / চাবি', syllableCount: 2, hasDakuten: true, category: 'items', exampleJp: '鍵を かけます。', exampleBn: 'তালা লাগাই।' },
  { id: 'w-176', jp: '財布 [さいふ]', romaji: 'Saifu', bn: 'ওয়ালেট / মানিব্যাগ', syllableCount: 3, category: 'items', exampleJp: '財布を 忘れました。', exampleBn: 'মানিব্যাগ ভুলে রেখে এসেছি।' },
  { id: 'w-177', jp: 'お金 [おかね]', romaji: 'Okane', bn: 'টাকা / অর্থ', syllableCount: 3, category: 'items', exampleJp: 'お金を 払います。', exampleBn: 'টাকা পরিশোধ করি।' },
  { id: 'w-178', jp: '電話 [でんわ]', romaji: 'Denwa', bn: 'ফোন / টেলিফোন', syllableCount: 3, hasDakuten: true, category: 'items', exampleJp: '電話を かけます。', exampleBn: 'ফোন করি।' },
  { id: 'w-179', jp: 'スマホ [スマホ]', romaji: 'Sumaho', bn: 'স্মার্টফোন', syllableCount: 3, category: 'items', exampleJp: 'スマホで 写真を 撮ります。', exampleBn: 'স্মার্টফোনে ছবি তুলি।' },
  { id: 'w-180', jp: 'パソコン [パソコン]', romaji: 'Pasokon', bn: 'কম্পিউটার / ল্যাপটপ', syllableCount: 4, category: 'items', exampleJp: 'パソコンで 仕事を します。', exampleBn: 'ল্যাপটপে কাজ করি।' },

  // -------------------------------------------------------------
  // Time, Calendar & Weather (সময় ও আবহাওয়া)
  // -------------------------------------------------------------
  { id: 'w-181', jp: '今日 [きょう]', romaji: 'Kyou', bn: 'আজকে', syllableCount: 2, category: 'time', exampleJp: '今日は いい 天気です。', exampleBn: 'আজকে আবহাওয়া বেশ ভালো।' },
  { id: 'w-182', jp: '明日 [あした]', romaji: 'Ashita', bn: 'আগামীকাল', syllableCount: 3, category: 'time', exampleJp: '明日 会いましょう。', exampleBn: 'আগামীকাল দেখা হবে।' },
  { id: 'w-183', jp: '昨日 [きのう]', romaji: 'Kinou', bn: 'গতকাল', syllableCount: 3, category: 'time', exampleJp: '昨日は 忙しかったです。', exampleBn: 'গতকাল আমি ব্যস্ত ছিলাম।' },
  { id: 'w-184', jp: '毎日 [まいにち]', romaji: 'Mainichi', bn: 'প্রতিদিন', syllableCount: 4, category: 'time', exampleJp: '毎日 勉強します。', exampleBn: 'প্রতিদিন পড়ালেখা করি।' },
  { id: 'w-185', jp: '今週 [こんしゅう]', romaji: 'Konshuu', bn: 'এই সপ্তাহ', syllableCount: 4, category: 'time', exampleJp: '今週は テストがあります。', exampleBn: 'এই সপ্তাহে পরীক্ষা আছে।' },
  { id: 'w-186', jp: '来週 [らいしゅう]', romaji: 'Raishuu', bn: 'আগামী সপ্তাহ', syllableCount: 4, category: 'time', exampleJp: '来週 旅行します。', exampleBn: 'আগামী সপ্তাহে ঘুরতে যাব।' },
  { id: 'w-187', jp: '先週 [せんしゅう]', romaji: 'Senshuu', bn: 'গত সপ্তাহ', syllableCount: 4, category: 'time', exampleJp: '先週 買いました。', exampleBn: 'গত সপ্তাহে কিনেছি।' },
  { id: 'w-188', jp: '今月 [こんげつ]', romaji: 'Kongetsu', bn: 'এই মাস', syllableCount: 4, hasDakuten: true, category: 'time', exampleJp: '今月は 暑いです。', exampleBn: 'এই মাসে গরম।' },
  { id: 'w-189', jp: '来月 [らいげつ]', romaji: 'Raigetsu', bn: 'আগামী মাস', syllableCount: 4, hasDakuten: true, category: 'time', exampleJp: '来月 日本へ 行きます。', exampleBn: 'আগামী মাসে জাপান যাব।' },
  { id: 'w-190', jp: '今年 [ことし]', romaji: 'Kotoshi', bn: 'এই বছর', syllableCount: 3, category: 'time', exampleJp: '今年 卒業します。', exampleBn: 'এই বছর গ্রাজুয়েশন শেষ হবে।' },
  { id: 'w-191', jp: '来年 [らいねん]', romaji: 'Rainen', bn: 'আগামী বছর', syllableCount: 4, category: 'time', exampleJp: '来年 働きます。', exampleBn: 'আগামী বছর চাকরিতে ঢুকব।' },
  { id: 'w-192', jp: '時間 [じかん]', romaji: 'Jikan', bn: 'সময় / ঘন্টা', syllableCount: 3, hasDakuten: true, category: 'time', exampleJp: '時間が ありません。', exampleBn: 'সময় নেই।' },
  { id: 'w-193', jp: '春 [はる]', romaji: 'Haru', bn: 'বসন্তকাল', syllableCount: 2, category: 'time', exampleJp: '春は 桜が 咲きます。', exampleBn: 'বসন্তে চেরি ফুল ফোটে।' },
  { id: 'w-194', jp: '夏 [なつ]', romaji: 'Natsu', bn: 'গ্রীষ্মকাল', syllableCount: 2, category: 'time', exampleJp: '夏は 暑いです。', exampleBn: 'গ্রীষ্মকালে গরম।' },
  { id: 'w-195', jp: '秋 [あき]', romaji: 'Aki', bn: 'শরৎ / হেমন্ত', syllableCount: 2, category: 'time', exampleJp: '秋の 紅葉は 綺麗です。', exampleBn: 'শরতের লাল পাতা সুন্দর।' },
  { id: 'w-196', jp: '冬 [ふゆ]', romaji: 'Fuyu', bn: 'শীতকাল', syllableCount: 2, category: 'time', exampleJp: '冬は 雪が 降ります。', exampleBn: 'শীতকালে বরফ পড়ে।' },
  { id: 'w-197', jp: '天気 [てんき]', romaji: 'Tenki', bn: 'আবহাওয়া', syllableCount: 3, category: 'nature', exampleJp: '今日の 天気は 晴れです。', exampleBn: 'আজকের আবহাওয়া রোদেলা।' },
  { id: 'w-198', jp: '太陽 [たいよう]', romaji: 'Taiyou', bn: 'সূর্য', syllableCount: 4, category: 'nature', exampleJp: '太陽が 眩しいです。', exampleBn: 'সূর্য প্রখর।' },
  { id: 'w-199', jp: '空気 [くうき]', romaji: 'Kuuki', bn: 'বাতাস / বায়ু', syllableCount: 3, category: 'nature', exampleJp: '山は 空気が 美味しいです。', exampleBn: 'পাহাড়ের বাতাস বিশুদ্ধ।' },
  { id: 'w-200', jp: '温度 [おんど]', romaji: 'Ondo', bn: 'তাপমাত্রা', syllableCount: 3, hasDakuten: true, category: 'nature', exampleJp: '温度が 高いです。', exampleBn: 'তাপমাত্রা বেশি।' },

  // -------------------------------------------------------------
  // Body Parts & Health (মানবদেহ ও স্বাস্থ্য)
  // -------------------------------------------------------------
  { id: 'w-201', jp: '頭 [あたま]', romaji: 'Atama', bn: 'মাথা', syllableCount: 3, category: 'body', exampleJp: '頭が 痛いです。', exampleBn: 'মাথা ব্যথা করছে।' },
  { id: 'w-202', jp: '髪 [かみ]', romaji: 'Kami', bn: 'চুল', syllableCount: 2, category: 'body', exampleJp: '黒い 髪です。', exampleBn: 'কালো চুল।' },
  { id: 'w-203', jp: '歯 [は]', romaji: 'Ha', bn: 'দাঁত', syllableCount: 2, category: 'body', exampleJp: '歯を 磨きます。', exampleBn: 'দাঁত ব্রাশ করি।' },
  { id: 'w-204', jp: '首 [くび]', romaji: 'Kubi', bn: 'ঘাড় / গলা', syllableCount: 2, hasDakuten: true, category: 'body', exampleJp: '首が 痛いです。', exampleBn: 'ঘাড় ব্যথা করছে।' },
  { id: 'w-205', jp: '肩 [かた]', romaji: 'Kata', bn: 'কাঁধ', syllableCount: 2, category: 'body', exampleJp: '肩が 凝ります。', exampleBn: 'কাঁধ জমে গেছে।' },
  { id: 'w-206', jp: '胸 [むね]', romaji: 'Mune', bn: 'বুক', syllableCount: 2, category: 'body', exampleJp: '胸が ドキドキします。', exampleBn: 'বুক দড়ফড় করছে।' },
  { id: 'w-207', jp: 'お腹 [おなか]', romaji: 'Onaka', bn: 'পেট', syllableCount: 3, category: 'body', exampleJp: 'お腹が すきました。', exampleBn: 'ক্ষুধা লেগেছে।' },
  { id: 'w-208', jp: '背中 [せなか]', romaji: 'Senaka', bn: 'পিঠ', syllableCount: 3, category: 'body', exampleJp: '背中が 痒いです。', exampleBn: 'পিঠে চুলকাচ্ছে।' },
  { id: 'w-209', jp: '指 [ゆび]', romaji: 'Yubi', bn: 'আঙুল', syllableCount: 2, hasDakuten: true, category: 'body', exampleJp: '指を 切りました。', exampleBn: 'আঙুল কেটে গেছে।' },
  { id: 'w-210', jp: '血 [ち]', romaji: 'Chi', bn: 'রক্ত', syllableCount: 2, category: 'body', exampleJp: '血が 出ています。', exampleBn: 'রক্ত বের হচ্ছে।' },
  { id: 'w-211', jp: '病気 [びょうき]', romaji: 'Byouki', bn: 'অসুখ / রোগ', syllableCount: 4, hasDakuten: true, category: 'body', exampleJp: '病気に 気をつけてください。', exampleBn: 'অসুখ থেকে সতর্ক থাকুন।' },
  { id: 'w-212', jp: '熱 [ねつ]', romaji: 'Netsu', bn: 'জ্বর / তাপ', syllableCount: 2, category: 'body', exampleJp: '熱が あります。', exampleBn: 'জ্বর এসেছে।' },
  { id: 'w-213', jp: '咳 [せき]', romaji: 'Seki', bn: 'কাশি', syllableCount: 2, category: 'body', exampleJp: '咳が 出ます。', exampleBn: 'কাশি হচ্ছে।' },
  { id: 'w-214', jp: '薬 [くすり]', romaji: 'Kusuri', bn: 'ওষুধ', syllableCount: 3, category: 'body', exampleJp: '薬を 飲みます。', exampleBn: 'ওষুধ খাই।' },
  { id: 'w-215', jp: 'マスク [マスク]', romaji: 'Masuku', bn: 'মাস্ক', syllableCount: 3, category: 'body', exampleJp: 'マスクを 着けます。', exampleBn: 'মাস্ক পরি।' },
];
