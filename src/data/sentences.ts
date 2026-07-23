import { SentenceItem } from '../types';
import { SENTENCES_LIST_1 } from './sentencesList1';
import { SENTENCES_LIST_2 } from './sentencesList2';
import { SENTENCES_LIST_3 } from './sentencesList3';
import { SENTENCES_LIST_4 } from './sentencesList4';
import { SENTENCES_LIST_5 } from './sentencesList5';
import { JLPT_SENTENCES_DATABASE } from './jlptSentencesDatabase';
import { generateExpandedSentences } from './wordSentenceGenerator';

export const SENTENCES_DATABASE: SentenceItem[] = [
  ...SENTENCES_LIST_1,
  ...SENTENCES_LIST_2,
  ...SENTENCES_LIST_3,
  ...SENTENCES_LIST_4,
  ...SENTENCES_LIST_5,
  ...JLPT_SENTENCES_DATABASE,
  ...generateExpandedSentences(),
];
