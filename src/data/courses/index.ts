import { CourseChapter, SubjectId } from '../../types';
import { COMPTABILITE_S1_CHAPTERS } from './comptabilite_s1';
import { COMPTABILITE_S2_CHAPTERS } from './comptabilite_s2';
import { MICRO_CHAPTERS } from './eco_micro';
import { MACRO_CHAPTERS } from './eco_macro';
import { MATHS_ANALYSE_CHAPTERS } from './maths_analyse';
import { MATHS_ALGEBRE_CHAPTERS } from './maths_algebre';
import { STATISTIQUES_CHAPTERS } from './statistiques';
import { MANAGEMENT_ORG_CHAPTERS } from './management_org';
import { FINANCE_CHAPTERS } from './finance';
import { ECONOMY_LAW_CHAPTERS } from './economy_law';
import { MANAGEMENT_COM_CHAPTERS } from './management_com';
import { INFO_STOCKS_CHAPTERS } from './info_stocks';

export const COURSE_CHAPTERS: CourseChapter[] = [
  ...COMPTABILITE_S1_CHAPTERS,
  ...COMPTABILITE_S2_CHAPTERS,
  ...MICRO_CHAPTERS,
  ...MACRO_CHAPTERS,
  ...MATHS_ANALYSE_CHAPTERS,
  ...MATHS_ALGEBRE_CHAPTERS,
  ...STATISTIQUES_CHAPTERS,
  ...MANAGEMENT_ORG_CHAPTERS,
  ...FINANCE_CHAPTERS,
  ...ECONOMY_LAW_CHAPTERS,
  ...MANAGEMENT_COM_CHAPTERS,
  ...INFO_STOCKS_CHAPTERS
];

export const TOTAL_CHAPTERS_COUNT = COURSE_CHAPTERS.length;

export function getChaptersBySubject(subjectId: SubjectId): CourseChapter[] {
  return COURSE_CHAPTERS.filter((c) => c.subjectId === subjectId).sort(
    (a, b) => a.order - b.order
  );
}

export function getChapterById(chapterId: string): CourseChapter | undefined {
  return COURSE_CHAPTERS.find((c) => c.id === chapterId);
}

export function getReadCountForSubject(
  readChapters: string[],
  subjectId: SubjectId
): number {
  const set = new Set(readChapters);
  return getChaptersBySubject(subjectId).filter((ch) => set.has(ch.id)).length;
}
