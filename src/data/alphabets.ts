import { AlphabetChar } from '../types';

export const HIRAGANA_CHARS: AlphabetChar[] = [
  // A Row
  { jp: 'あ', romaji: 'a', bn: 'আ', type: 'hiragana', row: 'a', exampleJp: 'あめ (Ame)', exampleBn: 'বৃষ্টি' },
  { jp: 'い', romaji: 'i', bn: 'ই', type: 'hiragana', row: 'a', exampleJp: 'いぬ (Inu)', exampleBn: 'কুকুর' },
  { jp: 'う', romaji: 'u', bn: 'উ', type: 'hiragana', row: 'a', exampleJp: 'うみ (Umi)', exampleBn: 'সমুদ্র' },
  { jp: 'え', romaji: 'e', bn: 'এ', type: 'hiragana', row: 'a', exampleJp: 'えき (Eki)', exampleBn: 'স্টেশন' },
  { jp: 'お', romaji: 'o', bn: 'ও', type: 'hiragana', row: 'a', exampleJp: 'おにぎり (Onigiri)', exampleBn: 'রাইস বল' },

  // KA Row
  { jp: 'か', romaji: 'ka', bn: 'কা', type: 'hiragana', row: 'ka', exampleJp: 'かさ (Kasa)', exampleBn: 'ছাতা' },
  { jp: 'き', romaji: 'ki', bn: 'কি', type: 'hiragana', row: 'ka', exampleJp: 'き (Ki)', exampleBn: 'গাছ' },
  { jp: 'く', romaji: 'ku', bn: 'কু', type: 'hiragana', row: 'ka', exampleJp: 'くるま (Kuruma)', exampleBn: 'গাড়ি' },
  { jp: 'け', romaji: 'ke', bn: 'কে', type: 'hiragana', row: 'ka', exampleJp: 'けいさつ (Keisatsu)', exampleBn: 'পুলিশ' },
  { jp: 'こ', romaji: 'ko', bn: 'কো', type: 'hiragana', row: 'ka', exampleJp: 'こども (Kodomo)', exampleBn: 'শিশু' },

  // SA Row
  { jp: 'さ', romaji: 'sa', bn: 'সা', type: 'hiragana', row: 'sa', exampleJp: 'さくら (Sakura)', exampleBn: 'চেরি ফুল' },
  { jp: 'し', romaji: 'shi', bn: 'শি', type: 'hiragana', row: 'sa', exampleJp: 'しんかんせん (Shinkansen)', exampleBn: 'বুলেট ট্রেন' },
  { jp: 'す', romaji: 'su', bn: 'সু', type: 'hiragana', row: 'sa', exampleJp: 'すし (Sushi)', exampleBn: 'সুশি খাবার' },
  { jp: 'せ', romaji: 'se', bn: 'সে', type: 'hiragana', row: 'sa', exampleJp: 'せんせい (Sensei)', exampleBn: 'শিক্ষক' },
  { jp: 'そ', romaji: 'so', bn: 'সো', type: 'hiragana', row: 'sa', exampleJp: 'そら (Sora)', exampleBn: 'আকাশ' },

  // TA Row
  { jp: 'た', romaji: 'ta', bn: 'তা', type: 'hiragana', row: 'ta', exampleJp: 'たまご (Tamago)', exampleBn: 'ডিম' },
  { jp: 'ち', romaji: 'chi', bn: 'চি', type: 'hiragana', row: 'ta', exampleJp: 'ちず (Chizu)', exampleBn: 'মানচিত্র' },
  { jp: 'つ', romaji: 'tsu', bn: 'ত্সু', type: 'hiragana', row: 'ta', exampleJp: 'つくえ (Tsukue)', exampleBn: 'টেবিল' },
  { jp: 'て', romaji: 'te', bn: 'তে', type: 'hiragana', row: 'ta', exampleJp: 'てがみ (Tegami)', exampleBn: 'চিঠি' },
  { jp: 'と', romaji: 'to', bn: 'তো', type: 'hiragana', row: 'ta', exampleJp: 'とけい (Tokei)', exampleBn: 'ঘড়ি' },

  // NA Row
  { jp: 'な', romaji: 'na', bn: 'না', type: 'hiragana', row: 'na', exampleJp: '夏 [なつ] (Natsu)', exampleBn: 'গ্রীষ্মকাল' },
  { jp: 'に', romaji: 'ni', bn: 'নি', type: 'hiragana', row: 'na', exampleJp: 'にく (Niku)', exampleBn: 'মাংস' },
  { jp: 'ぬ', romaji: 'nu', bn: 'নু', type: 'hiragana', row: 'na', exampleJp: 'いぬ (Inu)', exampleBn: 'কুকুর' },
  { jp: 'ね', romaji: 'ne', bn: 'নে', type: 'hiragana', row: 'na', exampleJp: 'ねこ (Neko)', exampleBn: 'বিড়াল' },
  { jp: 'の', romaji: 'no', bn: 'নো', type: 'hiragana', row: 'na', exampleJp: 'のりもの (Norimono)', exampleBn: 'যানবাহন' },

  // HA Row
  { jp: 'は', romaji: 'ha', bn: 'হা', type: 'hiragana', row: 'ha', exampleJp: 'はな (Hana)', exampleBn: 'ফুল' },
  { jp: 'ひ', romaji: 'hi', bn: 'হি', type: 'hiragana', row: 'ha', exampleJp: 'ひかり (Hikari)', exampleBn: 'আলো' },
  { jp: 'ふ', romaji: 'fu', bn: 'ফু', type: 'hiragana', row: 'ha', exampleJp: 'ふね (Fune)', exampleBn: 'জাহাজ' },
  { jp: 'へ', romaji: 'he', bn: 'হে', type: 'hiragana', row: 'ha', exampleJp: 'へや (Heya)', exampleBn: 'রুম/ঘর' },
  { jp: 'ほ', romaji: 'ho', bn: 'হো', type: 'hiragana', row: 'ha', exampleJp: 'ほん (Hon)', exampleBn: 'বই' },

  // MA Row
  { jp: 'ま', romaji: 'ma', bn: 'মা', type: 'hiragana', row: 'ma', exampleJp: 'まち (Machi)', exampleBn: 'শহর' },
  { jp: 'み', romaji: 'mi', bn: 'মি', type: 'hiragana', row: 'ma', exampleJp: 'みず (Mizu)', exampleBn: 'পানি' },
  { jp: 'む', romaji: 'mu', bn: 'মু', type: 'hiragana', row: 'ma', exampleJp: 'むし (Mushi)', exampleBn: 'পোকা' },
  { jp: 'め', romaji: 'me', bn: 'মে', type: 'hiragana', row: 'ma', exampleJp: 'めがね (Megane)', exampleBn: 'চশমা' },
  { jp: 'も', romaji: 'mo', bn: 'মো', type: 'hiragana', row: 'ma', exampleJp: 'もみじ (Momiji)', exampleBn: 'লাল পাতা' },

  // YA Row
  { jp: 'や', romaji: 'ya', bn: 'ইয়া', type: 'hiragana', row: 'ya', exampleJp: 'やま (Yama)', exampleBn: 'পাহাড়' },
  { jp: 'ゆ', romaji: 'yu', bn: 'ইউ', type: 'hiragana', row: 'ya', exampleJp: 'ゆき (Yuki)', exampleBn: 'বরফ' },
  { jp: 'よ', romaji: 'yo', bn: 'ইয়ো', type: 'hiragana', row: 'ya', exampleJp: 'よる (Yoru)', exampleBn: 'রাত' },

  // RA Row
  { jp: 'ら', romaji: 'ra', bn: 'রা', type: 'hiragana', row: 'ra', exampleJp: 'らいしゅう (Raishuu)', exampleBn: 'আগামী সপ্তাহ' },
  { jp: 'り', romaji: 'ri', bn: 'রি', type: 'hiragana', row: 'ra', exampleJp: 'りんご (Ringo)', exampleBn: 'আপেল' },
  { jp: 'る', romaji: 'ru', bn: 'রু', type: 'hiragana', row: 'ra', exampleJp: 'くるま (Kuruma)', exampleBn: 'গাড়ি' },
  { jp: 'れ', romaji: 're', bn: 'রে', type: 'hiragana', row: 'ra', exampleJp: 'れきし (Rekishi)', exampleBn: 'ইতিহাস' },
  { jp: 'ろ', romaji: 'ro', bn: 'রো', type: 'hiragana', row: 'ra', exampleJp: 'ろうそく (Rousoku)', exampleBn: 'মোমবাতি' },

  // WA Row & N
  { jp: 'わ', romaji: 'wa', bn: 'ওয়া', type: 'hiragana', row: 'wa', exampleJp: 'わたし (Watashi)', exampleBn: 'আমি' },
  { jp: 'を', romaji: 'wo', bn: 'ও/ও-পার্টিকল', type: 'hiragana', row: 'wa', exampleJp: '本を (Hon wo)', exampleBn: 'বইকে (কর্ম কারক)' },
  { jp: 'ん', romaji: 'n', bn: 'ং/ন/ন্', type: 'hiragana', row: 'wa', exampleJp: 'ほん (Hon)', exampleBn: 'বই' },

  // DAKUTEN (গা, যা, দা, বা, পা ইত্যাদি - যা কার চিহ্নের মতো টেন-টেন/মারু যুক্ত হয়)
  { jp: 'が', romaji: 'ga', bn: 'গা (Dakuten)', type: 'hiragana', row: 'dakuten', exampleJp: 'がっこう (Gakkou)', exampleBn: 'স্কুল' },
  { jp: 'ざ', romaji: 'za', bn: 'জা', type: 'hiragana', row: 'dakuten', exampleJp: 'ざっし (Zasshi)', exampleBn: 'ম্যাগাজিন' },
  { jp: 'だ', romaji: 'da', bn: 'দা', type: 'hiragana', row: 'dakuten', exampleJp: 'だいがく (Daigaku)', exampleBn: 'বিশ্ববিদ্যালয়' },
  { jp: 'ば', romaji: 'ba', bn: 'বা', type: 'hiragana', row: 'dakuten', exampleJp: 'ばす (Basu)', exampleBn: 'বাস' },
  { jp: 'ぱ', romaji: 'pa', bn: 'পা (Handakuten)', type: 'hiragana', row: 'dakuten', exampleJp: 'パン (Pan)', exampleBn: 'পাউরুটি' },
];

export const KATAKANA_CHARS: AlphabetChar[] = [
  { jp: 'ア', romaji: 'a', bn: 'আ', type: 'katakana', row: 'a', exampleJp: 'アイス (Aisu)', exampleBn: 'আইসক্রিম' },
  { jp: 'イ', romaji: 'i', bn: 'ই', type: 'katakana', row: 'a', exampleJp: 'インク (Inku)', exampleBn: 'কালি' },
  { jp: 'ウ', romaji: 'u', bn: 'উ', type: 'katakana', row: 'a', exampleJp: 'ウェブ (Webu)', exampleBn: 'ওয়েব' },
  { jp: 'エ', romaji: 'e', bn: 'এ', type: 'katakana', row: 'a', exampleJp: 'エアコン (Eakon)', exampleBn: 'এসি' },
  { jp: 'オ', romaji: 'o', bn: 'ও', type: 'katakana', row: 'a', exampleJp: 'オレンジ (Orenji)', exampleBn: 'কমলা' },

  { jp: 'カ', romaji: 'ka', bn: 'কা', type: 'katakana', row: 'ka', exampleJp: 'カメラ (Kamera)', exampleBn: 'ক্যামেরা' },
  { jp: 'キ', romaji: 'ki', bn: 'কি', type: 'katakana', row: 'ka', exampleJp: 'キャンプ (Kyanpu)', exampleBn: 'ক্যাম্প' },
  { jp: 'ク', romaji: 'ku', bn: 'কু', type: 'katakana', row: 'ka', exampleJp: 'クラス (Kurasu)', exampleBn: 'ক্লাস' },
  { jp: 'ケ', romaji: 'ke', bn: 'কে', type: 'katakana', row: 'ka', exampleJp: 'ケーキ (Keeki)', exampleBn: 'কেক' },
  { jp: 'コ', romaji: 'ko', bn: 'কো', type: 'katakana', row: 'ka', exampleJp: 'コーヒー (Koohii)', exampleBn: 'কফি' },

  { jp: 'サ', romaji: 'sa', bn: 'সা', type: 'katakana', row: 'sa', exampleJp: 'サイン (Sain)', exampleBn: 'স্বাক্ষর' },
  { jp: 'シ', romaji: 'shi', bn: 'শি', type: 'katakana', row: 'sa', exampleJp: 'シャツ (Shatsu)', exampleBn: 'শার্ট' },
  { jp: 'ス', romaji: 'su', bn: 'সু', type: 'katakana', row: 'sa', exampleJp: 'スポーツ (Supootsu)', exampleBn: 'খেলাধুলা' },
  { jp: 'セ', romaji: 'se', bn: 'সে', type: 'katakana', row: 'sa', exampleJp: 'センター (Sentaa)', exampleBn: 'সেন্টার' },
  { jp: 'ソ', romaji: 'so', bn: 'সো', type: 'katakana', row: 'sa', exampleJp: 'ソフト (Sofuto)', exampleBn: 'সফটওয়্যার' },

  { jp: 'タ', romaji: 'ta', bn: 'তা', type: 'katakana', row: 'ta', exampleJp: 'タクシー (Takushii)', exampleBn: 'ট্যাক্সি' },
  { jp: 'チ', romaji: 'chi', bn: 'চি', type: 'katakana', row: 'ta', exampleJp: 'チーム (Chiimu)', exampleBn: 'টিম/দল' },
  { jp: 'ツ', romaji: 'tsu', bn: 'ত্সু', type: 'katakana', row: 'ta', exampleJp: 'ツアー (Tuaa)', exampleBn: 'ট্যুর/ভ্রমণ' },
  { jp: 'テ', romaji: 'te', bn: 'তে', type: 'katakana', row: 'ta', exampleJp: 'テスト (Tesuto)', exampleBn: 'পরীক্ষা' },
  { jp: 'ト', romaji: 'to', bn: 'তো', type: 'katakana', row: 'ta', exampleJp: 'トマト (Tomato)', exampleBn: 'টমেটো' },

  { jp: 'ナ', romaji: 'na', bn: 'না', type: 'katakana', row: 'na', exampleJp: 'ナイフ (Naifu)', exampleBn: 'ছুরি' },
  { jp: 'ニ', romaji: 'ni', bn: 'নি', type: 'katakana', row: 'na', exampleJp: 'ニュース (Nyuusu)', exampleBn: 'সংবাদ' },
  { jp: 'ヌ', romaji: 'nu', bn: 'নু', type: 'katakana', row: 'na', exampleJp: 'ヌードル (Nuudoru)', exampleBn: 'নুডুলস' },
  { jp: 'ネ', romaji: 'ne', bn: 'নে', type: 'katakana', row: 'na', exampleJp: 'ネクタイ (Nekutai)', exampleBn: 'টাই' },
  { jp: 'ノ', romaji: 'no', bn: 'নো', type: 'katakana', row: 'na', exampleJp: 'ノート (Nooto)', exampleBn: 'নোটবুক' },

  { jp: 'ハ', romaji: 'ha', bn: 'হা', type: 'katakana', row: 'ha', exampleJp: 'ハンバーガー (Hanbaagaa)', exampleBn: 'বার্গার' },
  { jp: 'ヒ', romaji: 'hi', bn: 'হি', type: 'katakana', row: 'ha', exampleJp: 'ヒーロー (Hiiroo)', exampleBn: 'হিরো' },
  { jp: 'フ', romaji: 'fu', bn: 'ফু', type: 'katakana', row: 'ha', exampleJp: 'ファイル (Fairu)', exampleBn: 'ফাইল' },
  { jp: 'ヘ', romaji: 'he', bn: 'হে', type: 'katakana', row: 'ha', exampleJp: 'ヘリコプター (Herikoputaa)', exampleBn: 'হেলিকপ্টার' },
  { jp: 'ホ', romaji: 'ho', bn: 'হো', type: 'katakana', row: 'ha', exampleJp: 'ホテル (Hoteru)', exampleBn: 'হোটেল' },

  { jp: 'マ', romaji: 'ma', bn: 'মা', type: 'katakana', row: 'ma', exampleJp: 'マイク (Maiku)', exampleBn: 'মাইক' },
  { jp: 'ミ', romaji: 'mi', bn: 'মি', type: 'katakana', row: 'ma', exampleJp: 'ミルク (Miruku)', exampleBn: 'দুধ' },
  { jp: 'ム', romaji: 'mu', bn: 'মু', type: 'katakana', row: 'ma', exampleJp: 'ムービー (Muubii)', exampleBn: 'মুভি' },
  { jp: 'メ', romaji: 'me', bn: 'মে', type: 'katakana', row: 'ma', exampleJp: 'メール (Meeru)', exampleBn: 'মেইল' },
  { jp: 'モ', romaji: 'mo', bn: 'মো', type: 'katakana', row: 'ma', exampleJp: 'モニター (Monitaa)', exampleBn: 'মনিটর' },

  { jp: 'ヤ', romaji: 'ya', bn: 'ইয়া', type: 'katakana', row: 'ya', exampleJp: 'ヤング (Yangu)', exampleBn: 'তরুণ' },
  { jp: 'ユ', romaji: 'yu', bn: 'ইউ', type: 'katakana', row: 'ya', exampleJp: 'ユニフォーム (Yunifoomu)', exampleBn: 'ইউনিফর্ম' },
  { jp: 'ヨ', romaji: 'yo', bn: 'ইয়ো', type: 'katakana', row: 'ya', exampleJp: 'ヨーグルト (Yooguruto)', exampleBn: 'দই' },

  { jp: 'ラ', romaji: 'ra', bn: 'রা', type: 'katakana', row: 'ra', exampleJp: 'ラジオ (Rajio)', exampleBn: 'রেডিও' },
  { jp: 'リ', romaji: 'ri', bn: 'রি', type: 'katakana', row: 'ra', exampleJp: 'リーダー (Riidaa)', exampleBn: 'লিডার' },
  { jp: 'ル', romaji: 'ru', bn: 'রু', type: 'katakana', row: 'ra', exampleJp: 'ルール (Ruuru)', exampleBn: 'রুল/নিয়ম' },
  { jp: 'レ', romaji: 're', bn: 'রে', type: 'katakana', row: 'ra', exampleJp: 'レストラン (Resutoran)', exampleBn: 'রেস্তোরাঁ' },
  { jp: 'ロ', romaji: 'ro', bn: 'রো', type: 'katakana', row: 'ra', exampleJp: 'ロボット (Robotto)', exampleBn: 'রোবট' },

  { jp: 'ワ', romaji: 'wa', bn: 'ওয়া', type: 'katakana', row: 'wa', exampleJp: 'ワイン (Wain)', exampleBn: 'ওয়াইন' },
  { jp: 'ヲ', romaji: 'wo', bn: 'ও', type: 'katakana', row: 'wa', exampleJp: 'ヲ (Wo)', exampleBn: 'কদাচিৎ ব্যবহৃত' },
  { jp: 'ン', romaji: 'n', bn: 'ং/ন', type: 'katakana', row: 'wa', exampleJp: 'ペン (Pen)', exampleBn: 'কলম' },
];
