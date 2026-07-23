import { WordItem } from '../types';

export const WORDS_LIST_2: WordItem[] = [
  // -------------------------------------------------------------
  // Family & People (পরিবার ও মানুষ)
  // -------------------------------------------------------------
  { id: 'w-101', jp: '家族 [かぞく]', romaji: 'Kazoku', bn: 'পরিবার', syllableCount: 3, hasDakuten: true, category: 'family', exampleJp: '私の 家族は ４人です。', exampleBn: 'আমার পরিবারে ৪ জন লোক।' },
  { id: 'w-102', jp: '父 [ちち]', romaji: 'Chichi', bn: 'বাবা (নিজের)', syllableCount: 2, category: 'family', exampleJp: '父は 会社員です。', exampleBn: 'আমার বাবা একজন চাকুরিজীবী।' },
  { id: 'w-103', jp: '母 [はは]', romaji: 'Haha', bn: 'মা (নিজের)', syllableCount: 2, category: 'family', exampleJp: '母の 料理は 美味しいです。', exampleBn: 'আমার মায়ের রান্না সুস্বাদু।' },
  { id: 'w-104', jp: 'お父さん [おとうさん]', romaji: 'Otousan', bn: 'বাবা (সম্মানসূচক)', syllableCount: 5, category: 'family', exampleJp: 'お父さんは お元気ですか？', exampleBn: 'আপনার বাবা কেমন আছেন?' },
  { id: 'w-105', jp: 'お母さん [おかあさん]', romaji: 'Okaasan', bn: 'মা (সম্মানসূচক)', syllableCount: 5, category: 'family', exampleJp: 'お母さんに 感謝します。', exampleBn: 'মায়ের প্রতি কৃতজ্ঞ।' },
  { id: 'w-106', jp: '兄 [あに]', romaji: 'Ani', bn: 'বড় ভাই (নিজের)', syllableCount: 2, category: 'family', exampleJp: '兄は 東京に います。', exampleBn: 'আমার বড় ভাই টোকিওতে থাকেন।' },
  { id: 'w-107', jp: 'お兄さん [おにいさん]', romaji: 'Oniisan', bn: 'বড় ভাই (অন্যের/সম্মানে)', syllableCount: 5, category: 'family', exampleJp: 'お兄さんは 背が 高いです。', exampleBn: 'আপনার ভাই বেশ লম্বা।' },
  { id: 'w-108', jp: '弟 [おとうと]', romaji: 'Otouto', bn: 'ছোট ভাই', syllableCount: 4, category: 'family', exampleJp: '弟は 学生です。', exampleBn: 'আমার ছোট ভাই ছাত্র।' },
  { id: 'w-109', jp: '姉 [あね]', romaji: 'Ane', bn: 'বড় বোন (নিজের)', syllableCount: 2, category: 'family', exampleJp: '姉は 先生です。', exampleBn: 'আমার বড় বোন শিক্ষক।' },
  { id: 'w-110', jp: '妹 [いもうと]', romaji: 'Imouto', bn: 'ছোট বোন', syllableCount: 4, category: 'family', exampleJp: '妹は 可愛いですね。', exampleBn: 'ছোট বোনটি কত কিউট।' },
  { id: 'w-111', jp: '子供 [こども]', romaji: 'Kodomo', bn: 'শিশু / সন্তান', syllableCount: 3, hasDakuten: true, category: 'family', exampleJp: '子供たちが 遊んでいます。', exampleBn: 'বাচ্চারা খেলা করছে।' },
  { id: 'w-112', jp: '友達 [ともだち]', romaji: 'Tomodachi', bn: 'বন্ধু', syllableCount: 4, hasDakuten: true, category: 'family', exampleJp: '友達と 一緒に 行きます。', exampleBn: 'বন্ধুর সাথে একসাথে যাব।' },
  { id: 'w-113', jp: '人 [ひと]', romaji: 'Hito', bn: 'মানুষ', syllableCount: 2, category: 'family', exampleJp: '親切な 人です。', exampleBn: 'দয়ালু মানুষ।' },
  { id: 'w-114', jp: '男 [おとこ]', romaji: 'Otoko', bn: 'পুরুষ', syllableCount: 3, category: 'family', exampleJp: '男の人です。', exampleBn: 'একজন পুরুষ লোক।' },
  { id: 'w-115', jp: '女 [おんな]', romaji: 'Onna', bn: 'নারী / মহিলা', syllableCount: 3, category: 'family', exampleJp: '女の人です。', exampleBn: 'একজন মহিলা।' },
  { id: 'w-116', jp: '赤ちゃん [あかちゃん]', romaji: 'Akachan', bn: 'শিশু / একদম ছোট বাচ্চা', syllableCount: 4, category: 'family', exampleJp: '赤ちゃんが 笑っています。', exampleBn: 'বাচ্চাটি হাসছে।' },
  { id: 'w-117', jp: '先生 [せんせい]', romaji: 'Sensei', bn: 'শিক্ষক / গুরু', syllableCount: 4, category: 'work', exampleJp: '日本語の 先生です。', exampleBn: 'জাপানি ভাষার শিক্ষক।' },
  { id: 'w-118', jp: '学生 [がくせい]', romaji: 'Gakusei', bn: 'ছাত্র / শিক্ষার্থী', syllableCount: 4, hasDakuten: true, category: 'work', exampleJp: '私は 学生です。', exampleBn: 'আমি একজন ছাত্র।' },
  { id: 'w-119', jp: '医者 [いしゃ]', romaji: 'Isha', bn: 'ডাক্তার', syllableCount: 3, category: 'work', exampleJp: '医者に 相談します。', exampleBn: 'ডাক্তারের পরামর্শ নিই।' },
  { id: 'w-120', jp: '会社員 [かいしゃいん]', romaji: 'Kaishain', bn: 'কোম্পানির কর্মচারী', syllableCount: 5, category: 'work', exampleJp: '父は 会社員です。', exampleBn: 'বাবা ব্যাংক/কোম্পানির কর্মী।' },

  // -------------------------------------------------------------
  // Places & Environment (স্থান ও পরিবেশ)
  // -------------------------------------------------------------
  { id: 'w-121', jp: '学校 [がっこう]', romaji: 'Gakkou', bn: 'স্কুল / বিদ্যালয়', syllableCount: 4, hasDakuten: true, category: 'places', exampleJp: '毎日 学校へ 行きます。', exampleBn: 'প্রতিদিন স্কুলে যাই।' },
  { id: 'w-122', jp: '大学 [だいがく]', romaji: 'Daigaku', bn: 'বিশ্ববিদ্যালয়', syllableCount: 4, hasDakuten: true, category: 'places', exampleJp: '東京大学です。', exampleBn: 'টোকিও বিশ্ববিদ্যালয়।' },
  { id: 'w-123', jp: '会社 [かいしゃ]', romaji: 'Kaisha', bn: 'কোম্পানি / অফিস', syllableCount: 3, category: 'places', exampleJp: '９時に 会社に 到着します。', exampleBn: '৯টায় অফিসে পৌঁছাই।' },
  { id: 'w-124', jp: '病院 [びょういん]', romaji: 'Byouin', bn: 'হাসপাতাল', syllableCount: 4, hasDakuten: true, category: 'places', exampleJp: '病院へ 行きます。', exampleBn: 'হাসপাতালে যাচ্ছি।' },
  { id: 'w-125', jp: '銀行 [ぎんこう]', romaji: 'Ginkou', bn: 'ব্যাংক', syllableCount: 4, hasDakuten: true, category: 'places', exampleJp: '銀行で お金を 下ろします。', exampleBn: 'ব্যাংক থেকে টাকা তুলি।' },
  { id: 'w-126', jp: '郵便局 [ゆうびんきょく]', romaji: 'Yuubinkyoku', bn: 'ডাকঘর / পোস্ট অফিস', syllableCount: 5, hasDakuten: true, category: 'places', exampleJp: '郵便局で 切手を 買います。', exampleBn: 'পোস্ট অফিস থেকে ডাকটিকিট কিনি।' },
  { id: 'w-127', jp: '図書館 [としょかん]', romaji: 'Toshokan', bn: 'গ্রন্থাগার / লাইব্রেরি', syllableCount: 4, category: 'places', exampleJp: '図書館で 勉強します。', exampleBn: 'লাইব্রেরিতে পড়াশোনা করি।' },
  { id: 'w-128', jp: '公園 [こうえん]', romaji: 'Kouen', bn: 'পার্ক / উদ্যান', syllableCount: 3, category: 'places', exampleJp: '公園で 散歩します。', exampleBn: 'পার্কে হাঁটি।' },
  { id: 'w-129', jp: '部屋 [へや]', romaji: 'Heya', bn: 'রুম / কক্ষ', syllableCount: 2, category: 'places', exampleJp: '静かな 部屋です。', exampleBn: 'শান্ত পরিবেশের রুম।' },
  { id: 'w-130', jp: '台所 [だいどころ]', romaji: 'Daidokoro', bn: 'রান্নাঘর', syllableCount: 5, hasDakuten: true, category: 'places', exampleJp: '台所で 料理を 作ります。', exampleBn: 'রান্নাঘরে রান্না করছি।' },
  { id: 'w-131', jp: '庭 [にわ]', romaji: 'Niwa', bn: 'বাগান', syllableCount: 2, category: 'places', exampleJp: '広い 庭です。', exampleBn: 'বড় বাগান।' },
  { id: 'w-132', jp: '空港 [くうこう]', romaji: 'Kuukou', bn: 'বিমানবন্দর', syllableCount: 4, category: 'places', exampleJp: '成田空港です。', exampleBn: 'নারিতা বিমানবন্দর।' },
  { id: 'w-133', jp: '港 [みなと]', romaji: 'Minato', bn: 'বন্দর', syllableCount: 3, category: 'places', exampleJp: '港に 船が あります。', exampleBn: 'বন্দরে জাহাজ আছে।' },
  { id: 'w-134', jp: '店 [みせ]', romaji: 'Mise', bn: 'দোকান', syllableCount: 2, category: 'places', exampleJp: '有名な 店です。', exampleBn: 'বিখ্যাত দোকান।' },
  { id: 'w-135', jp: 'スーパー [スーパー]', romaji: 'Suupaa', bn: 'সুপারমার্কেট', syllableCount: 4, category: 'places', exampleJp: 'スーパーで 買い物を します。', exampleBn: 'সুপারমার্কেটে কেনাকাটা করি।' },

  // -------------------------------------------------------------
  // Transport & Travel (পরিবহন)
  // -------------------------------------------------------------
  { id: 'w-136', jp: '車 [くるま]', romaji: 'Kuruma', bn: 'গাড়ি / কার', syllableCount: 3, category: 'transport', exampleJp: '赤い 車です。', exampleBn: 'লাল গাড়ি।' },
  { id: 'w-137', jp: '電車 [でんしゃ]', romaji: 'Densha', bn: 'ট্রেন / ইলিকট্রিক ট্রেন', syllableCount: 3, hasDakuten: true, category: 'transport', exampleJp: '電車に 乗ります。', exampleBn: 'ট্রেনে উঠি।' },
  { id: 'w-138', jp: '新幹線 [しんかんせん]', romaji: 'Shinkansen', bn: 'বুলেট ট্রেন', syllableCount: 5, category: 'transport', exampleJp: '新幹線は 速いです。', exampleBn: 'বুলেট ট্রেন ভীষণ দ্রুতগতির।' },
  { id: 'w-139', jp: 'バス [バス]', romaji: 'Basu', bn: 'বাস', syllableCount: 2, hasDakuten: true, category: 'transport', exampleJp: 'バスで 行きます。', exampleBn: 'বাসে করে যাব।' },
  { id: 'w-140', jp: '飛行機 [ひこうき]', romaji: 'Hikouki', bn: 'উড়োজাহাজ / বিমান', syllableCount: 4, category: 'transport', exampleJp: '飛行機で 日本へ 行きます。', exampleBn: 'বিমানে জাপান যাব।' },
  { id: 'w-141', jp: '自転車 [じてんしゃ]', romaji: 'Jitensha', bn: 'সাইকেল', syllableCount: 4, hasDakuten: true, category: 'transport', exampleJp: '自転車に 乗ります。', exampleBn: 'সাইকেল চালাই।' },
  { id: 'w-142', jp: '船 [ふね]', romaji: 'Fune', bn: 'নৌকা / জাহাজ', syllableCount: 2, category: 'transport', exampleJp: '大きな 船です。', exampleBn: 'বড় জাহাজ।' },
  { id: 'w-143', jp: 'タクシー [タクシー]', romaji: 'Takushii', bn: 'ট্যাক্সি', syllableCount: 4, category: 'transport', exampleJp: 'タクシーを 呼びます。', exampleBn: 'ট্যাক্সি ডাকি।' },
  { id: 'w-144', jp: '切符 [きっぷ]', romaji: 'Kippu', bn: 'টিকিট', syllableCount: 3, category: 'transport', exampleJp: '切符を 買います。', exampleBn: 'টিকিট কিনি।' },
  { id: 'w-145', jp: '荷物 [にもつ]', romaji: 'Nimotsu', bn: 'মালামাল / লাগেজ', syllableCount: 3, category: 'transport', exampleJp: '荷物を 預けます。', exampleBn: 'লাগেজ জমা রাখি।' },

  // -------------------------------------------------------------
  // Food, Vegetables & Drinks (খাবার ও ফলমূল)
  // -------------------------------------------------------------
  { id: 'w-146', jp: 'ご飯 [ごはん]', romaji: 'Gohan', bn: 'ভাত / খাবার', syllableCount: 3, hasDakuten: true, category: 'food', exampleJp: 'ご飯を 食べましょう。', exampleBn: 'চলুন ভাত খাই।' },
  { id: 'w-147', jp: 'パン [パン]', romaji: 'Pan', bn: 'পাউরুটি', syllableCount: 2, category: 'food', exampleJp: '毎朝 パンを 食べます。', exampleBn: 'প্রতি সকালে রুটি খাই।' },
  { id: 'w-148', jp: '卵 [たまご]', romaji: 'Tamago', bn: 'ডিম', syllableCount: 3, hasDakuten: true, category: 'food', exampleJp: '生卵です。', exampleBn: 'কাঁচা ডিম।' },
  { id: 'w-149', jp: '魚 [さかな]', romaji: 'Sakana', bn: 'মাছ', syllableCount: 3, category: 'food', exampleJp: '新鮮な 魚です。', exampleBn: 'টাটকা মাছ।' },
  { id: 'w-150', jp: '野菜 [やさい]', romaji: 'Yasai', bn: 'সবজি', syllableCount: 3, category: 'food', exampleJp: '野菜を 食べます。', exampleBn: 'সবজি খাই।' },
  { id: 'w-151', jp: '果物 [くだもの]', romaji: 'Kudamono', bn: 'ফলমূল', syllableCount: 4, hasDakuten: true, category: 'food', exampleJp: '甘い 果物です。', exampleBn: 'মিষ্টি ফলমূল।' },
  { id: 'w-152', jp: 'リンゴ [リンゴ]', romaji: 'Ringo', bn: 'আপেল', syllableCount: 3, hasDakuten: true, category: 'food', exampleJp: '赤い リンゴです。', exampleBn: 'লাল আপেল।' },
  { id: 'w-153', jp: 'バナナ [バナナ]', romaji: 'Banana', bn: 'কলা', syllableCount: 3, hasDakuten: true, category: 'food', exampleJp: '黄色の バナナです。', exampleBn: 'হলুদ রঙের কলা।' },
  { id: 'w-154', jp: 'スイカ [スイカ]', romaji: 'Suika', bn: 'তরমুজ', syllableCount: 3, category: 'food', exampleJp: '甘い スイカです。', exampleBn: 'মিষ্টি তরমুজ।' },
  { id: 'w-155', jp: 'ミカン [ミカン]', romaji: 'Mikan', bn: 'কমলালেবু', syllableCount: 3, category: 'food', exampleJp: '冬の ミカンです。', exampleBn: 'শীতকালের কমলালেবু।' },
  { id: 'w-156', jp: 'パイナップル [パイナップル]', romaji: 'Painappuru', bn: 'আনারস', syllableCount: 5, category: 'food', exampleJp: 'パイナップルは 酸っぱいです。', exampleBn: 'আনারস টক-মিষ্টি।' },
  { id: 'w-157', jp: 'パラミツ [パラミツ]', romaji: 'Paramitsu', bn: 'কাঁঠাল', syllableCount: 4, category: 'food', exampleJp: 'パラミツは 大きいです。', exampleBn: 'কাঁঠাল অনেক বড় হয়।' },
  { id: 'w-158', jp: 'お茶 [おちゃ]', romaji: 'Ocha', bn: 'সবুজ চা / গ্রিন টি', syllableCount: 3, category: 'food', exampleJp: '温かい お茶を 飲みます。', exampleBn: 'গরম সবুজ চা খাই।' },
  { id: 'w-159', jp: '紅茶 [こうちゃ]', romaji: 'Koucha', bn: 'লাল চা / ব্ল্যাক টি', syllableCount: 4, category: 'food', exampleJp: 'ミルク紅茶です。', exampleBn: 'দুধ চা।' },
  { id: 'w-160', jp: '牛乳 [ぎゅうにゅう]', romaji: 'Gyuunyuu', bn: 'গরুর দুধ', syllableCount: 4, hasDakuten: true, category: 'food', exampleJp: '毎朝 牛乳を 飲みます。', exampleBn: 'প্রতি সকালে দুধ খাই।' },
];
