import { ArrowRight, BookMarked, Calculator, Flame, Play, Target } from 'lucide-react';
import { ProgressData, SubjectId } from '../types';
import { SUBJECTS, SUBJECT_MAP } from '../data/subjects';
import { TOTAL_CHAPTERS_COUNT } from '../data/courses';
import {
  computeGlobalProgress,
  formatShortFrenchDate,
  getStrongestAndWeakest
} from '../utils/storage';
import { ProgressRing } from './ProgressRing';
import { SubjectIcon } from './SubjectIcon';

interface HomeViewProps {
  progress: ProgressData;
  onStartDailyQuiz: () => void;
  onOpenSubject: (subjectId: SubjectId) => void;
  onOpenExercises: (subjectId: SubjectId) => void;
  onOpenSyscohada: () => void;
  onGoToCourses: () => void;
  onGoToSubjects: () => void;
  onGoToProgress: () => void;
}

export function HomeView({
  progress,
  onStartDailyQuiz,
  onOpenSubject,
  onOpenExercises,
  onOpenSyscohada,
  onGoToCourses,
  onGoToSubjects,
  onGoToProgress
}: HomeViewProps) {
  const globalProgress = computeGlobalProgress(progress);
  const { weakest } = getStrongestAndWeakest(progress);
  const calcSubjects = SUBJECTS.filter((s) => s.hasCalculations);
  const coveredCount = SUBJECTS.filter((s) => (progress.subjectStats[s.id]?.answered ?? 0) > 0).length;

  const formattedDate = new Date().toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long'
  });

  const streakLabel =
    progress.streakDays <= 1
      ? `${progress.streakDays} jour`
      : `${progress.streakDays} jours`;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome header */}
      <header className="space-y-1">
        <p className="text-sm font-medium capitalize text-slate-500">{formattedDate}</p>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Bonjour, prêt à réviser ?
        </h1>
        <p className="text-[15px] leading-relaxed text-slate-600">
          {progress.totalQuizzes === 0
            ? 'Lance ton premier quiz rapide pour démarrer ta préparation en DUT1 Gestion.'
            : `Quelques minutes par jour suffisent pour maîtriser les ${SUBJECTS.length} matières.`}
        </p>
      </header>

      {/* Primary Hero + Stats Grid */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-stretch">
        {/* Dominant Focal Card: Quiz du jour */}
        <section className="flex flex-col justify-between rounded-2xl bg-[#0F294A] p-6 text-white shadow-sm lg:col-span-7">
          <div className="space-y-2.5">
            <p className="text-xs font-medium text-blue-200">
              Entraînement recommandé · 10 questions mélangées
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-[26px]">
              Quiz du jour
            </h2>
            <p className="max-w-lg text-[15px] leading-relaxed text-blue-100">
              Un mélange équilibré des {SUBJECTS.length} matières du programme avec correction immédiate et explications simples.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onStartDailyQuiz}
              className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-xl bg-white px-6 text-[15px] font-bold text-[#0F294A] transition-transform duration-150 hover:bg-blue-50 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F294A] sm:w-auto"
            >
              <Play className="h-5 w-5 fill-current" />
              <span>Démarrer le quiz du jour</span>
            </button>
            <button
              type="button"
              onClick={onGoToCourses}
              className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl border border-white/30 px-5 text-[15px] font-semibold text-white transition-colors hover:bg-white/10 active:scale-[0.98] sm:w-auto"
            >
              <span>Lire les cours</span>
            </button>
          </div>
        </section>

        {/* Two Key Metrics: Global progress + Streak */}
        <section className="grid grid-cols-2 gap-3 lg:col-span-5 lg:grid-cols-1">
          <div className="flex flex-col items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-center sm:flex-row sm:p-5 sm:text-left">
            <ProgressRing
              value={globalProgress}
              size={78}
              strokeWidth={7}
              progressColor={globalProgress >= 70 ? '#047857' : '#0F294A'}
              label={`${globalProgress}%`}
              labelClassName="text-lg font-bold text-slate-900"
            />
            <div className="flex-1 space-y-0.5">
              <h3 className="text-sm font-semibold text-slate-900">Progression globale</h3>
              <p className="text-xs leading-snug text-slate-500 tabular-nums">
                {progress.readChapters.length} / {TOTAL_CHAPTERS_COUNT} chapitres lus · {coveredCount} / {SUBJECTS.length} matières
              </p>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-center sm:flex-row sm:p-5 sm:text-left">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-amber-50 text-amber-600 sm:h-[78px] sm:w-[78px]">
              <Flame className="h-8 w-8" strokeWidth={2} />
            </div>
            <div className="flex-1 space-y-0.5">
              <p className="text-xl font-bold text-slate-900 tabular-nums sm:text-2xl">
                {streakLabel}
              </p>
              <h3 className="text-sm font-semibold text-slate-900">Série de révision</h3>
              <p className="text-xs leading-snug text-slate-500">
                {progress.streakDays === 0
                  ? 'Fais 1 quiz pour lancer ta série'
                  : 'Reviens demain pour continuer'}
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Priority review suggestion when user has answered at least 2 subjects */}
      {weakest && weakest.avg < 80 ? (
        <section className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-700">
              <Target className="h-5 w-5" />
            </div>
            <div className="space-y-0.5">
              <p className="text-xs font-medium text-slate-500">À revoir en priorité</p>
              <h3 className="text-base font-bold text-slate-900">{weakest.name}</h3>
              <p className="text-sm text-slate-600 tabular-nums">
                Score moyen actuel : {weakest.avg}% — relis la fiche rapide pour progresser.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onOpenSubject(weakest.id)}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-50 active:scale-[0.98]"
          >
            <span>Réviser</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </section>
      ) : null}

      {/* Special Reference: SYSCOHADA révisé */}
      <section className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EEF3F9] text-[#0F294A]">
            <BookMarked className="h-5 w-5" />
          </div>
          <div className="space-y-0.5">
            <p className="text-xs font-medium text-slate-500">Outil comptable hors ligne</p>
            <h3 className="text-base font-bold text-slate-900">SYSCOHADA révisé</h3>
            <p className="text-sm text-slate-600">
              Plan comptable (classes 1 à 9), recherche par numéro ou mot-clé, états financiers et 6 principes.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onOpenSyscohada}
          className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#0F294A] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#163A66] active:scale-[0.98]"
        >
          <span>Ouvrir le plan</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </section>

      {/* Quick Calculation Subjects */}
      <section className="space-y-3">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-lg font-bold text-slate-900">Exercices de calcul</h2>
          <button
            type="button"
            onClick={onGoToSubjects}
            className="min-h-[44px] whitespace-nowrap shrink-0 text-sm font-semibold text-[#0F294A] hover:underline"
          >
            Voir les {SUBJECTS.length} matières
          </button>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {calcSubjects.map((subject) => (
            <button
              key={subject.id}
              type="button"
              onClick={() => onOpenExercises(subject.id)}
              className="flex min-h-[60px] items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-left transition-colors hover:border-slate-300 hover:bg-slate-50 active:scale-[0.99] lg:flex-col lg:items-start lg:gap-2.5 lg:p-4"
            >
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${subject.softBg} ${subject.textColor}`}
              >
                <SubjectIcon name={subject.icon} className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-slate-900">{subject.shortName}</p>
                <p className="flex items-center gap-1 text-xs text-slate-500">
                  <Calculator className="h-3.5 w-3.5 shrink-0" />
                  <span>Calculs guidés</span>
                </p>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 lg:hidden" />
            </button>
          ))}
        </div>
      </section>

      {/* Recent Activity */}
      {progress.history.length > 0 ? (
        <section className="space-y-3">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="text-lg font-bold text-slate-900">Derniers quiz</h2>
            <button
              type="button"
              onClick={onGoToProgress}
              className="min-h-[44px] whitespace-nowrap shrink-0 text-sm font-semibold text-[#0F294A] hover:underline"
            >
              Tout voir
            </button>
          </div>
          <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
            {progress.history.slice(0, 3).map((attempt) => {
              const pct = Math.round((attempt.score / attempt.total) * 100);
              const subject = attempt.subjectId ? SUBJECT_MAP[attempt.subjectId] : null;
              return (
                <div
                  key={attempt.id}
                  className="flex items-center justify-between gap-3 px-4 py-3.5"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-900">
                      {attempt.mode === 'daily' ? 'Quiz du jour' : attempt.subjectName}
                    </p>
                    <p className="text-xs text-slate-500">
                      {formatShortFrenchDate(attempt.dateIso)}
                      <span aria-hidden="true"> · </span>
                      {subject ? 'Matière ciblée' : `${SUBJECTS.length} matières`}
                    </p>
                  </div>
                  <div className="shrink-0 text-right tabular-nums">
                    <p
                      className={`text-sm font-bold ${
                        pct >= 70
                          ? 'text-emerald-700'
                          : pct >= 50
                          ? 'text-slate-900'
                          : 'text-red-700'
                      }`}
                    >
                      {attempt.score}/{attempt.total}
                    </p>
                    <p className="text-xs text-slate-500">{pct}%</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ) : null}
    </div>
  );
}
