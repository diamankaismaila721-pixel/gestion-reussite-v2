import { ProgressData, QuizAttempt, QuizQuestion, SubjectId } from '../types';
import { SUBJECTS } from '../data/subjects';
import { CALCULATION_EXERCISES } from '../data/exercises';
import { TOTAL_CHAPTERS_COUNT } from '../data/courses';

const STORAGE_KEY = 'gestion_reussite_progress_v1';

export function getLocalDateKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getYesterdayKey(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return getLocalDateKey(d);
}

export function createEmptyProgress(): ProgressData {
  return {
    totalQuizzes: 0,
    streakDays: 0,
    lastStudyDate: null,
    history: [],
    subjectStats: {},
    completedExercises: [],
    readChapters: []
  };
}

/**
 * Migrate legacy subject IDs from earlier versions without losing any saved stats.
 */
function migrateSubjectStats(
  raw: Record<string, unknown> | undefined
): Partial<Record<SubjectId, ProgressData['subjectStats'][SubjectId]>> {
  if (!raw || typeof raw !== 'object') return {};
  const validIds = new Set<string>(SUBJECTS.map((s) => s.id));
  const out: Partial<Record<SubjectId, NonNullable<ProgressData['subjectStats'][SubjectId]>>> = {};

  Object.entries(raw).forEach(([key, value]) => {
    if (!value || typeof value !== 'object') return;
    let targetKey = key;
    if (key === 'economie') targetKey = 'microeconomie';
    if (key === 'mathematiques') targetKey = 'maths-analyse';
    if (!validIds.has(targetKey)) return;

    const casted = value as NonNullable<ProgressData['subjectStats'][SubjectId]>;
    const existing = out[targetKey as SubjectId];
    if (!existing) {
      out[targetKey as SubjectId] = {
        answered: Number(casted.answered) || 0,
        correct: Number(casted.correct) || 0,
        quizCount: Number(casted.quizCount) || 0,
        bestPercent: typeof casted.bestPercent === 'number' ? casted.bestPercent : null,
        lastPlayedIso: typeof casted.lastPlayedIso === 'string' ? casted.lastPlayedIso : null
      };
    } else {
      out[targetKey as SubjectId] = {
        answered: existing.answered + (Number(casted.answered) || 0),
        correct: existing.correct + (Number(casted.correct) || 0),
        quizCount: existing.quizCount + (Number(casted.quizCount) || 0),
        bestPercent:
          existing.bestPercent === null && typeof casted.bestPercent !== 'number'
            ? null
            : Math.max(existing.bestPercent ?? 0, typeof casted.bestPercent === 'number' ? casted.bestPercent : 0),
        lastPlayedIso: existing.lastPlayedIso ?? (typeof casted.lastPlayedIso === 'string' ? casted.lastPlayedIso : null)
      };
    }
  });

  return out;
}

export function loadProgress(): ProgressData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createEmptyProgress();
    const parsed = JSON.parse(raw) as Partial<ProgressData>;
    const today = getLocalDateKey();
    const yesterday = getYesterdayKey();

    let streak = typeof parsed.streakDays === 'number' ? parsed.streakDays : 0;
    if (parsed.lastStudyDate && parsed.lastStudyDate !== today && parsed.lastStudyDate !== yesterday) {
      streak = 0;
    }

    return {
      totalQuizzes: typeof parsed.totalQuizzes === 'number' ? parsed.totalQuizzes : 0,
      streakDays: streak,
      lastStudyDate: typeof parsed.lastStudyDate === 'string' ? parsed.lastStudyDate : null,
      history: Array.isArray(parsed.history) ? parsed.history.slice(0, 30) : [],
      subjectStats: migrateSubjectStats(parsed.subjectStats as Record<string, unknown> | undefined),
      completedExercises: Array.isArray(parsed.completedExercises) ? parsed.completedExercises : [],
      readChapters: Array.isArray(parsed.readChapters) ? parsed.readChapters : []
    };
  } catch {
    return createEmptyProgress();
  }
}

export function saveProgress(data: ProgressData): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors silently
  }
}

export function clearProgress(): ProgressData {
  const empty = createEmptyProgress();
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
  return empty;
}

function advanceStreak(prev: ProgressData): { streakDays: number; lastStudyDate: string } {
  const today = getLocalDateKey();
  const yesterday = getYesterdayKey();

  if (prev.lastStudyDate === today) {
    return {
      streakDays: Math.max(1, prev.streakDays),
      lastStudyDate: today
    };
  }
  if (prev.lastStudyDate === yesterday) {
    return {
      streakDays: prev.streakDays + 1,
      lastStudyDate: today
    };
  }
  return {
    streakDays: 1,
    lastStudyDate: today
  };
}

export function recordQuizResult(
  prev: ProgressData,
  mode: 'daily' | 'subject' | 'chapter',
  subjectId: SubjectId | null,
  subjectName: string,
  questions: QuizQuestion[],
  answers: (number | null)[],
  chapterId?: string | null
): ProgressData {
  const nowIso = new Date().toISOString();
  const perSubject: Record<string, { correct: number; total: number }> = {};
  let score = 0;

  questions.forEach((q, idx) => {
    const isCorrect = answers[idx] === q.correctIndex;
    if (isCorrect) score += 1;
    if (!perSubject[q.subjectId]) {
      perSubject[q.subjectId] = { correct: 0, total: 0 };
    }
    perSubject[q.subjectId].total += 1;
    if (isCorrect) perSubject[q.subjectId].correct += 1;
  });

  const nextStats = { ...prev.subjectStats };
  Object.entries(perSubject).forEach(([sid, delta]) => {
    const key = sid as SubjectId;
    const existing = nextStats[key] ?? {
      answered: 0,
      correct: 0,
      quizCount: 0,
      bestPercent: null,
      lastPlayedIso: null
    };
    const attemptPct = Math.round((delta.correct / delta.total) * 100);
    const isDedicatedQuiz = (mode === 'subject' || mode === 'chapter') && subjectId === key;
    nextStats[key] = {
      answered: existing.answered + delta.total,
      correct: existing.correct + delta.correct,
      quizCount: existing.quizCount + (isDedicatedQuiz ? 1 : 0),
      bestPercent:
        isDedicatedQuiz || existing.bestPercent === null
          ? Math.max(existing.bestPercent ?? 0, attemptPct)
          : existing.bestPercent,
      lastPlayedIso: nowIso
    };
  });

  const attempt: QuizAttempt = {
    id: `attempt-${Date.now()}`,
    dateIso: nowIso,
    mode,
    subjectId,
    chapterId: chapterId ?? null,
    subjectName,
    score,
    total: questions.length,
    perSubject
  };

  const { streakDays, lastStudyDate } = advanceStreak(prev);

  const next: ProgressData = {
    ...prev,
    totalQuizzes: prev.totalQuizzes + 1,
    streakDays,
    lastStudyDate,
    history: [attempt, ...prev.history].slice(0, 30),
    subjectStats: nextStats
  };

  saveProgress(next);
  return next;
}

export function recordExerciseCompleted(prev: ProgressData, exerciseId: string): ProgressData {
  const set = new Set(prev.completedExercises);
  set.add(exerciseId);
  const { streakDays, lastStudyDate } = advanceStreak(prev);
  const next: ProgressData = {
    ...prev,
    streakDays,
    lastStudyDate,
    completedExercises: Array.from(set)
  };
  saveProgress(next);
  return next;
}

export function toggleChapterRead(prev: ProgressData, chapterId: string): ProgressData {
  const set = new Set(prev.readChapters);
  let shouldAdvanceStreak = false;
  if (set.has(chapterId)) {
    set.delete(chapterId);
  } else {
    set.add(chapterId);
    shouldAdvanceStreak = true;
  }

  const streakUpdate = shouldAdvanceStreak
    ? advanceStreak(prev)
    : { streakDays: prev.streakDays, lastStudyDate: prev.lastStudyDate };

  const next: ProgressData = {
    ...prev,
    streakDays: streakUpdate.streakDays,
    lastStudyDate: streakUpdate.lastStudyDate,
    readChapters: Array.from(set)
  };
  saveProgress(next);
  return next;
}

export function getSubjectAverage(data: ProgressData, subjectId: SubjectId): number | null {
  const s = data.subjectStats[subjectId];
  if (!s || s.answered === 0) return null;
  return Math.round((s.correct / s.answered) * 100);
}

/**
 * Progression globale (0 à 100 %) :
 * 40 % réussite quiz + 25 % chapitres lus + 20 % couverture matières + 15 % exercices calcul.
 */
export function computeGlobalProgress(data: ProgressData): number {
  let totalAnswered = 0;
  let totalCorrect = 0;
  let touchedSubjects = 0;

  for (const subject of SUBJECTS) {
    const stat = data.subjectStats[subject.id];
    if (stat && stat.answered > 0) {
      touchedSubjects += 1;
      totalAnswered += stat.answered;
      totalCorrect += stat.correct;
    }
  }

  if (
    totalAnswered === 0 &&
    data.completedExercises.length === 0 &&
    data.readChapters.length === 0
  ) {
    return 0;
  }

  const accuracyRatio = totalAnswered > 0 ? totalCorrect / totalAnswered : 0;
  const chaptersRatio =
    TOTAL_CHAPTERS_COUNT > 0 ? Math.min(1, data.readChapters.length / TOTAL_CHAPTERS_COUNT) : 0;
  const coverageRatio = touchedSubjects / SUBJECTS.length;
  const exerciseRatio =
    CALCULATION_EXERCISES.length > 0
      ? data.completedExercises.length / CALCULATION_EXERCISES.length
      : 0;

  return Math.min(
    100,
    Math.round(
      accuracyRatio * 40 +
        chaptersRatio * 25 +
        coverageRatio * 20 +
        exerciseRatio * 15
    )
  );
}

export function getGlobalAccuracy(data: ProgressData): number | null {
  let totalAnswered = 0;
  let totalCorrect = 0;
  for (const subject of SUBJECTS) {
    const stat = data.subjectStats[subject.id];
    if (stat && stat.answered > 0) {
      totalAnswered += stat.answered;
      totalCorrect += stat.correct;
    }
  }
  if (totalAnswered === 0) return null;
  return Math.round((totalCorrect / totalAnswered) * 100);
}

export function getStrongestAndWeakest(data: ProgressData): {
  strongest: { id: SubjectId; name: string; avg: number; answered: number } | null;
  weakest: { id: SubjectId; name: string; avg: number; answered: number } | null;
} {
  const entries = SUBJECTS.map((s) => {
    const stat = data.subjectStats[s.id];
    if (!stat || stat.answered === 0) return null;
    return {
      id: s.id,
      name: s.name,
      avg: Math.round((stat.correct / stat.answered) * 100),
      answered: stat.answered
    };
  }).filter((e): e is NonNullable<typeof e> => e !== null);

  if (entries.length === 0) return { strongest: null, weakest: null };

  const sortedDesc = [...entries].sort((a, b) => b.avg - a.avg || b.answered - a.answered);
  const strongest = sortedDesc[0];
  const weakest = entries.length >= 2 ? sortedDesc[sortedDesc.length - 1] : null;

  return { strongest, weakest };
}

export function formatShortFrenchDate(isoString: string): string {
  try {
    const d = new Date(isoString);
    return d.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'short'
    });
  } catch {
    return '';
  }
}
