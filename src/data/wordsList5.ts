import { WordItem } from '../types';

export const WORDS_LIST_5: WordItem[] = [
  // -------------------------------------------------------------
  // Daily Items, Clothing & Lifestyle (পোশাক ও গৃহস্থালি)
  // -------------------------------------------------------------
  { id: 'w-251', jp: 'シャツ [シャツ]', romaji: 'Shatsu', bn: 'শার্ট', syllableCount: 2, category: 'clothing', exampleJp: '白い シャツです。', exampleBn: 'সাদা শার্ট।' },
  { id: 'w-252', jp: 'ズボン [ズボン]', romaji: 'Zubon', bn: 'প্যান্ট / ট্রাউজার', syllableCount: 3, hasDakuten: true, category: 'clothing', exampleJp: '黒い ズボンです。', exampleBn: 'কালো প্যান্ট।' },
  { id: 'w-253', jp: '帽子 [ぼうし]', romaji: 'Boushi', bn: 'টুপি', syllableCount: 3, hasDakuten: true, category: 'clothing', exampleJp: '帽子を かぶります。', exampleBn: 'টুপি পরি।' },
  { id: 'w-254', jp: '眼鏡 [めがね]', romaji: 'Megane', bn: 'চশমা', syllableCount: 3, hasDakuten: true, category: 'clothing', exampleJp: '眼鏡を かけます。', exampleBn: 'চশমা পরি।' },
  { id: 'w-255', jp: '靴下 [くつした]', romaji: 'Kutsushita', bn: 'মোজা', syllableCount: 4, category: 'clothing', exampleJp: '暖かい 靴下です。', exampleBn: 'উষ্ণ মোজা।' },
  { id: 'w-256', jp: 'コート [コート]', romaji: 'Kooto', bn: 'কোট / ওভারকোট', syllableCount: 3, category: 'clothing', exampleJp: '冬の コートです。', exampleBn: 'শীতের কোট।' },
  { id: 'w-257', jp: '指輪 [ゆびわ]', romaji: 'Yubiwa', bn: 'আংটি', syllableCount: 3, hasDakuten: true, category: 'clothing', exampleJp: '金の 指輪です。', exampleBn: 'সোনার আংটি।' },
  { id: 'w-258', jp: '石鹸 [せっけん]', romaji: 'Sekken', bn: 'সাবান', syllableCount: 3, category: 'daily', exampleJp: '石鹸で 手を 洗います。', exampleBn: 'সাবান দিয়ে হাত ধুই।' },
  { id: 'w-259', jp: 'タオル [タオル]', romaji: 'Taoru', bn: 'টুয়ালে / গামছা', syllableCount: 3, category: 'daily', exampleJp: '清潔な タオルです。', exampleBn: 'পরিষ্কার তোয়ালে।' },
  { id: 'w-260', jp: '歯ブラシ [はぶらし]', romaji: 'Haburashi', bn: 'টুথব্রাশ', syllableCount: 4, hasDakuten: true, category: 'daily', exampleJp: '新しい 歯ブラシです。', exampleBn: 'নতুন টুথব্রাশ।' },

  // -------------------------------------------------------------
  // Food, Sweets & Cooking (খাদ্যদ্রব্য ও মিষ্টান্ন)
  // -------------------------------------------------------------
  { id: 'w-261', jp: '塩 [しお]', romaji: 'Shio', bn: 'লবণ', syllableCount: 2, category: 'food', exampleJp: '塩を 少々 入れます。', exampleBn: 'একটু লবণ দিই।' },
  { id: 'w-262', jp: '砂糖 [さとう]', romaji: 'Satou', bn: 'চিনি', syllableCount: 3, category: 'food', exampleJp: '甘い 砂糖です。', exampleBn: 'মিষ্টি চিনি।' },
  { id: 'w-263', jp: '醤油 [しょうゆ]', romaji: 'Shouyu', bn: 'সয়া সস', syllableCount: 3, category: 'food', exampleJp: '醤油を つけます。', exampleBn: 'সয়া সস দিয়ে খাই।' },
  { id: 'w-264', jp: '油 [あぶら]', romaji: 'Abura', bn: 'তেল', syllableCount: 3, hasDakuten: true, category: 'food', exampleJp: 'サラダ油です。', exampleBn: 'রান্নার সয়াবিন তেল।' },
  { id: 'w-265', jp: '味噌汁 [みそしる]', romaji: 'Misoshiru', bn: 'মিশো সুপ', syllableCount: 4, category: 'food', exampleJp: '美味しい 味噌汁です。', exampleBn: 'সুস্বাদু মিশো সুপ।' },
  { id: 'w-266', jp: '寿司 [すし]', romaji: 'Sushi', bn: 'সুশি', syllableCount: 2, category: 'food', exampleJp: '日本の 寿司です。', exampleBn: 'জাপানের বিখ্যাত সুশি।' },
  { id: 'w-267', jp: '刺身 [さしみ]', romaji: 'Sashimi', bn: 'সাসিমি (কাঁচা মাছের স্লাইস)', syllableCount: 3, category: 'food', exampleJp: '新鮮な 刺身です。', exampleBn: 'টাটকা সাসিমি।' },
  { id: 'w-268', jp: '天ぷら [てんぷら]', romaji: 'Tenpura', bn: 'তেম্পুরা (ভাজা খাবার)', syllableCount: 4, category: 'food', exampleJp: 'エビの 天ぷらです。', exampleBn: 'চিংড়ির তেম্পুরা।' },
  { id: 'w-269', jp: 'カレー [カレー]', romaji: 'Karee', bn: 'কারি / তরকারি', syllableCount: 3, category: 'food', exampleJp: 'カレーライスを 食べます。', exampleBn: 'কারি রাইস খাই।' },
  { id: 'w-270', jp: 'ラーメン [ラーメン]', romaji: 'Raamen', bn: 'রামান (নুডলস সুপ)', syllableCount: 4, category: 'food', exampleJp: '熱い ラーメンです。', exampleBn: 'গরম গরম রামেন।' },

  // -------------------------------------------------------------
  // Nature, Animals & Earth (প্রকৃতি ও প্রাণী)
  // -------------------------------------------------------------
  { id: 'w-271', jp: '鳥 [とり]', romaji: 'Tori', bn: 'পাখি', syllableCount: 2, category: 'nature', exampleJp: '空を 鳥が 飛びます。', exampleBn: 'আকাশে পাখি উড়ছে।' },
  { id: 'w-272', jp: '馬 [うま]', romaji: 'Uma', bn: 'ঘোড়া', syllableCount: 2, category: 'nature', exampleJp: '速い 馬です。', exampleBn: 'দ্রুতগতির ঘোড়া।' },
  { id: 'w-273', jp: '牛 [うし]', romaji: 'Ushi', bn: 'গরু', syllableCount: 2, category: 'nature', exampleJp: '大きな 牛です。', exampleBn: 'বড় গরু।' },
  { id: 'w-274', jp: '豚 [ぶた]', romaji: 'Buta', bn: 'শূকর', syllableCount: 2, hasDakuten: true, category: 'nature', exampleJp: 'ピンクの 豚です。', exampleBn: 'গোলাপী শূকর।' },
  { id: 'w-275', jp: '象 [ぞう]', romaji: 'Zou', bn: 'হাতি', syllableCount: 2, hasDakuten: true, category: 'nature', exampleJp: '鼻が 長い 象です。', exampleBn: 'লম্বা শুঁড়ওয়ালা হাতি।' },
  { id: 'w-276', jp: 'ライオン [ライオン]', romaji: 'Raion', bn: 'সিংহ', syllableCount: 4, category: 'nature', exampleJp: '百獣の 王 ライオンです。', exampleBn: 'পশুর রাজা সিংহ।' },
  { id: 'w-277', jp: '虎 [とら]', romaji: 'Tora', bn: 'বাঘ', syllableCount: 2, category: 'nature', exampleJp: '強そうな 虎です。', exampleBn: 'শক্তিশালী বাঘ।' },
  { id: 'w-278', jp: '猿 [さる]', romaji: 'Saru', bn: 'বানর', syllableCount: 2, category: 'nature', exampleJp: '木に 猿が います。', exampleBn: 'গাছে বানর আছে।' },
  { id: 'w-279', jp: '虫 [むし]', romaji: 'Mushi', bn: 'পোকা / কীটপতঙ্গ', syllableCount: 2, category: 'nature', exampleJp: '小さな 虫です。', exampleBn: 'ছোট পোকা।' },
  { id: 'w-280', jp: '蝶 [ちょう]', romaji: 'Chou', bn: 'প্রজাপতি', syllableCount: 2, category: 'nature', exampleJp: '綺麗な 蝶です。', exampleBn: 'সুন্দর প্রজাপতি।' },

  // -------------------------------------------------------------
  // Feelings, Mind & Qualities (অনভূতি ও গুণাবলি)
  // -------------------------------------------------------------
  { id: 'w-281', jp: '嬉しい [うれしい]', romaji: 'Ureshii', bn: 'খুশি / আনন্দিত', syllableCount: 4, category: 'feelings', exampleJp: 'とても 嬉しいです。', exampleBn: 'আমি খুব খুশি।' },
  { id: 'w-282', jp: '悲しい [かなしい]', romaji: 'Kanashii', bn: 'দুঃখিত / বিষণ্ণ', syllableCount: 4, category: 'feelings', exampleJp: '悲しい ニュースです。', exampleBn: 'দুঃখজনক খবর।' },
  { id: 'w-283', jp: '寂しい [さびしい]', romaji: 'Sabishii', bn: 'একাকী / একাকিত্ব', syllableCount: 4, hasDakuten: true, category: 'feelings', exampleJp: '一人で 寂しいです。', exampleBn: 'একা একাকী লাগছে।' },
  { id: 'w-284', jp: '怖い [こわい]', romaji: 'Kowai', bn: 'ভীত / ভীতিজনক', syllableCount: 3, category: 'feelings', exampleJp: '暗い 道は 怖いです。', exampleBn: 'অন্ধকার পথ ভয়ংকর।' },
  { id: 'w-285', jp: '恥ずかしい [はずかしい]', romaji: 'Hazukashii', bn: 'লজ্জিত', syllableCount: 5, hasDakuten: true, category: 'feelings', exampleJp: '少し 恥ずかしいです。', exampleBn: 'একটু লজ্জা লাগছে।' },
  { id: 'w-286', jp: '心配 [しんぱい]', romaji: 'Shinpai', bn: 'চিন্তিত', syllableCount: 4, category: 'feelings', exampleJp: '心配しないでください。', exampleBn: 'চিন্তা করবেন না।' },
  { id: 'w-287', jp: '安心 [あんしん]', romaji: 'Anshin', bn: 'আশ্বস্ত / নিশ্চিন্ত', syllableCount: 4, category: 'feelings', exampleJp: 'これで 安心です。', exampleBn: 'এখন নিশ্চিন্ত হলাম।' },
  { id: 'w-288', jp: '親切 [しんせつ]', romaji: 'Shinsetsu', bn: 'দয়ালু / আন্তরিক', syllableCount: 4, category: 'feelings', exampleJp: '親切な 人です。', exampleBn: 'খুবই আন্তরিক মানুষ।' },
  { id: 'w-289', jp: '真面目 [まじめ]', romaji: 'Majime', bn: 'পরিশ্রমী / সিরিয়াস', syllableCount: 3, hasDakuten: true, category: 'feelings', exampleJp: '真面目な 学生です。', exampleBn: 'পরিশ্রমী ছাত্র।' },
  { id: 'w-290', jp: '元気 [げんき]', romaji: 'Genki', bn: 'সুস্থ / প্রাণবন্ত', syllableCount: 3, hasDakuten: true, category: 'feelings', exampleJp: 'お元気ですか？', exampleBn: 'আপনি কেমন আছেন?' },
];
