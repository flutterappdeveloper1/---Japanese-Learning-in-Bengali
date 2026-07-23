import { WordItem } from '../types';
import { WORDS_LIST_1 } from './wordsList1';
import { WORDS_LIST_2 } from './wordsList2';
import { WORDS_LIST_3 } from './wordsList3';
import { WORDS_LIST_4 } from './wordsList4';
import { WORDS_LIST_5 } from './wordsList5';
import { WORDS_LIST_6 } from './wordsList6';
import { WORDS_LIST_7 } from './wordsList7';
import { JLPT_VOCAB_DATABASE } from './jlptVocabDatabase';
import { generateExpandedWords } from './wordSentenceGenerator';

export const WORD_DATABASE: WordItem[] = [
  ...WORDS_LIST_1,
  ...WORDS_LIST_2,
  ...WORDS_LIST_3,
  ...WORDS_LIST_4,
  ...WORDS_LIST_5,
  ...WORDS_LIST_6,
  ...WORDS_LIST_7,
  ...JLPT_VOCAB_DATABASE,
  ...generateExpandedWords(),
];
