import { WordItem } from '../types';

export const WORDS_LIST_7: WordItem[] = [
  // -------------------------------------------------------------
  // Education, Study & JLPT Vocab (শিক্ষা ও পরীক্ষা)
  // -------------------------------------------------------------
  { id: 'w-321', jp: '勉強 [べんきょう]', romaji: 'Benkyou', bn: 'পড়াশোনা / অধ্যয়ন', syllableCount: 4, hasDakuten: true, category: 'work', exampleJp: '日本語を 勉強します。', exampleBn: 'জাপানি ভাষা শিখছি।' },
  { id: 'w-322', jp: '宿題 [しゅくだい]', romaji: 'Shukudai', bn: 'হোমওয়ার্ক / বাড়ির কাজ', syllableCount: 4, hasDakuten: true, category: 'work', exampleJp: '宿題を します。', exampleBn: 'বাড়ির কাজ করছি।' },
  { id: 'w-323', jp: '試験 [しけん]', romaji: 'Shiken', bn: 'পরীক্ষা', syllableCount: 3, category: 'work', exampleJp: '明日は 試験です。', exampleBn: 'আগামীকাল পরীক্ষা।' },
  { id: 'w-324', jp: '質問 [しつもん]', romaji: 'Shitsumon', bn: 'প্রশ্ন', syllableCount: 4, category: 'work', exampleJp: '質問が あります。', exampleBn: 'আমার একটি প্রশ্ন আছে।' },
  { id: 'w-325', jp: '答え [こたえ]', romaji: 'Kotae', bn: 'উত্তর', syllableCount: 3, category: 'work', exampleJp: '正しい 答えです。', exampleBn: 'সঠিক উত্তর।' },
  { id: 'w-326', jp: '意味 [いみ]', romaji: 'Imi', bn: 'অর্থ / মানা', syllableCount: 2, category: 'work', exampleJp: '意味を 教えてください。', exampleBn: 'অর্থটি বুঝিয়ে দিন।' },
  { id: 'w-327', jp: '漢字 [かんじ]', romaji: 'Kanji', bn: 'কাঞ্জি বর্ণমালা', syllableCount: 3, hasDakuten: true, category: 'work', exampleJp: '漢字を 書きます。', exampleBn: 'কাঞ্জি লিখি।' },
  { id: 'w-328', jp: 'ひらがな [ひらがな]', romaji: 'Hiragana', bn: 'হিরাগানা বর্ণমালা', syllableCount: 4, hasDakuten: true, category: 'work', exampleJp: 'ひらがなを 覚えます。', exampleBn: 'হিরাগানা মুখস্থ করছি।' },
  { id: 'w-329', jp: 'カタカナ [カタカナ]', romaji: 'Katakana', bn: 'কাতাকানা বর্ণমালা', syllableCount: 4, category: 'work', exampleJp: 'カタカナで 書きます。', exampleBn: 'কাতাকানায় লিখি।' },
  { id: 'w-330', jp: '文法 [ぶんぽう]', romaji: 'Bunpou', bn: 'ব্যাকরণ / গ্রামার', syllableCount: 4, hasDakuten: true, category: 'work', exampleJp: '日本語の 文法です。', exampleBn: 'জাপানি ভাষার ব্যাকরণ।' },

  // -------------------------------------------------------------
  // Weather, Nature & Extra (আবহাওয়া ও অতিরিক্ত)
  // -------------------------------------------------------------
  { id: 'w-331', jp: '晴れ [はれ]', romaji: 'Hare', bn: 'রোদ / রৌদ্রোজ্জ্বল', syllableCount: 2, category: 'nature', exampleJp: '今日は 晴れです。', exampleBn: 'আজ রৌদ্রোজ্জ্বল।' },
  { id: 'w-332', jp: '曇り [くもり]', romaji: 'Kumori', bn: 'মেঘলা আবহাওয়া', syllableCount: 3, category: 'nature', exampleJp: '空が 曇っています。', exampleBn: 'আকাশ মেঘলা।' },
  { id: 'w-333', jp: '台風 [たいふう]', romaji: 'Taifuu', bn: 'টাইফুন / ঘূর্ণিঝড়', syllableCount: 4, category: 'nature', exampleJp: '台風が 来ます。', exampleBn: 'টাইফুন আসছে।' },
  { id: 'w-334', jp: '地震 [じしん]', romaji: 'Jishin', bn: 'ভূমিকম্প', syllableCount: 3, hasDakuten: true, category: 'nature', exampleJp: '地震に 注意します。', exampleBn: 'ভূমিকম্পে সতর্ক থাকুন।' },
  { id: 'w-335', jp: '津波 [つなみ]', romaji: 'Tsunami', bn: 'সুনামি', syllableCount: 3, category: 'nature', exampleJp: '津波警報です。', exampleBn: 'সুনামির সতর্কতা।' },
  { id: 'w-336', jp: '川 [かわ]', romaji: 'Kawa', bn: 'নদী', syllableCount: 2, category: 'nature', exampleJp: '美しい 川です。', exampleBn: 'সুন্দর নদী।' },
  { id: 'w-337', jp: '滝 [たき]', romaji: 'Taki', bn: 'ঝর্ণা', syllableCount: 2, category: 'nature', exampleJp: '大きな 滝です。', exampleBn: 'বড় ঝর্ণা।' },
  { id: 'w-338', jp: '湖 [みずうみ]', romaji: 'Mizuumi', bn: 'হ্রদ / লেক', syllableCount: 4, hasDakuten: true, category: 'nature', exampleJp: '静かな 湖です。', exampleBn: 'শান্ত লেক।' },
  { id: 'w-339', jp: '谷 [たに]', romaji: 'Tani', bn: 'উপত্যকা / খাদ', syllableCount: 2, category: 'nature', exampleJp: '深い 谷です。', exampleBn: 'গভীর খাদ।' },
  { id: 'w-340', jp: '原っぱ [はらっぱ]', romaji: 'Harappa', bn: 'খোলা মাঠ / প্রান্তর', syllableCount: 4, category: 'nature', exampleJp: '広い 原っぱです。', exampleBn: 'প্রশস্ত প্রান্তর।' },
  { id: 'w-341', jp: '緑 [みどり]', romaji: 'Midori', bn: 'সবুজ রঙ / সবুজ প্রকৃতি', syllableCount: 3, hasDakuten: true, category: 'nature', exampleJp: '豊かな 緑です。', exampleBn: 'সবুজ গাছপালায় ঘেরা।' },
  { id: 'w-342', jp: '空気 [くうき]', romaji: 'Kuuki', bn: 'বাতাস / বাতাস', syllableCount: 3, category: 'nature', exampleJp: '新鮮な 空気です。', exampleBn: 'টাটকা নিশ্বাস।' },
  { id: 'w-343', jp: '宇宙 [うちゅう]', romaji: 'Uchuu', bn: 'মহাকাশ', syllableCount: 3, category: 'nature', exampleJp: '広い 宇宙です。', exampleBn: 'অসীম মহাকাশ।' },
  { id: 'w-344', jp: '地球 [ちきゅう]', romaji: 'Chikyuu', bn: 'পৃথিবী', syllableCount: 4, category: 'nature', exampleJp: '美しい 地球です。', exampleBn: 'সুন্দর পৃথিবী।' },
  { id: 'w-345', jp: '未来 [みらい]', romaji: 'Mirai', bn: 'ভবিষ্যৎ', syllableCount: 3, category: 'time', exampleJp: '明るい 未来です。', exampleBn: 'উজ্জ্বল ভবিষ্যৎ।' },
  { id: 'w-346', jp: '過去 [かこ]', romaji: 'Kako', bn: 'অতীত', syllableCount: 2, category: 'time', exampleJp: '過去の 出来事です。', exampleBn: 'অতীতের ঘটনা।' },
  { id: 'w-347', jp: '現在 [げんざい]', romaji: 'Genzai', bn: 'বর্তমান', syllableCount: 4, hasDakuten: true, category: 'time', exampleJp: '現在の 状況です。', exampleBn: 'বর্তমান পরিস্থিতি।' },
  { id: 'w-348', jp: '平和 [へいわ]', romaji: 'Heiwa', bn: 'শান্তি', syllableCount: 3, category: 'feelings', exampleJp: '世界平和です。', exampleBn: 'বিশ্ব শান্তি।' },
  { id: 'w-349', jp: '希望 [きぼう]', romaji: 'Kibou', bn: 'আশা / প্রত্যাশা', syllableCount: 3, category: 'feelings', exampleJp: '新しい 希望です。', exampleBn: 'নতুন আশা।' },
  { id: 'w-350', jp: '勇気 [ゆうき]', romaji: 'Yuuki', bn: 'সাহস', syllableCount: 3, category: 'feelings', exampleJp: '勇気を 出します。', exampleBn: 'সাহস সঞ্চয় করা।' },
];
