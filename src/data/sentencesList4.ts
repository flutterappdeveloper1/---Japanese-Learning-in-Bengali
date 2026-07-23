import { SentenceItem } from '../types';

export const SENTENCES_LIST_4: SentenceItem[] = [
  // -------------------------------------------------------------
  // Category: Travel & Directions (ভ্রমণ ও যাতায়াত)
  // -------------------------------------------------------------
  {
    id: 's-trv-1',
    jp: 'すみません、東京駅まで どうやって 行けば いいですか？',
    romaji: 'Sumimasen, Toukyou eki made douyatte ikeba ii desu ka?',
    bn: 'ক্ষমা করবেন, টোকিও স্টেশন পর্যন্ত কীভাবে গেলে সুবিধা হবে?',
    category: 'travel',
    categoryNameBn: 'ভ্রমণ ও যাতায়াত',
    contextBn: 'জাপানে যাতায়াতের সময় কারো কাছ থেকে পথ নির্দেশ নেওয়ার বাক্য।',
    grammarTipBn: '～ばいいですか = কীভাবে করলে ভালো হবে/উপযুক্ত হবে? (পরামর্শ চাওয়া)',
    breakdown: [
      { jp: '東京駅', romaji: 'Toukyou eki', bn: 'টোকিও স্টেশন', role: 'Noun' },
      { jp: 'まで', romaji: 'made', bn: 'পর্যন্ত', role: 'Particle' },
      { jp: 'どうやって', romaji: 'Douyatte', bn: 'কীভাবে', role: 'Interrogative' },
      { jp: '行けばいいですか', romaji: 'Ikeba ii desu ka', bn: 'গেলে ভালো হয়?', role: 'Conditional Question' },
    ],
  },
  {
    id: 's-trv-2',
    jp: '次の 電車は 何時に 発車しますか？',
    romaji: 'Tsugi no densha wa nanji ni hassha shimasu ka?',
    bn: 'পরবর্তী ট্রেনটি কয়টার সময় ছাড়বে?',
    category: 'travel',
    categoryNameBn: 'ভ্রমণ ও যাতায়াত',
    contextBn: 'স্টেশনে ট্রেনের ছাড়ার সময় জানার প্রশ্ন।',
    grammarTipBn: '発車する (Hassha suru) = ট্রেন/বাসের যাত্রা শুরু করা।',
    breakdown: [
      { jp: '次', romaji: 'Tsugi', bn: 'পরবর্তী', role: 'Noun' },
      { jp: '電車', romaji: 'Densha', bn: 'ট্রেন', role: 'Noun' },
      { jp: '何時', romaji: 'Nanji', bn: 'কয়টায়', role: 'Time Question' },
      { jp: '発車しますか', romaji: 'Hassha shimasu ka', bn: 'ছাড়বে কি?', role: 'Verb Question' },
    ],
  },
  {
    id: 's-trv-3',
    jp: 'タクシーを 1台 呼んでいただけますか？',
    romaji: 'Takushii o ichidai yonde itadakemasu ka?',
    bn: 'দয়া করে আমার জন্য একটি ট্যাক্সি ডেকে দেবেন কি?',
    category: 'travel',
    categoryNameBn: 'ভ্রমণ ও যাতায়াত',
    contextBn: 'হোটেল ফ্রন্ট ডেস্কে ট্যাক্সি ডাকার অনুরোধ।',
    grammarTipBn: '～台 (Dai) হলো যানবাহন ও যন্ত্রপাতির গণনার কাউন্টার।',
    breakdown: [
      { jp: 'タクシー', romaji: 'Takushii', bn: 'ট্যাক্সি', role: 'Noun' },
      { jp: '1台', romaji: 'Ichidai', bn: 'একটি (যানবাহন)', role: 'Counter' },
      { jp: '呼んでいただけますか', romaji: 'Yonde itadakemasu ka', bn: 'ডেকে দেবেন কি?', role: 'Polite Request' },
    ],
  },

  // -------------------------------------------------------------
  // Category: Shopping & Money (কেনাকাটা)
  // -------------------------------------------------------------
  {
    id: 's-shp-1',
    jp: 'すみません、これは いくらですか？',
    romaji: 'Sumimasen, kore wa ikura desu ka?',
    bn: 'ক্ষমা করবেন, এটার দাম কত?',
    category: 'shopping',
    categoryNameBn: 'কেনাকাটা ও কেনাবেচা',
    contextBn: 'দোকানে কোনো পণ্যের দাম জিজ্ঞেস করার সবচেয়ে প্রচলিত বাক্য।',
    grammarTipBn: 'いくら (Ikura) = কত দাম? これ (Kore) = এটি।',
    breakdown: [
      { jp: 'すみません', romaji: 'Sumimasen', bn: 'ক্ষমা করবেন', role: 'Greeting' },
      { jp: 'これ', romaji: 'Kore', bn: 'এটি', role: 'Demonstrative' },
      { jp: 'いくらですか', romaji: 'Ikura desu ka', bn: 'কত দাম?', role: 'Price Question' },
    ],
  },
  {
    id: 's-shp-2',
    jp: 'クレジットカードで 支払うことは できますか？',
    romaji: 'Kreditto kaado de shiharau koto wa dekimasu ka?',
    bn: 'ক্রেডিট কার্ডের মাধ্যমে কি মূল্য পরিশোধ করা যাবে?',
    category: 'shopping',
    categoryNameBn: 'কেনাকাটা ও কেনাবেচা',
    contextBn: 'দোকান বা সুপারমার্কেটে কার্ড পেমেন্ট সাপোর্ট করে কিনা জানা।',
    grammarTipBn: '～ことができますか = কি করা সম্ভব? (Potential pattern)',
    breakdown: [
      { jp: 'クレジットカード', romaji: 'Kreditto kaado', bn: 'ক্রেডিট কার্ড', role: 'Noun' },
      { jp: '支払う', romaji: 'Shiharau', bn: 'পরিশোধ করা', role: 'Verb' },
      { jp: 'できますか', romaji: 'Dekimasu ka', bn: 'সম্ভব কি?', role: 'Potential Question' },
    ],
  },
  {
    id: 's-shp-3',
    jp: 'これを 試着しても いいですか？サイズを 確認したいです。',
    romaji: 'Kore o shichaku shitemo ii desu ka? Saizu o kakunin shitai desu.',
    bn: 'আমি কি এটি ট্রায়াল দিতে পারি? সাইজটি একটু চেক করতে চাই।',
    category: 'shopping',
    categoryNameBn: 'কেনাকাটা ও কেনাবেচা',
    contextBn: 'পোশাকের দোকানে কাপড় ট্রায়াল রুমে গিয়ে পরে দেখার অনুমতি নেয়া।',
    grammarTipBn: '～てもいいですか = করার অনুমতি আছে কি? ～たい = করতে চাওয়ার ইচ্ছা।',
    breakdown: [
      { jp: '試着して', romaji: 'Shichaku shite', bn: 'ট্রায়াল দিয়ে', role: 'Te-form' },
      { jp: 'いいですか', romaji: 'Ii desu ka', bn: 'ঠিক আছে কি?', role: 'Permission' },
      { jp: '確認したい', romaji: 'Kakunin shitai', bn: 'চেক করতে চাই', role: 'Desire Verb' },
    ],
  },

  // -------------------------------------------------------------
  // Category: Restaurant & Food (রেস্তোরাঁ ও খাবার)
  // -------------------------------------------------------------
  {
    id: 's-rst-1',
    jp: 'メニューを 見せていただけますか？お薦めの 料理は 何ですか？',
    romaji: 'Menyuu o misete itadakemasu ka? Osusume no ryouri wa nan desu ka?',
    bn: 'দয়া করে মেনুটি কি দেখানো যাবে? আপনাদের স্পেশাল/পছন্দনীয় খাবার কোনটি?',
    category: 'restaurant',
    categoryNameBn: 'রেস্তোরাঁ ও রেস্টুরেন্ট',
    contextBn: 'রেস্তোরাঁয় বসে খাবার অর্ডার করার সময় মেনু ও সুপারিশ চাওয়া।',
    grammarTipBn: 'お薦め (Osusume) = রেস্টুরেন্টের বিশেষ সুপারিশকৃত ডিশ।',
    breakdown: [
      { jp: 'メニュー', romaji: 'Menyuu', bn: 'মেনু কার্ড', role: 'Noun' },
      { jp: '見せていただけますか', romaji: 'Misete itadakemasu ka', bn: 'দেখাবেন কি?', role: 'Polite Request' },
      { jp: 'お薦め', romaji: 'Osusume', bn: 'বিশেষ ডিশ/সুপারিশ', role: 'Noun' },
    ],
  },
  {
    id: 's-rst-2',
    jp: 'お会計を お願いします。別々で 払えますか？',
    romaji: 'Okaikei o onegaishimasu. Betsubetsu de haraemasu ka?',
    bn: 'বিলটা নিয়ে আসুন প্লিজ। আমরা কি আলাদা আলাদা বিল দিতে পারি?',
    category: 'restaurant',
    categoryNameBn: 'রেস্তোরাঁ ও রেস্টুরেন্ট',
    contextBn: 'রেস্তোরাঁয় খাওয়া শেষ করে বিল দেওয়া এবং আলাদা বিল করার অনুরোধ।',
    grammarTipBn: '別々で (Betsubetsu de) = আলাদা আলাদাভাবে (Split bill)।',
    breakdown: [
      { jp: 'お会計', romaji: 'Okaikei', bn: 'খাবারের বিল', role: 'Noun' },
      { jp: '別々で', romaji: 'Betsubetsu de', bn: 'আলাদাভাবে', role: 'Adverb' },
      { jp: '払えますか', romaji: 'Haraemasu ka', bn: 'পরিশোধ করা যাবে কি?', role: 'Potential Verb' },
    ],
  },

  // -------------------------------------------------------------
  // Category: Health & Emergency (স্বাস্থ্য ও জরুরি চিকিৎসা)
  // -------------------------------------------------------------
  {
    id: 's-hlt-1',
    jp: '頭が 痛くて、熱も あります。風邪を 引いたかもしれません。',
    romaji: 'Atama ga itakute, netsu mo arimasu. Kaze o hiita kamo shiremasen.',
    bn: 'আমার মাথা ব্যথা করছে এবং জ্বরও আছে। মনে হয় ঠান্ডা লেগেছে।',
    category: 'health',
    categoryNameBn: 'স্বাস্থ্য ও জরুরি সেবা',
    contextBn: 'হাসপাতালে বা ফার্মেসিতে ডাক্তারকে নিজের অসুস্থতার লক্ষণ বর্ণনা।',
    grammarTipBn: '～かもしれません = হয়তো হতে পারে (সম্ভাবনাসূচক ব্যাকরণ)।',
    breakdown: [
      { jp: '頭が痛くて', romaji: 'Atama ga itakute', bn: 'মাথা ব্যথা থাকায়', role: 'Cause' },
      { jp: '熱も', romaji: 'Netsu mo', bn: 'জ্বরও', role: 'Noun' },
      { jp: '風邪を引いた', romaji: 'Kaze o hiita', bn: 'ঠান্ডা লেগেছে', role: 'Verb' },
      { jp: 'かもしれません', romaji: 'Kamo shiremasen', bn: 'হয়তো হতে পারে', role: 'Possibility' },
    ],
  },
  {
    id: 's-hlt-2',
    jp: '助けてください！救急車を 呼んでください！',
    romaji: 'Tasukete kudasai! Kyuukyuusha o yonde kudasai!',
    bn: 'আমাকে বাঁচান! দয়া করে একটা অ্যাম্বুলেন্স ডাকুন!',
    category: 'health',
    categoryNameBn: 'স্বাস্থ্য ও জরুরি সেবা',
    contextBn: 'রাস্তায় বা দুর্ঘটনাস্থলে আকস্মিক বিপদ বা জরুরি মুহূর্তে প্রাণরক্ষার আকুতি।',
    grammarTipBn: '救急車 (Kyuukyuusha) = অ্যাম্বুলেন্স। 119 হলো জাপানের অ্যাম্বুলেন্স নম্বর।',
    breakdown: [
      { jp: '助けてください', romaji: 'Tasukete kudasai', bn: 'বাঁচান/সাহায্য করুন', role: 'Urgent Request' },
      { jp: '救急車', romaji: 'Kyuukyuusha', bn: 'অ্যাম্বুলেন্স', role: 'Noun' },
      { jp: '呼んでください', romaji: 'Yonde kudasai', bn: 'ডাকুন', role: 'Request' },
    ],
  },
];
