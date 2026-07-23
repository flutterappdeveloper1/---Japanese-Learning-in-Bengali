import { SentenceItem } from '../types';

export const SENTENCES_LIST_5: SentenceItem[] = [
  // -------------------------------------------------------------
  // Category: Textbook & SOV Grammar (পাঠ্যবই ও গ্রামার)
  // -------------------------------------------------------------
  {
    id: 's-txt-1',
    jp: '私は 毎日 ７時に 起きて、日本語を 勉強します。',
    romaji: 'Watashi wa mainichi shichiji ni okite, nihongo o benkyou shimasu.',
    bn: 'আমি প্রতিদিন ৭টায় ঘুম থেকে উঠে জাপানি ভাষা শিখি।',
    category: 'textbook',
    categoryNameBn: 'পাঠ্যবই ও ব্যাকরণ',
    contextBn: 'জাপানি ভাষার দৈনন্দিন রুটিন প্রকাশের আদর্শ SOV বাক্য।',
    grammarTipBn: '～て ফর্ম দিয়ে একাধিক ঘটনা পরপর ঘটে যাওয়া বোঝায় (Sequential Actions)।',
    breakdown: [
      { jp: '私', romaji: 'Watashi', bn: 'আমি (Subject)', role: 'Subject' },
      { jp: '毎日７時に', romaji: 'Mainichi shichiji ni', bn: 'প্রতিদিন ৭টায়', role: 'Time' },
      { jp: '起きて', romaji: 'Okite', bn: 'উঠে (Te-form)', role: 'Conjunctive' },
      { jp: '日本語を', romaji: 'Nihongo o', bn: 'জাপানি ভাষা (Object)', role: 'Object' },
      { jp: '勉強します', romaji: 'Benkyou shimasu', bn: 'পড়াশোনা করি (Verb)', role: 'Verb' },
    ],
  },
  {
    id: 's-txt-2',
    jp: '図書館で 本を 借りて、家で 読みました。',
    romaji: 'Toshokan de hon o karite, ie de yomimashita.',
    bn: 'লাইব্রেরি থেকে বই ধার নিয়ে বাড়িতে বসে পড়েছিলাম।',
    category: 'textbook',
    categoryNameBn: 'পাঠ্যবই ও ব্যাকরণ',
    contextBn: 'স্থান এবং ক্রিয়ার অতীত সংযোগের উদাহরণ।',
    grammarTipBn: 'で পার্টিকেল ক্রিয়া সম্পাদনের স্থান প্রকাশ করে।',
    breakdown: [
      { jp: '図書館で', romaji: 'Toshokan de', bn: 'লাইব্রেরিতে', role: 'Place' },
      { jp: '本を', romaji: 'Hon o', bn: 'বই', role: 'Object' },
      { jp: '借りて', romaji: 'Karite', bn: 'ধার নিয়ে', role: 'Te-form' },
      { jp: '読みました', romaji: 'Yomimashita', bn: 'পড়েছিলাম', role: 'Past Verb' },
    ],
  },
  {
    id: 's-txt-3',
    jp: '雨が 降っているから、傘を 持って 行ったほうが いいです。',
    romaji: 'Ame ga futte iru kara, kasa o motte itta hou ga ii desu.',
    bn: 'যেহেতু বৃষ্টি পড়ছে, তাই ছাতা সাথে নিয়ে যাওয়া ভালো হবে।',
    category: 'textbook',
    categoryNameBn: 'পাঠ্যবই ও ব্যাকরণ',
    contextBn: 'কারণ দর্শানো এবং পরামর্শ দেয়ার ব্যাকরণ বাক্য।',
    grammarTipBn: 'から = কারণ/যেহেতু। ～たほうがいい = করা ভালো হবে।',
    breakdown: [
      { jp: '雨が降っているから', romaji: 'Ame ga futte iru kara', bn: 'যেহেতু বৃষ্টি পড়ছে', role: 'Reason' },
      { jp: '傘を', romaji: 'Kasa o', bn: 'ছাতা', role: 'Object' },
      { jp: '持って行ったほうがいい', romaji: 'Motte itta hou ga ii', bn: 'নিয়ে যাওয়া ভালো', role: 'Advice Pattern' },
    ],
  },

  // -------------------------------------------------------------
  // Category: Regional Dialects (আঞ্চলিক ও প্রাত্যহিক ডায়ালেক্ট)
  // -------------------------------------------------------------
  {
    id: 's-reg-1',
    jp: 'ほんまに ありがとう！めっちゃ 助かったわ。（関西弁）',
    romaji: 'Honmani arigatou! Meccha tasukatta wa. (Kansai-ben)',
    bn: 'সত্যি অশেষ ধন্যবাদ ভাই! দারুণ উপকার হলো রে! (কানসাই আঞ্চলিক রূপ)',
    category: 'regional',
    categoryNameBn: 'আঞ্চলিক ও ডায়ালেক্ট',
    contextBn: 'ওসাকা/কিয়োটো এলাকার বন্ধুমহলে ব্যবহৃত ক্যাজুয়াল ভাষা।',
    grammarTipBn: 'ほんまに (Honmani) = 本当に। めっちゃ (Meccha) = とても।',
    breakdown: [
      { jp: 'ほんまに', romaji: 'Honmani', bn: 'সত্যি সত্যিই', role: 'Dialect Adverb' },
      { jp: 'めっちゃ', romaji: 'Meccha', bn: 'ভীষণভাবে', role: 'Slang Adverb' },
      { jp: '助かったわ', romaji: 'Tasukatta wa', bn: 'উপকার হলো রে', role: 'Casual Past Verb' },
    ],
  },
  {
    id: 's-reg-2',
    jp: 'それ、なにしとんの？早う 行こうや！（関西弁）',
    romaji: 'Sore, nani shiton no? Hayau ikou ya! (Kansai-ben)',
    bn: 'আরে, ওইটা কী করছিস? জলদি চল রে! (ওসাকা কাইয়ুম ভঙ্গি)',
    category: 'regional',
    categoryNameBn: 'আঞ্চলিক ও ডায়ালেক্ট',
    contextBn: 'ঘনিষ্ঠ বন্ধুদের মধ্যে ওসাকার আঞ্চলিক ভাষায় তাগাদা দেওয়া।',
    grammarTipBn: 'なにしとんの = 何をしているの। 早う = 早く।',
    breakdown: [
      { jp: 'なにしとんの', romaji: 'Nani shiton no', bn: 'কী করছিস রে', role: 'Kansai Question' },
      { jp: '早う', romaji: 'Hayau', bn: 'তাড়াতাড়ি', role: 'Kansai Adverb' },
      { jp: '行こうや', romaji: 'Ikou ya', bn: 'চল যাই', role: 'Kansai Volitional' },
    ],
  },

  // -------------------------------------------------------------
  // Category: Project Management & IT (প্রজেক্ট ও প্রযুক্তি)
  // -------------------------------------------------------------
  {
    id: 's-prj-1',
    jp: 'プロジェクトの 進捗状況は 順調です。スケジュール通りに進んでいます。',
    romaji: 'Purojekuto no shinchaku joukyou wa junchou desu. Sukejuuru doori ni susunde imasu.',
    bn: 'প্রজেক্টের কাজের অগ্রগতি বেশ সন্তোষজনক। নির্ধারিত সিডিউল অনুযায়ী এগিয়ে চলছে।',
    category: 'project',
    categoryNameBn: 'প্রজেক্ট ও প্রযুক্তি',
    contextBn: 'সফটওয়্যার বা প্রজেক্ট মিটিংয়ে ক্লায়েন্টকে বর্তমান স্ট্যাটাস রিপোর্ট।',
    grammarTipBn: '通りに (Doori ni) = অনুযায়ী/ধারাবাহিকতায়। 順調 (Junchou) = মসৃণ।',
    breakdown: [
      { jp: '進捗状況', romaji: 'Shinchaku joukyou', bn: 'কাজের অগ্রগতি', role: 'Noun' },
      { jp: '順調です', romaji: 'Junchou desu', bn: 'সন্তোষজনক/ঠিক আছে', role: 'Adjective' },
      { jp: 'スケジュール通りに', romaji: 'Sukejuuru doori ni', bn: 'সিডিউল অনুযায়ী', role: 'Structure' },
      { jp: '進んでいます', romaji: 'Susunde imasu', bn: 'এগিয়ে চলছে', role: 'Continuous Verb' },
    ],
  },
  {
    id: 's-prj-2',
    jp: 'システムテスト中に バグが 発見されました。至急 修正が必要です。',
    romaji: 'Shisutemu tesuto chuu ni bagu ga hakken saremashita. Shikyuu shuusei ga hitsuyou desu.',
    bn: 'সিস্টেম টেস্টের সময় একটি বাগ ধরা পড়েছে। জরুরি ভিত্তিতে এটি ফিক্স বা সংশোধন করা প্রয়োজন।',
    category: 'project',
    categoryNameBn: 'প্রজেক্ট ও প্রযুক্তি',
    contextBn: 'আইটি বা সফটওয়্যার টিম মিটিংয়ে এরর/বাগ সম্পর্কিত নোটিফিকেশন।',
    grammarTipBn: '発見される (Hakken sareru) হলো 発見する এর প্যাসিভ/কর্মবাচ্য রূপ।',
    breakdown: [
      { jp: 'バグ', romaji: 'Bagu', bn: 'বাগ/এরর', role: 'Noun' },
      { jp: '発見されました', romaji: 'Hakken saremashita', bn: 'ধরা পড়েছে', role: 'Passive Verb' },
      { jp: '修正が必要', romaji: 'Shuusei ga hitsuyou', bn: 'ফিক্স করা প্রয়োজন', role: 'Phrase' },
    ],
  },
];
