import { CourseChapter } from '../../types';
import { COMPTA_S1_A } from './compta_s1_a';
import { COMPTA_S1_B } from './compta_s1_b';

export const COMPTABILITE_S1_CHAPTERS: CourseChapter[] = [
  ...COMPTA_S1_A,
  ...COMPTA_S1_B
];
