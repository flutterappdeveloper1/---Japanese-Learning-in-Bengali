import { SentenceItem } from '../types';

export const JLPT_SENTENCES_DATABASE: SentenceItem[] = [
  // ==========================================
  // JLPT N5 (Basic / শিক্ষানবিশ)
  // ==========================================
  {
    id: 'jlpt-s-n5-1',
    jp: 'はじめまして。わたしは シャリフです。どうぞ よろしく。',
    romaji: 'Hajimemashite. Watashi wa Sharif desu. Douzo yoroshiku.',
    bn: 'প্রথম পরিচয়। আমি শরিফ। আপনার সাথে পরিচিত হয়ে খুব ভালো লাগল।',
    category: 'general',
    categoryNameBn: 'সাধারণ পরিচয় (N5)',
    jlptLevel: 'N5',
    contextBn: 'জাপানিদের সাথে প্রথম সাক্ষাতে সম্ভাষণ প্রকাশের মূল বাক্য।',
    grammarTipBn: '～です দিয়ে সৌজন্যমূলক বিনয়ী বাক্য শেষ করা হয়।',
    breakdown: [
      { jp: 'はじめまして', romaji: 'Hajimemashite', bn: 'শুভ পরিচয়', role: 'Greeting' },
      { jp: 'わたしは', romaji: 'Watashi wa', bn: 'আমি (Topic)', role: 'Subject' },
      { jp: 'シャリフです', romaji: 'Sharif desu', bn: 'শরিফ হই', role: 'Predicate' },
      { jp: 'どうぞよろしく', romaji: 'Douzo yoroshiku', bn: 'সহযোগিতা কাম্য', role: 'Expression' },
    ],
  },
  {
    id: 'jlpt-s-n5-2',
    jp: 'すみません、これは いくらですか？',
    romaji: 'Sumimasen, kore wa ikura desu ka?',
    bn: 'ক্ষমা করবেন, এটার দাম কত?',
    category: 'shopping',
    categoryNameBn: 'কেনাকাটা (N5)',
    jlptLevel: 'N5',
    contextBn: 'দোকান বা সুপারমার্কেটে পণ্যের দাম জিজ্ঞাসা করার বাক্য।',
    grammarTipBn: 'いくら (ikura) = কত দাম? か হলো প্রশ্নবোধক পার্টিকেল।',
    breakdown: [
      { jp: 'すみません', romaji: 'Sumimasen', bn: 'ক্ষমা করবেন', role: 'Polite Intro' },
      { jp: 'これは', romaji: 'Kore wa', bn: 'এটি (Topic)', role: 'Subject' },
      { jp: 'いくらですか', romaji: 'Ikura desu ka', bn: 'কত দাম?', role: 'Question' },
    ],
  },
  {
    id: 'jlpt-s-n5-3',
    jp: '毎朝 ７時に 起きて、コーヒーを 飲みます。',
    romaji: 'Maiasa shichiji ni okite, koohii o nomimasu.',
    bn: 'প্রতিদিন সকালে ৭টায় ঘুম থেকে উঠে কফি পান করি।',
    category: 'textbook',
    categoryNameBn: 'দৈনন্দিন রুটিন (N5)',
    jlptLevel: 'N5',
    contextBn: 'দৈনন্দিন অভ্যাসের ধারাবাহিক কাজ প্রকাশ।',
    grammarTipBn: '～て ফর্ম দিয়ে পর পর সংঘটিত দুইটি কাজকে যুক্ত করা যায়।',
    breakdown: [
      { jp: '毎朝', romaji: 'Maiasa', bn: 'প্রতি সকালে', role: 'Time' },
      { jp: '７時に起きて', romaji: 'Shichiji ni okite', bn: '৭টায় ঘুম থেকে উঠে', role: 'Te-form Action' },
      { jp: 'コーヒーを', romaji: 'Koohii o', bn: 'কফি', role: 'Object' },
      { jp: '飲みます', romaji: 'Nomimasu', bn: 'পান করি', role: 'Verb' },
    ],
  },

  // ==========================================
  // JLPT N4 (Elementary / মাধ্যমিক)
  // ==========================================
  {
    id: 'jlpt-s-n4-1',
    jp: 'パスポートを なくして しまいました。どうすれば いいですか？',
    romaji: 'Pasupooto o nakushite shimaimashita. Dou sureba ii desu ka?',
    bn: 'পাসপোর্টটি হারিয়ে ফেলেছি! এখন কী করা উচিত?',
    category: 'travel',
    categoryNameBn: 'ভ্রমণ ও ইমার্জেন্সি (N4)',
    jlptLevel: 'N4',
    contextBn: 'দুর্ঘটনাবশত ভুল করা বা বিপদে পড়ার অনুভূতি ও পরামর্শ চাওয়া।',
    grammarTipBn: '～てしまいました (te shimaimashita) = অনুশোচনা বা অনাকাঙ্ক্ষিত ঘটনা বোঝায়।',
    breakdown: [
      { jp: 'パスポートを', romaji: 'Pasupooto o', bn: 'পাসপোর্ট', role: 'Object' },
      { jp: 'なくしてしまいました', romaji: 'Nakushite shimaimashita', bn: 'ভুলবশত হারিয়ে ফেলেছি', role: 'Regret Form' },
      { jp: 'どうすればいいですか', romaji: 'Dou sureba ii desu ka', bn: 'কী করা উচিত?', role: 'Advice Seeking' },
    ],
  },
  {
    id: 'jlpt-s-n4-2',
    jp: '雨が 降りそうだから、洗濯物を 取り込んだほうが いいよ。',
    romaji: 'Ame ga furisou da kara, sentakumono o torikonda hou ga ii yo.',
    bn: 'বৃষ্টি হতে যাচ্ছে মনে হচ্ছে, তাই শুকানো কাপড়গুলো তুলে নেওয়া ভালো হবে।',
    category: 'daily',
    categoryNameBn: 'পারিবারিক অভিজ্ঞতা (N4)',
    jlptLevel: 'N4',
    contextBn: 'আবহাওয়া দেখে পূর্বাভাস ও পরামর্শ দেওয়া।',
    grammarTipBn: '～そう (sou) = অবস্থা দেখে মনে হওয়া। ～たほうがいい = পরামর্শ দেওয়া।',
    breakdown: [
      { jp: '雨が降りそうだから', romaji: 'Ame ga furisou da kara', bn: 'বৃষ্টি আসবে বলে মনে হচ্ছে তাই', role: 'Prediction' },
      { jp: '洗濯物を', romaji: 'Sentakumono o', bn: 'ধোয়া কাপড়', role: 'Object' },
      { jp: '取り込んだほうがいいよ', romaji: 'Torikonda hou ga ii yo', bn: 'ভেতরে তুলে নেওয়া ভালো', role: 'Suggestion' },
    ],
  },

  // ==========================================
  // JLPT N3 (Intermediate / মধ্যবর্তী উচ্চ)
  // ==========================================
  {
    id: 'jlpt-s-n3-1',
    jp: 'どんなに 困難な 状況であっても、最後まで 諦めずに 挑戦し続けます。',
    romaji: 'Donna ni konnan na joukyou de aatemo, saigo made akiramezu ni chousen shitsuzukemasu.',
    bn: 'পরিস্থিতি যতই কঠিন হোক না কেন, শেষ মুহূর্ত পর্যন্ত হাল না ছেড়ে প্রচেষ্টা চালিয়ে যাব।',
    category: 'official',
    categoryNameBn: 'দৃঢ় সংকল্প ও প্রেষণা (N3)',
    jlptLevel: 'N3',
    contextBn: 'কঠিন পরিস্থিতিতে লক্ষ্য অর্জনের মানসিকতা প্রকাশ।',
    grammarTipBn: 'どんなに～ても = পরিস্থিতি যাই হোক না কেন। ～ずに = না করে।',
    breakdown: [
      { jp: 'どんなに困難であっても', romaji: 'Donna ni konnan de aatemo', bn: 'যতটা কঠিন পরিস্থিতিই হোক', role: 'Concessive' },
      { jp: '諦めずに', romaji: 'Akiramezu ni', bn: 'হাল না ছেড়ে', role: 'Negative Manner' },
      { jp: '挑戦し続けます', romaji: 'Chousen shitsuzukemasu', bn: 'চেষ্টা চালিয়ে যাব', role: 'Continuation' },
    ],
  },
  {
    id: 'jlpt-s-n3-2',
    jp: 'お客様の ご要望に 応じて、最適な ソリューションを ご提案いたします。',
    romaji: 'Okyakusama no go-youbou ni oujite, saiteki na soryuushon o go-teian itashimasu.',
    bn: 'সম্মানিত ক্লায়েন্টের চাহিদা অনুযায়ী আমরা সেরা ও যথাযথ সমাধানটি প্রস্তাব করব।',
    category: 'business',
    categoryNameBn: 'ব্যবসা ও ক্লায়েন্ট মিটিং (N3)',
    jlptLevel: 'N3',
    contextBn: 'আইটি বা কর্পোরেট ব্যবসায় সম্মানিত কাস্টমারকে প্রস্তাব দেওয়ার কেইগো ভাষা।',
    grammarTipBn: '～に応じて (ni oujite) = চাহিদা বা অবস্থা অনুসারে। ご提案いたします = নম্র কেইগো (Kenjougo)।',
    breakdown: [
      { jp: 'お客様のご要望に応じて', romaji: 'Okyakusama no goyoubou ni oujite', bn: 'ক্লায়েন্টের চাহিদা অনুযায়ী', role: 'Business Pattern' },
      { jp: '最適なソリューションを', romaji: 'Saiteki na soryuushon o', bn: 'সেরা সমাধানটি', role: 'Object' },
      { jp: 'ご提案いたします', romaji: 'Goteian itashimasu', bn: 'নম্রভাবে প্রস্তাব করছি', role: 'Humble Verb' },
    ],
  },

  // ==========================================
  // JLPT N2 (Advanced / ব্যবসায়ী ও উচ্চমান)
  // ==========================================
  {
    id: 'jlpt-s-n2-1',
    jp: '今回の プロジェクトの 成功は、チーム全員の 献身的な 協力なくしては 語れません。',
    romaji: 'Konkai no purojekuto no seikou wa, chiimu zen-in no kenshin teki na kyouryoku nakushite wa kataremasen.',
    bn: 'চলতি প্রজেক্টের এই মহতী সাফল্য, পুরো টিমের আত্মত্যাগমূলক সহযোগিতা ছাড়া কোনোভাবেই কল্পনা করা যায় না।',
    category: 'project',
    categoryNameBn: 'প্রজেক্ট ও টিম এপ্রিসিয়েশন (N2)',
    jlptLevel: 'N2',
    contextBn: 'অফিস প্রজেক্টের সাকসেস উদযাপনে বা প্রেজেন্টেশনে টিমকে সম্মান জানানো।',
    grammarTipBn: '～なくしては～ない (nakushite wa ... nai) = ... ছাড়া কোনোভাবেই সম্ভব নয়।',
    breakdown: [
      { jp: 'プロジェクトの成功は', romaji: 'Purojekuto no seikou wa', bn: 'প্রজেক্টের সাফল্য', role: 'Topic' },
      { jp: '献身的な協力なくしては', romaji: 'Kenshin teki na kyouryoku nakushite wa', bn: 'উৎসর্গীকৃত সহযোগিতা ছাড়া', role: 'Condition Pattern' },
      { jp: '語れません', romaji: 'Kataremasen', bn: 'কথা বা মূল্যায়ন করা অসম্ভব', role: 'Potential Negative' },
    ],
  },

  // ==========================================
  // JLPT N1 (Mastery / পেশাদার ও সাবলীল)
  // ==========================================
  {
    id: 'jlpt-s-n1-1',
    jp: 'どんなに 科学技術が 発達しようとも、人と 人との 心の 繋がりこそが 最も 尊いものである。',
    romaji: 'Donna ni kagaku gijutsu ga hattatsu shiyou tomo, hito to hito to no kokoro no tsunagari koso ga mottomo toutoi mono de aru.',
    bn: 'বিজ্ঞান ও প্রযুক্তি যতই চরম শিখরে পৌঁছুক না কেন, মানুষের সাথে মানুষের হৃদয়ের বন্ধনই পরম অমূল্য ও শ্রদ্ধেয়।',
    category: 'official',
    categoryNameBn: 'পেশাদার চিন্তা ও দর্শন (N1)',
    jlptLevel: 'N1',
    contextBn: 'অ্যাকাডেমিক নিবন্ধ বা দর্শনে উচ্চাঙ্গের চিন্তাভাবনা প্রকাশের রূপ।',
    grammarTipBn: '～ようとも (you tomo) = যতই সংঘটিত হোক না কেন। ～こそ (koso) = জোরালো গুরুত্ব।',
    breakdown: [
      { jp: '科学技術が発達しようとも', romaji: 'Kagaku gijutsu ga hattatsu shiyou tomo', bn: 'প্রযুক্তি যতই উন্নত হোক', role: 'High Volitional' },
      { jp: '心の繋がりこそが', romaji: 'Kokoro no tsunagari koso ga', bn: 'হৃদয়ের সম্পর্কই মূলত', role: 'Emphatic Subject' },
      { jp: '最も尊いものである', romaji: 'Mottomo toutoi mono de aru', bn: 'সর্বাধিক মূল্যবান ও পবিত্র', role: 'Formal Predicate' },
    ],
  }
];
