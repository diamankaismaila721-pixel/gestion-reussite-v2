import { CourseChapter } from '../../types';
import { COMPTA_S2_A } from './compta_s2_a';
import { COMPTA_S2_B } from './compta_s2_b';
import { COMPTA_S2_C } from './compta_s2_c';

export const COMPTABILITE_S2_CHAPTERS: CourseChapter[] = [
  ...COMPTA_S2_A,
  ...COMPTA_S2_B,
  ...COMPTA_S2_C
];
