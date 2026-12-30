export type TabId = 'home' | 'courses' | 'subjects' | 'quiz' | 'progress' | 'syscohada';

export type SubjectId =
  | 'comptabilite'
  | 'microeconomie'
  | 'macroeconomie'
  | 'maths-analyse'
  | 'maths-algebre'
  | 'statistiques'
  | 'management'
  | 'marketing'
  | 'fiscalite'
  | 'banques'
  | 'stocks'
  | 'droit'
  | 'communication'
  | 'informatique';

export type SubjectIconName =
  | 'BookOpenCheck'
  | 'TrendingUp'
  | 'Globe2'
  | 'FunctionSquare'
  | 'Grid3x3'
  | 'BarChart2'
  | 'Users'
  | 'Megaphone'
  | 'ReceiptText'
  | 'Landmark'
  | 'Boxes'
  | 'Scale'
  | 'MessageSquare'
  | 'Table2';

export interface KeyConcept {
  title: string;
  detail: string;
}

export interface FormulaSymbol {
  symbol: string;
  meaning: string;
}

export interface FormulaItem {
  label: string;
  expression: string;
  note?: string;
  symbols?: FormulaSymbol[];
}

export interface Subject {
  id: SubjectId;
  name: string;
  shortName: string;
  subtitle: string;
  icon: SubjectIconName;
  accentHex: string;
  softBg: string;
  textColor: string;
  borderColor: string;
  hasCalculations: boolean;
  concepts: KeyConcept[];
  formulas: FormulaItem[];
}

export interface QuizQuestion {
  id: string;
  subjectId: SubjectId;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface CourseSubsection {
  title: string;
  paragraphs: string[];
  matrixBlock?: {
    label: string;
    rows: string[][];
    rhs?: string[];
  };
}

export interface CourseSection {
  heading: string;
  paragraphs: string[];
  subsections?: CourseSubsection[];
  matrixBlock?: {
    label: string;
    rows: string[][];
    rhs?: string[];
  };
}

export interface CourseDefinition {
  term: string;
  meaning: string;
}

export interface JournalEntryRow {
  date?: string;
  account: string;
  label: string;
  debit?: string;
  credit?: string;
}

export interface JournalEntryTable {
  title: string;
  description?: string;
  rows: JournalEntryRow[];
}

export interface WorkedExample {
  title: string;
  statement: string;
  steps: string[];
  result: string;
}

export interface CourseExample {
  title: string;
  context: string;
  data?: { label: string; value: string }[];
  calculation?: string[];
  conclusion: string;
}

export interface CommonMistake {
  mistake: string;
  why: string;
  tip: string;
}

export interface TdExercise {
  title: string;
  scenario: string;
  data?: { label: string; value: string }[];
  questions: string[];
  correction: string[];
}

export interface CourseChapter {
  id: string;
  subjectId: SubjectId;
  order: number;
  semester?: 1 | 2;
  title: string;
  readTimeMinutes: number;
  introduction?: string;
  objectives: string[];
  sections: CourseSection[];
  definitions: CourseDefinition[];
  formulas?: FormulaItem[];
  syscohadaAccounts?: string[];
  journalEntries?: JournalEntryTable[];
  workedExamples?: WorkedExample[];
  commonMistakes?: CommonMistake[];
  tdExercise?: TdExercise;
  example: CourseExample;
  takeaways: string[]; // max 8
  quizQuestions: QuizQuestion[]; // 10 questions for rewritten chapters, 5 for legacy
}

export interface CalculationExercise {
  id: string;
  subjectId: SubjectId;
  title: string;
  scenario: string;
  dataPoints: { label: string; value: string }[];
  question: string;
  expectedAnswer: number;
  tolerance: number;
  unit: string;
  placeholder: string;
  hint: string;
  steps: string[];
}

export interface QuizAttempt {
  id: string;
  dateIso: string;
  mode: 'daily' | 'subject' | 'chapter';
  subjectId: SubjectId | null;
  chapterId?: string | null;
  subjectName: string;
  score: number;
  total: number;
  perSubject: Record<string, { correct: number; total: number }>;
}

export interface SubjectProgress {
  answered: number;
  correct: number;
  quizCount: number;
  bestPercent: number | null;
  lastPlayedIso: string | null;
}

export interface ProgressData {
  totalQuizzes: number;
  streakDays: number;
  lastStudyDate: string | null;
  history: QuizAttempt[];
  subjectStats: Partial<Record<SubjectId, SubjectProgress>>;
  completedExercises: string[];
  readChapters: string[];
}

export interface ActiveQuizState {
  mode: 'daily' | 'subject' | 'chapter';
  title: string;
  subjectId: SubjectId | null;
  chapterId?: string | null;
  questions: QuizQuestion[];
  currentIndex: number;
  answers: (number | null)[];
  isFinished: boolean;
}

export interface SyscohadaAccount {
  code: string;
  label: string;
  classNum: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
  normalBalance: 'Débiteur' | 'Créditeur' | 'Variable';
  keywords?: string;
  exampleEntry?: string;
  important?: boolean;
}

export interface SyscohadaClassInfo {
  num: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
  title: string;
  shortTitle: string;
  description: string;
}

export interface AccountingPrinciple {
  name: string;
  summary: string;
  example: string;
}
