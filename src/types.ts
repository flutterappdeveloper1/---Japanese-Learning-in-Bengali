export type JlptLevel = 'N5' | 'N4' | 'N3' | 'N2' | 'N1';

export type SentenceCategory =
  | 'general'
  | 'family'
  | 'official'
  | 'workplace'
  | 'project'
  | 'textbook'
  | 'regional'
  | 'travel'
  | 'shopping'
  | 'restaurant'
  | 'health'
  | 'business'
  | 'daily';

export interface AlphabetChar {
  jp: string;
  romaji: string;
  bn: string;
  type: 'hiragana' | 'katakana';
  row: string; // e.g. 'a', 'ka', 'sa', 'ta', 'na', 'ha', 'ma', 'ya', 'ra', 'wa', 'n', 'dakuten'
  exampleJp?: string;
  exampleBn?: string;
}

export interface WordItem {
  id: string;
  jp: string; // e.g. 本 or ほん
  romaji: string;
  bn: string;
  syllableCount: 2 | 3 | 4 | 5;
  hasDakuten?: boolean;
  category:
    | 'general'
    | 'nature'
    | 'food'
    | 'items'
    | 'transport'
    | 'daily'
    | 'verbs'
    | 'adjectives'
    | 'places'
    | 'time'
    | 'family'
    | 'body'
    | 'clothing'
    | 'work'
    | 'feelings'
    | 'business'
    | 'advanced';
  jlptLevel?: JlptLevel;
  exampleJp?: string;
  exampleBn?: string;
}

export interface SentenceItem {
  id: string;
  jp: string;
  romaji: string;
  bn: string;
  category: SentenceCategory;
  categoryNameBn: string;
  jlptLevel?: JlptLevel;
  contextBn?: string;
  grammarTipBn?: string;
  breakdown?: { jp: string; romaji: string; bn: string; role: string }[];
}

export interface NumberItem {
  num: number;
  jp: string;
  romaji: string;
  bn: string;
  isEven: boolean; // জোড় (true) বা বিজোড় (false)
  counterExample?: {
    people: string;
    items: string;
  };
}

export interface QuizQuestion {
  id: string;
  question: string;
  jpText?: string;
  options: string[];
  correctIndex: number;
  explanationBn: string;
}
