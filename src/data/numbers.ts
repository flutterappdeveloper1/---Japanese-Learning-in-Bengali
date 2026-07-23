import { NumberItem } from '../types';

export const NUMBERS_DATA: NumberItem[] = [
  { num: 1, jp: '一 [いち]', romaji: 'Ichi', bn: 'এক', isEven: false, counterExample: { people: '一人 [ひとり - Hitori]', items: '一つ [ひとつ - Hitotsu]' } },
  { num: 2, jp: '二 [に]', romaji: 'Ni', bn: 'দুই', isEven: true, counterExample: { people: '二人 [ふたり - Futari]', items: '二つ [ふたつ - Futatsu]' } },
  { num: 3, jp: '三 [さん]', romaji: 'San', bn: 'তিন', isEven: false, counterExample: { people: '三人 [さんにん - San\'nin]', items: '三つ [みっつ - Mittsu]' } },
  { num: 4, jp: '四 [よん / し]', romaji: 'Yon / Shi', bn: 'চার', isEven: true, counterExample: { people: '四人 [よにん - Yonin]', items: '四つ [よっつ - Yottsu]' } },
  { num: 5, jp: '五 [ご]', romaji: 'Go', bn: 'পাঁচ', isEven: false, counterExample: { people: '五人 [ごにん - Gonin]', items: '五つ [いつつ - Itsutsu]' } },
  { num: 6, jp: '六 [ろく]', romaji: 'Roku', bn: 'ছয়', isEven: true, counterExample: { people: '六人 [ろくにん - Rokunin]', items: '六つ [むっつ - Muttsu]' } },
  { num: 7, jp: '七 [なな / しち]', romaji: 'Nana / Shichi', bn: 'সাত', isEven: false, counterExample: { people: '七人 [しちにん / ななにん]', items: '七つ [ななつ - Nanatsu]' } },
  { num: 8, jp: '八 [はち]', romaji: 'Hachi', bn: 'আট', isEven: true, counterExample: { people: '八人 [はちにん - Hachinin]', items: '八つ [やっつ - Yattsu]' } },
  { num: 9, jp: '九 [きゅう / く]', romaji: 'Kyuu / Ku', bn: 'নয়', isEven: false, counterExample: { people: '九人 [きゅうにん / くにん]', items: '九つ [ここのつ - Kokonotsu]' } },
  { num: 10, jp: '十 [じゅう]', romaji: 'Juu', bn: 'দশ', isEven: true, counterExample: { people: '十人 [じゅうにん - Juunin]', items: '十 [とお - Too]' } },

  { num: 11, jp: '十一 [じゅういち]', romaji: 'Juu-ichi', bn: 'এগারো', isEven: false },
  { num: 12, jp: '十二 [じゅうに]', romaji: 'Juu-ni', bn: 'বারো', isEven: true },
  { num: 13, jp: '十三 [じゅうさん]', romaji: 'Juu-san', bn: 'তেরো', isEven: false },
  { num: 14, jp: '十四 [じゅうよん]', romaji: 'Juu-yon', bn: 'চৌদ্দ', isEven: true },
  { num: 15, jp: '十五 [じゅうご]', romaji: 'Juu-go', bn: 'পনেরো', isEven: false },
  { num: 16, jp: '十六 [じゅうろく]', romaji: 'Juu-roku', bn: 'ষোলো', isEven: true },
  { num: 17, jp: '十七 [じゅうなな]', romaji: 'Juu-nana', bn: 'সতেরো', isEven: false },
  { num: 18, jp: '十八 [じゅうはち]', romaji: 'Juu-hachi', bn: 'আঠারো', isEven: true },
  { num: 19, jp: '十九 [じゅうきゅう]', romaji: 'Juu-kyuu', bn: 'ঊনিশ', isEven: false },
  { num: 20, jp: '二十 [にじゅう]', romaji: 'Ni-juu', bn: 'বিশ', isEven: true },

  { num: 21, jp: '二十一 [にじゅういち]', romaji: 'Ni-juu-ichi', bn: 'একুশ', isEven: false },
  { num: 25, jp: '二十五 [にじゅうご]', romaji: 'Ni-juu-go', bn: 'পঁচিশ', isEven: false },
  { num: 30, jp: '三十 [さんじゅう]', romaji: 'San-juu', bn: 'ত্রিশ', isEven: true },
  { num: 35, jp: '三十五 [さんじゅうご]', romaji: 'San-juu-go', bn: 'পঁয়ত্রিশ', isEven: false },
  { num: 40, jp: '四十 [よんじゅう]', romaji: 'Yon-juu', bn: 'চল্লিশ', isEven: true },
  { num: 45, jp: '四十五 [よんじゅうご]', romaji: 'Yon-juu-go', bn: 'পঁয়তাল্লিশ', isEven: false },
  { num: 50, jp: '五十 [ごじゅう]', romaji: 'Go-juu', bn: 'পঞ্চাশ', isEven: true },
  { num: 55, jp: '五十五 [ごじゅうご]', romaji: 'Go-juu-go', bn: 'পঞ্চান্ন', isEven: false },
  { num: 60, jp: '六十 [ろくじゅう]', romaji: 'Roku-juu', bn: 'ষাট', isEven: true },
  { num: 65, jp: '六十五 [ろくじゅうご]', romaji: 'Roku-juu-go', bn: 'পঁয়ষট্টি', isEven: false },
  { num: 70, jp: '七十 [ななじゅう]', romaji: 'Nana-juu', bn: 'সত্তর', isEven: true },
  { num: 75, jp: '七十五 [ななじゅうご]', romaji: 'Nana-juu-go', bn: 'পঁচাত্তর', isEven: false },
  { num: 80, jp: '八十 [はちじゅう]', romaji: 'Hachi-juu', bn: 'আশি', isEven: true },
  { num: 85, jp: '八十五 [はちじゅうご]', romaji: 'Hachi-juu-go', bn: 'পঁচাশির', isEven: false },
  { num: 90, jp: '九十 [きゅうじゅう]', romaji: 'Kyuu-juu', bn: 'নব্বই', isEven: true },
  { num: 95, jp: '九十五 [きゅうじゅうご]', romaji: 'Kyuu-juu-go', bn: 'পঁচানব্বই', isEven: false },
  { num: 99, jp: '九十九 [きゅうじゅうきゅう]', romaji: 'Kyuu-juu-kyuu', bn: 'নিরানব্বই', isEven: false },
  { num: 100, jp: '百 [ひゃく]', romaji: 'Hyaku', bn: 'একশত', isEven: true, counterExample: { people: '百人 [ひゃくにん]', items: '百個 [ひゃっこ]' } },
  { num: 1000, jp: '千 [せん]', romaji: 'Sen', bn: 'এক হাজার (১,০০০)', isEven: true, counterExample: { people: '千人 [せんにん]', items: '千個 [せんこ]' } },
  { num: 10000, jp: '万 [まん]', romaji: 'Man / Ichi-man', bn: 'দশ হাজার (১০,০০০)', isEven: true, counterExample: { people: '万人 [まんにん]', items: '万個 [まんこ]' } },
];

// Special Counters Data according to Mind Map
export const COUNTERS_DATA = [
  {
    category: 'Frequency (Kai - 回)',
    titleBn: 'পুনরাবৃত্তি / বার গণনা (Frequency - 回)',
    items: [
      { jp: '一回 [いっかい]', romaji: 'Ikkai', bn: '১ বার (Once)' },
      { jp: '二回 [にかい]', romaji: 'Nikai', bn: '২ বার (Twice)' },
      { jp: '三回 [さんかい]', romaji: 'Sankai', bn: '৩ বার (3 times)' },
      { jp: '何回 [なんかい]', romaji: 'Nankai', bn: 'কত বার? (How many times?)' },
    ]
  },
  {
    category: 'Small Objects (Ko - 個)',
    titleBn: 'ছোট বস্তু ও ফল গণনা (Small Objects - 個)',
    items: [
      { jp: '一個 [いっこ]', romaji: 'Ikko', bn: '১ টি (1 item)' },
      { jp: '二個 [にこ]', romaji: 'Niko', bn: '২ টি (2 items)' },
      { jp: '三個 [さんこ]', romaji: 'Sanko', bn: '৩ টি (3 items)' },
      { jp: '何個 [なんこ]', romaji: 'Nanko', bn: 'কয়টি? (How many items?)' },
    ]
  },
  {
    category: 'Pairs & Shoes (Soku - 足)',
    titleBn: 'জোড়া ও জুতো/মোজা গণনা (Pairs/Shoes - 足)',
    items: [
      { jp: '一足 [いっそく]', romaji: 'Issoku', bn: '১ জোড়া জুতো/মোজা' },
      { jp: '二足 [にそく]', romaji: 'Nisoku', bn: '২ জোড়া' },
      { jp: '三足 [さんぞく]', romaji: 'Sanzoku', bn: '৩ জোড়া (ব্যতিক্রম sound)' },
      { jp: '何足 [なんぞく]', romaji: 'Nanzoku', bn: 'কত জোড়া?' },
    ]
  }
];

// Time & Calendar Data according to Mind Map
export const TIME_CALENDAR_DATA = {
  clockHours: [
    { jp: '一時 [いちじ]', romaji: 'Ichiji', bn: '১টা' },
    { jp: '二時 [にじ]', romaji: 'Niji', bn: '২টা' },
    { jp: '三時 [さんじ]', romaji: 'Sanji', bn: '৩টা' },
    { jp: '四時 [よじ]', romaji: 'Yoji (ব্যতিক্রম)', bn: '৪টা' },
    { jp: '七時 [しちじ]', romaji: 'Shichiji', bn: '৭টা' },
    { jp: '九時 [くじ]', romaji: 'Kuji (ব্যতিক্রম)', bn: '৯টা' },
    { jp: '何時 [なんじ]', romaji: 'Nanji', bn: 'কয়টা? (What time?)' },
  ],
  clockMinutes: [
    { jp: '一分 [いっぷん]', romaji: 'Ippun', bn: '১ মিনিট' },
    { jp: '二分 [にふん]', romaji: 'Nifun', bn: '২ মিনিট' },
    { jp: '三分 [さんぷん]', romaji: 'Sanpun', bn: '৩ মিনিট' },
    { jp: '五分 [ごふん]', romaji: 'Gofun', bn: '৫ মিনিট' },
    { jp: '十分 [じゅっぷん]', romaji: 'Juppun', bn: '১০ মিনিট' },
    { jp: '何分 [なんぷん]', romaji: 'Nanpun', bn: 'কত মিনিট?' },
  ],
  daysOfWeek: [
    { jp: '月曜日 [げつようび]', romaji: 'Getsuyoubi', bn: 'সোমবার (Moon Day)' },
    { jp: '火曜日 [かようび]', romaji: 'Kayoubi', bn: 'মঙ্গলবার (Fire Day)' },
    { jp: '水曜日 [すいようび]', romaji: 'Suiyoubi', bn: 'বুধবার (Water Day)' },
    { jp: '木曜日 [もくようび]', romaji: 'Mokuyoubi', bn: 'বৃহস্পতিবার (Tree Day)' },
    { jp: '金曜日 [きんようび]', romaji: 'Kinyoubi', bn: 'শুক্রবার (Gold/Metal Day)' },
    { jp: '土曜日 [どようび]', romaji: 'Doyoubi', bn: 'শনিবার (Earth Day)' },
    { jp: '日曜日 [にちようび]', romaji: 'Nichiyoubi', bn: 'রবিবার (Sun Day)' },
  ],
  weeksDuration: [
    { jp: '一週間 [いっしゅうかん]', romaji: 'Isshuukan', bn: '১ সপ্তাহ ধরে' },
    { jp: '二週間 [にしゅうかん]', romaji: 'Nishuukan', bn: '২ সপ্তাহ ধরে' },
    { jp: '何週間 [なんしゅうかん]', romaji: 'Nanshuukan', bn: 'কত সপ্তাহ ধরে?' },
  ],
  monthsYear: [
    { jp: '一月 [いちがつ]', romaji: 'Ichigatsu', bn: 'জানুয়ারি (১ম মাস)' },
    { jp: '四月 [しがつ]', romaji: 'Shigatsu (ব্যতিক্রম)', bn: 'এপ্রিল (৪র্থ মাস)' },
    { jp: '七月 [しちがつ]', romaji: 'Shichigatsu', bn: 'জুলাই (৭ম মাস)' },
    { jp: '九月 [くがつ]', romaji: 'Kugatsu (ব্যতিক্রম)', bn: 'সেপ্টেম্বর (৯ম মাস)' },
    { jp: '十二月 [じゅうにがつ]', romaji: 'Juunigatsu', bn: 'ডিসেম্বর (১২তম মাস)' },
  ],
  yearsDuration: [
    { jp: '一年 [いちねん]', romaji: 'Ichinen', bn: '১ বছর' },
    { jp: '今年 [ことし]', romaji: 'Kotoshi', bn: 'এই বছর' },
    { jp: '来年 [らいねん]', romaji: 'Rainen', bn: 'আগামী বছর' },
  ]
};
