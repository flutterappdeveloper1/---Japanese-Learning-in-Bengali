import { WordItem } from '../types';

export const JLPT_VOCAB_DATABASE: WordItem[] = [
  // ==========================================
  // JLPT N5 (Beginner / প্রাথমিক শিক্ষা)
  // ==========================================
  { id: 'jlpt-n5-1', jp: '私 (わたし)', romaji: 'watashi', bn: 'আমি', syllableCount: 3, category: 'family', jlptLevel: 'N5', exampleJp: '私は学生です。', exampleBn: 'আমি একজন ছাত্র।' },
  { id: 'jlpt-n5-2', jp: 'あなた', romaji: 'anata', bn: 'আপনি / তুমি', syllableCount: 3, category: 'family', jlptLevel: 'N5', exampleJp: 'お名前は何ですか？', exampleBn: 'আপনার নাম কী?' },
  { id: 'jlpt-n5-3', jp: '先生 (せんせい)', romaji: 'sensei', bn: 'শিক্ষক / স্যার', syllableCount: 4, category: 'work', jlptLevel: 'N5', exampleJp: '日本語の先生です。', exampleBn: 'জাপানি ভাষার শিক্ষক।' },
  { id: 'jlpt-n5-4', jp: '学生 (がくせい)', romaji: 'gakusei', bn: 'ছাত্র / ছাত্রী', syllableCount: 4, category: 'work', jlptLevel: 'N5', exampleJp: '大学の学生です。', exampleBn: 'বিশ্ববিদ্যালয়ের ছাত্র।' },
  { id: 'jlpt-n5-5', jp: '学校 (がっこう)', romaji: 'gakkou', bn: 'স্কুল / বিদ্যালয়', syllableCount: 4, category: 'places', jlptLevel: 'N5', exampleJp: '毎日学校へ行きます。', exampleBn: 'প্রতিদিন স্কুলে যাই।' },
  { id: 'jlpt-n5-6', jp: '本 (ほん)', romaji: 'hon', bn: 'বই', syllableCount: 2, category: 'items', jlptLevel: 'N5', exampleJp: '本を読みます。', exampleBn: 'বই পড়ি।' },
  { id: 'jlpt-n5-7', jp: '車 (くるま)', romaji: 'kuruma', bn: 'গাড়ি / কার', syllableCount: 3, category: 'transport', jlptLevel: 'N5', exampleJp: '新しい車を買いました。', exampleBn: 'নতুন একটি গাড়ি কিনেছি।' },
  { id: 'jlpt-n5-8', jp: '水 (みず)', romaji: 'mizu', bn: 'পানি', syllableCount: 2, category: 'food', jlptLevel: 'N5', exampleJp: '冷たい水を飲みます。', exampleBn: 'ঠান্ডা পানি পান করি।' },
  { id: 'jlpt-n5-9', jp: 'ご飯 (ごはん)', romaji: 'gohan', bn: 'ভাত / খাবার', syllableCount: 3, category: 'food', jlptLevel: 'N5', exampleJp: '朝ご飯を食べました。', exampleBn: 'সকালের খাবার খেয়েছি।' },
  { id: 'jlpt-n5-10', jp: '食べる (たべる)', romaji: 'taberu', bn: 'খাওয়া (Verb)', syllableCount: 3, category: 'verbs', jlptLevel: 'N5', exampleJp: 'リンゴを食べます。', exampleBn: 'আপেল খাই।' },
  { id: 'jlpt-n5-11', jp: '飲む (のむ)', romaji: 'nomu', bn: 'পান করা', syllableCount: 2, category: 'verbs', jlptLevel: 'N5', exampleJp: 'お茶を飲みます。', exampleBn: 'চা পান করি।' },
  { id: 'jlpt-n5-12', jp: '行く (いく)', romaji: 'iku', bn: 'যাওয়া', syllableCount: 2, category: 'verbs', jlptLevel: 'N5', exampleJp: '東京へ行きます。', exampleBn: 'টোকিও যাব।' },
  { id: 'jlpt-n5-13', jp: '来る (くる)', romaji: 'kuru', bn: 'আসা', syllableCount: 2, category: 'verbs', jlptLevel: 'N5', exampleJp: '友達が家に来ます。', exampleBn: 'বন্ধু বাড়িতে আসবে।' },
  { id: 'jlpt-n5-14', jp: '見る (みる)', romaji: 'miru', bn: 'দেখা / লক্ষ্য করা', syllableCount: 2, category: 'verbs', jlptLevel: 'N5', exampleJp: '映画を見ます。', exampleBn: 'মুভি দেখি।' },
  { id: 'jlpt-n5-15', jp: '聞く (きく)', romaji: 'kiku', bn: 'শোনা / জিজ্ঞাসা করা', syllableCount: 2, category: 'verbs', jlptLevel: 'N5', exampleJp: '音楽を聞きます。', exampleBn: 'গান শুনি।' },
  { id: 'jlpt-n5-16', jp: '大きい (おおきい)', romaji: 'ookii', bn: 'বড় (Big)', syllableCount: 4, category: 'adjectives', jlptLevel: 'N5', exampleJp: '大きい家ですね。', exampleBn: 'বেশ বড় বাড়ি তো!' },
  { id: 'jlpt-n5-17', jp: '小さい (ちいさい)', romaji: 'chiisai', bn: 'ছোট (Small)', syllableCount: 4, category: 'adjectives', jlptLevel: 'N5', exampleJp: '小さい猫がいます。', exampleBn: 'একটি ছোট বিড়াল আছে।' },
  { id: 'jlpt-n5-18', jp: '高い (たかい)', romaji: 'takai', bn: 'উঁচু / ব্যয়বহুল', syllableCount: 3, category: 'adjectives', jlptLevel: 'N5', exampleJp: 'この時計は高いです。', exampleBn: 'এই ঘড়িটি দামি।' },
  { id: 'jlpt-n5-19', jp: '安い (やすい)', romaji: 'yasui', bn: 'সস্তা (Cheap)', syllableCount: 3, category: 'adjectives', jlptLevel: 'N5', exampleJp: '安い服を買いました。', exampleBn: 'সস্তা কাপড় কিনেছি।' },
  { id: 'jlpt-n5-20', jp: '今日 (きょう)', romaji: 'kyou', bn: 'আজকে', syllableCount: 2, category: 'time', jlptLevel: 'N5', exampleJp: '今日はいい天気です。', exampleBn: 'আজ আবহাওয়া খুব সুন্দর।' },
  { id: 'jlpt-n5-21', jp: '明日 (あした)', romaji: 'ashita', bn: 'আগামীকাল', syllableCount: 3, category: 'time', jlptLevel: 'N5', exampleJp: '明日テストがあります。', exampleBn: 'আগামীকাল পরীক্ষা আছে।' },
  { id: 'jlpt-n5-22', jp: '昨日 (きのう)', romaji: 'kinou', bn: 'গতকাল', syllableCount: 3, category: 'time', jlptLevel: 'N5', exampleJp: '昨日雨が降りました。', exampleBn: 'গতকাল বৃষ্টি হয়েছিল।' },
  { id: 'jlpt-n5-23', jp: '友達 (ともだち)', romaji: 'tomodachi', bn: 'বন্ধু / বান্ধবী', syllableCount: 4, category: 'family', jlptLevel: 'N5', exampleJp: '友達と遊びます。', exampleBn: 'বন্ধুর সাথে ঘুরতে যাব।' },
  { id: 'jlpt-n5-24', jp: '時間 (じかん)', romaji: 'jikan', bn: 'সময়', syllableCount: 3, category: 'time', jlptLevel: 'N5', exampleJp: '時間がありません。', exampleBn: 'সময় নেই।' },
  { id: 'jlpt-n5-25', jp: '電話 (でんわ)', romaji: 'denwa', bn: 'টেলিফোন / ফোন কল', syllableCount: 3, category: 'items', jlptLevel: 'N5', exampleJp: '母に電話をかけます。', exampleBn: 'মাকে ফোন দেব।' },

  // ==========================================
  // JLPT N4 (Elementary / মাধ্যমিক প্রস্তুতি)
  // ==========================================
  { id: 'jlpt-n4-1', jp: '案内する (あんないする)', romaji: 'annai suru', bn: 'পথ দেখানো / গাইড করা', syllableCount: 5, category: 'verbs', jlptLevel: 'N4', exampleJp: '街を案内します。', exampleBn: 'শহরটি ঘুরে দেখাব।' },
  { id: 'jlpt-n4-2', jp: '集める (あつめる)', romaji: 'atsumeru', bn: 'জড়ো করা / সংগ্রহ করা', syllableCount: 4, category: 'verbs', jlptLevel: 'N4', exampleJp: '切手を集めています。', exampleBn: 'ডাকটিকিট সংগ্রহ করছি।' },
  { id: 'jlpt-n4-3', jp: '謝る (あやまる)', romaji: 'ayamaru', bn: 'ক্ষমা চাওয়া / দুঃখ প্রকাশ করা', syllableCount: 4, category: 'verbs', jlptLevel: 'N4', exampleJp: '遅刻を謝りました。', exampleBn: 'দেরি হওয়ার জন্য ক্ষমা চাইলাম।' },
  { id: 'jlpt-n4-4', jp: '安心する (あんしんする)', romaji: 'anshin suru', bn: 'আশ্বস্ত হওয়া / দুশ্চিন্তামুক্ত হওয়া', syllableCount: 5, category: 'feelings', jlptLevel: 'N4', exampleJp: '無事を聞いて安心しました。', exampleBn: 'নিরাপদ খবর শুনে আশ্বস্ত হলাম।' },
  { id: 'jlpt-n4-5', jp: '注意する (ちゅういする)', romaji: 'chuui suru', bn: 'সাবধান হওয়া / মনোযোগ দেওয়া', syllableCount: 5, category: 'verbs', jlptLevel: 'N4', exampleJp: '車に注意してください。', exampleBn: 'গাড়ি সম্পর্কে সতর্ক থাকুন।' },
  { id: 'jlpt-n4-6', jp: '遠慮する (えんりょする)', romaji: 'enryo suru', bn: 'সংকোচ করা / দ্বিধা করা', syllableCount: 5, category: 'feelings', jlptLevel: 'N4', exampleJp: 'どうぞ遠慮しないでください。', exampleBn: 'অনুগ্রহ করে কোনো সংকোচ করবেন না।' },
  { id: 'jlpt-n4-7', jp: '複雑 (ふくざつ)', romaji: 'fukuzatsu', bn: 'জটিল / প্যাঁচানো', syllableCount: 4, category: 'adjectives', jlptLevel: 'N4', exampleJp: 'この文法は複雑です。', exampleBn: 'এই ব্যাকরণটি বেশ জটিল।' },
  { id: 'jlpt-n4-8', jp: '不便 (ふべん)', romaji: 'fuben', bn: 'অসুবিধাজনক', syllableCount: 3, category: 'adjectives', jlptLevel: 'N4', exampleJp: 'バスがなくて不便です。', exampleBn: 'বাস না থাকায় বেশ অসুবিধা হচ্ছে।' },
  { id: 'jlpt-n4-9', jp: '返事 (へんじ)', romaji: 'henji', bn: 'উত্তর / রিপ্লাই', syllableCount: 3, category: 'daily', jlptLevel: 'N4', exampleJp: 'すぐ返事を書きます。', exampleBn: 'দ্রুত উত্তর পাঠাচ্ছি।' },
  { id: 'jlpt-n4-10', jp: '反対 (はんたい)', romaji: 'hantai', bn: 'বিপরীত / বিরোধিতা', syllableCount: 4, category: 'daily', jlptLevel: 'N4', exampleJp: 'その意見に反対です。', exampleBn: 'আমি সেই মতামতের বিরোধী।' },
  { id: 'jlpt-n4-11', jp: '危険 (きけん)', romaji: 'kiken', bn: 'বিপজ্জনক', syllableCount: 3, category: 'adjectives', jlptLevel: 'N4', exampleJp: 'ここは危険ですから入らないで。', exampleBn: 'এখানটা বিপজ্জনক তাই প্রবেশ করবেন না।' },
  { id: 'jlpt-n4-12', jp: '珍しい (めずらしい)', romaji: 'mezurashii', bn: 'বিরল / দুর্লভ', syllableCount: 5, category: 'adjectives', jlptLevel: 'N4', exampleJp: '珍しい鳥を見ました。', exampleBn: 'একটি বিরল পাখি দেখলাম।' },
  { id: 'jlpt-n4-13', jp: '入院する (にゅういんする)', romaji: 'nyuuin suru', bn: 'হাসপাতালে ভর্তি হওয়া', syllableCount: 5, category: 'body', jlptLevel: 'N4', exampleJp: '先週病院に入院しました。', exampleBn: 'গত সপ্তাহে হাসপাতালে ভর্তি হয়েছিলাম।' },
  { id: 'jlpt-n4-14', jp: '連絡する (れんらくする)', romaji: 'renraku suru', bn: 'যোগাযোগ করা', syllableCount: 5, category: 'work', jlptLevel: 'N4', exampleJp: '明日また連絡します。', exampleBn: 'আগামীকাল আবার যোগাযোগ করব।' },
  { id: 'jlpt-n4-15', jp: '利用する (りようする)', romaji: 'riyou suru', bn: 'ব্যবহার করা / কাজে লাগানো', syllableCount: 5, category: 'work', jlptLevel: 'N4', exampleJp: '図書館を良く利用します。', exampleBn: 'লাইব্রেরি প্রায়ই ব্যবহার করি।' },

  // ==========================================
  // JLPT N3 (Intermediate / মধ্যবর্তী দক্ষতা)
  // ==========================================
  { id: 'jlpt-n3-1', jp: '愛情 (あいじょう)', romaji: 'aijou', bn: 'ভালোবাসা / স্নেহ', syllableCount: 4, category: 'feelings', jlptLevel: 'N3', exampleJp: '親の愛情を感じます。', exampleBn: 'বাবা-মায়ের স্নেহ অনুভব করি।' },
  { id: 'jlpt-n3-2', jp: '安定 (あんてい)', romaji: 'antei', bn: 'স্থায়িত্ব / স্থিতিশীলতা', syllableCount: 4, category: 'business', jlptLevel: 'N3', exampleJp: '物価が安定しています。', exampleBn: 'দ্রব্যমূল্য স্থিতিশীল আছে।' },
  { id: 'jlpt-n3-3', jp: '募集 (ぼしゅう)', romaji: 'boshuu', bn: 'নিয়োগ / সার্কুলার', syllableCount: 3, category: 'work', jlptLevel: 'N3', exampleJp: '新入社員を募集します。', exampleBn: 'নতুন কর্মী নিয়োগ দেওয়া হচ্ছে।' },
  { id: 'jlpt-n3-4', jp: '挑戦 (ちょうせん)', romaji: 'chousen', bn: 'চ্যালেঞ্জ গ্রহণ করা', syllableCount: 4, category: 'advanced', jlptLevel: 'N3', exampleJp: '新しい仕事に挑戦します。', exampleBn: 'নতুন কাজে চ্যালেঞ্জ গ্রহণ করছি।' },
  { id: 'jlpt-n3-5', jp: '期待 (きたい)', romaji: 'kitai', bn: 'প্রত্যাশা / আশা', syllableCount: 3, category: 'feelings', jlptLevel: 'N3', exampleJp: 'あなたの活躍を期待しています。', exampleBn: 'আপনার সাফল্যের প্রত্যাশা করছি।' },
  { id: 'jlpt-n3-6', jp: '協力 (きょうりょく)', romaji: 'kyouryoku', bn: 'সহযোগিতা / কো-অপারেশন', syllableCount: 5, category: 'work', jlptLevel: 'N3', exampleJp: '皆様のご協力をお願いします。', exampleBn: 'আপনাদের সার্বিক সহযোগিতা কামনা করি।' },
  { id: 'jlpt-n3-7', jp: '解決 (かいけつ)', romaji: 'kaiketsu', bn: 'সমাধান (Solution)', syllableCount: 4, category: 'work', jlptLevel: 'N3', exampleJp: '問題を迅速に解決しました。', exampleBn: 'সমস্যাটি দ্রুত সমাধান করা হয়েছে।' },
  { id: 'jlpt-n3-8', jp: '管理 (かんり)', romaji: 'kanri', bn: 'ব্যবস্থাপনা / ম্যানেজমেন্ট', syllableCount: 3, category: 'business', jlptLevel: 'N3', exampleJp: 'データの管理が重要です。', exampleBn: 'ডাটা ব্যবস্থাপনা অত্যন্ত গুরুত্বপূর্ণ।' },
  { id: 'jlpt-n3-9', jp: '感情 (かんじょう)', romaji: 'kanjou', bn: 'আবেগ / অনুভুতি', syllableCount: 4, category: 'feelings', jlptLevel: 'N3', exampleJp: '感情をコントロールする。', exampleBn: 'নিজের আবেগ নিয়ন্ত্রণ করা।' },
  { id: 'jlpt-n3-10', jp: '環境 (かんきょう)', romaji: 'kankyou', bn: 'পরিবেশ / Environment', syllableCount: 4, category: 'nature', jlptLevel: 'N3', exampleJp: '自然環境を守りましょう。', exampleBn: 'প্রাকৃতিক পরিবেশ রক্ষা করা যাক।' },

  // ==========================================
  // JLPT N2 (Advanced / উচ্চতর দক্ষতা)
  // ==========================================
  { id: 'jlpt-n2-1', jp: '把握 (はあく)', romaji: 'haaku', bn: 'অনুধাবন করা / আয়ত্তে আনা', syllableCount: 3, category: 'business', jlptLevel: 'N2', exampleJp: '現状を正確に把握する。', exampleBn: 'বর্তমান পরিস্থিতি সঠিকভাবে অনুধাবন করা।' },
  { id: 'jlpt-n2-2', jp: '反映 (はんえい)', romaji: 'han-ei', bn: 'প্রতিফলিত হওয়া', syllableCount: 4, category: 'business', jlptLevel: 'N2', exampleJp: '意見が計画に反映された。', exampleBn: 'পরিকল্পনায় মতামতটি প্রতিফলিত হয়েছে।' },
  { id: 'jlpt-n2-3', jp: '維持 (いじ)', romaji: 'iji', bn: 'বজায় রাখা / মেইনটেইন করা', syllableCount: 2, category: 'business', jlptLevel: 'N2', exampleJp: '健康を維持するために運動する。', exampleBn: 'স্বাস্থ্য বজায় রাখতে ব্যায়াম করা।' },
  { id: 'jlpt-n2-4', jp: '改善 (かいぜん)', romaji: 'kaizen', bn: 'ক্রমাগত উন্নতি (Kaizen)', syllableCount: 4, category: 'business', jlptLevel: 'N2', exampleJp: '業務プロセスを改善する。', exampleBn: 'কাজের প্রক্রিয়া ক্রমাগত উন্নত করা।' },
  { id: 'jlpt-n2-5', jp: '交渉 (こうしょう)', romaji: 'koushou', bn: 'আলোচনা / নেগোসিয়েশন', syllableCount: 4, category: 'business', jlptLevel: 'N2', exampleJp: '条件について交渉を行う。', exampleBn: 'শর্তাবলী নিয়ে আলোচনা সম্পাদন করা।' },
  { id: 'jlpt-n2-6', jp: '貢献 (こうけん)', romaji: 'kouken', bn: 'অবদান রাখা / কন্ট্রিবিউশন', syllableCount: 4, category: 'business', jlptLevel: 'N2', exampleJp: '社会の発展に貢献する。', exampleBn: 'সামাজিক উন্নয়নে অবদান রাখা।' },
  { id: 'jlpt-n2-7', jp: '効率 (こうりつ)', romaji: 'kouritsu', bn: 'দক্ষতা / কর্মক্ষমতা', syllableCount: 4, category: 'business', jlptLevel: 'N2', exampleJp: '作業効率を高める。', exampleBn: 'কাজের দক্ষতা বৃদ্ধি করা।' },
  { id: 'jlpt-n2-8', jp: '迅速 (じんそく)', romaji: 'jinsoku', bn: 'দ্রুত ও দক্ষ (Prompt)', syllableCount: 4, category: 'business', jlptLevel: 'N2', exampleJp: '迅速な対応をお願いします。', exampleBn: 'দ্রুত প্রতিক্রিয়ার অনুরোধ রইল।' },

  // ==========================================
  // JLPT N1 (Mastery / পেশাদার ও ফ্লুয়েন্ট)
  // ==========================================
  { id: 'jlpt-n1-1', jp: '概念 (がいねん)', romaji: 'gainen', bn: 'ধারণা / কনসেপ্ট', syllableCount: 4, category: 'advanced', jlptLevel: 'N1', exampleJp: '抽象的な概念を説明する。', exampleBn: 'বিমূর্ত ধারণা বর্ণনা করা।' },
  { id: 'jlpt-n1-2', jp: '画期的な (かっきてきな)', romaji: 'kakkiteki na', bn: 'যুগান্তকারী (Revolutionary)', syllableCount: 5, category: 'advanced', jlptLevel: 'N1', exampleJp: '画期的な技術が開発された。', exampleBn: 'একটি যুগান্তকারী প্রযুক্তি উদ্ভাবিত হয়েছে।' },
  { id: 'jlpt-n1-3', jp: '懸念 (けねん)', romaji: 'kenen', bn: 'আশঙ্কা / উদ্বেগের বিষয়', syllableCount: 3, category: 'advanced', jlptLevel: 'N1', exampleJp: '安全面での懸念が生じる。', exampleBn: 'নিরাপত্তাজনিত বিষয়ে আশঙ্কা দেখা দেওয়া।' },
  { id: 'jlpt-n1-4', jp: '緻密 (ちみつ)', romaji: 'chimitsu', bn: 'সূক্ষ্ম / নিখুঁত ও সতর্ক', syllableCount: 3, category: 'advanced', jlptLevel: 'N1', exampleJp: '緻密な計算に基づいて作られる。', exampleBn: 'নিখুঁত গণনার ওপর ভিত্তি করে তৈরি।' },
  { id: 'jlpt-n1-5', jp: '洞察 (どうさつ)', romaji: 'dousatsu', bn: 'অন্তর্দৃষ্টি / ইনসাইট', syllableCount: 4, category: 'advanced', jlptLevel: 'N1', exampleJp: '鋭い洞察力で物事を見抜く。', exampleBn: 'তীক্ষ্ণ অন্তর্দৃষ্টি দিয়ে বিষয়টি অনুধাবন করা।' },
  { id: 'jlpt-n1-6', jp: '一期一会 (いちごいちえ)', romaji: 'ichigo ichie', bn: 'জীবনের প্রতিটি সাক্ষাৎ অনন্য ও অমূল্য (যোজিজুকুগো)', syllableCount: 5, category: 'advanced', jlptLevel: 'N1', exampleJp: '一期一会の気持ちで人に接する。', exampleBn: 'প্রতিটি মুহূর্তকে অনন্য জ্ঞান করে মানুষের সাথে মেশা।' },
  { id: 'jlpt-n1-7', jp: '温故知新 (おんこちしん)', romaji: 'onko chishin', bn: 'অতীত শিক্ষা থেকে নতুন জ্ঞান আহরণ', syllableCount: 5, category: 'advanced', jlptLevel: 'N1', exampleJp: '温故知新の精神で学ぶ。', exampleBn: 'পুরানো ঐতিহ্য ঘেঁটে নতুন আবিষ্কারের মনভাব নিয়ে শেখা।' }
];
