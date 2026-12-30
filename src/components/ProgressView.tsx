import { useState } from 'react';
import { Award, ChevronRight, Flame, RotateCcw, Target } from 'lucide-react';
import { ProgressData, SubjectId } from '../types';
import { SUBJECTS } from '../data/subjects';
import { CALCULATION_EXERCISES } from '../data/exercises';
import { TOTAL_CHAPTERS_COUNT } from '../data/courses';
import {
  formatShortFrenchDate,
  getGlobalAccuracy,
  getStrongestAndWeakest,
  getSubjectAverage
} from '../utils/storage';
import { SubjectIcon } from './SubjectIcon';

interface ProgressViewProps {
  progress: ProgressData;
  onOpenSubject: (subjectId: SubjectId) => void;
  onStartDailyQuiz: () => void;
  onResetProgress: () => void;
}

export function ProgressView({
  progress,
  onOpenSubject,
  onStartDailyQuiz,
  onResetProgress
}: ProgressViewProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  const globalAccuracy = getGlobalAccuracy(progress);
  const { strongest, weakest } = getStrongestAndWeakest(progress);

  const hasData =
    progress.totalQuizzes > 0 ||
    progress.completedExercises.length > 0 ||
    progress.readChapters.length > 0;

  return (
    <div className="space-y-6 animate-fade-in">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Tes progrès
        </h1>
        <p className="text-[15px] text-slate-600">
          Toutes tes données sont sauvegardées automatiquement sur cet appareil.
        </p>
      </header>

      {/* Summary KPI Row */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-medium text-slate-500">Quiz terminés</p>
          <p className="mt-1.5 text-2xl font-bold text-slate-900 tabular-nums">
            {progress.totalQuizzes}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-medium text-slate-500">Score moyen global</p>
          <p className="mt-1.5 text-2xl font-bold text-slate-900 tabular-nums">
            {globalAccuracy === null ? '—' : `${globalAccuracy}%`}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-medium text-slate-500">Chapitres lus</p>
          <p className="mt-1.5 text-2xl font-bold text-slate-900 tabular-nums">
            {progress.readChapters.length}/{TOTAL_CHAPTERS_COUNT}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-medium text-slate-500">Calculs réussis</p>
          <p className="mt-1.5 text-2xl font-bold text-slate-900 tabular-nums">
            {progress.completedExercises.length}/{CALCULATION_EXERCISES.length}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 col-span-2 lg:col-span-1">
          <p className="text-xs font-medium text-slate-500">Série en cours</p>
          <p className="mt-1.5 flex items-center gap-1.5 text-2xl font-bold text-slate-900 tabular-nums">
            <Flame className="h-5 w-5 text-amber-500" />
            <span>{progress.streakDays} j</span>
          </p>
        </div>
      </div>

      {/* Empty state CTA when no quizzes taken yet */}
      {!hasData ? (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 text-center sm:p-8">
          <h2 className="text-lg font-bold text-slate-900">Aucun score enregistré pour l’instant</h2>
          <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-600">
            Fais un premier Quiz du jour pour voir ton niveau dans chaque matière et identifier tes priorités.
          </p>
          <button
            type="button"
            onClick={onStartDailyQuiz}
            className="mt-5 inline-flex min-h-[48px] items-center justify-center rounded-xl bg-[#0F294A] px-6 text-sm font-bold text-white hover:bg-[#163A66]"
          >
            Lancer le quiz du jour
          </button>
        </section>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {/* Strongest subject */}
          <section className="flex flex-col justify-between gap-4 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800">
                <Award className="h-5 w-5" />
              </div>
              <div className="space-y-0.5">
                <p className="text-xs font-semibold text-emerald-800">Matière la plus forte</p>
                <h2 className="text-lg font-bold text-slate-900">
                  {strongest ? strongest.name : 'En attente'}
                </h2>
                <p className="text-sm text-slate-700 tabular-nums">
                  {strongest
                    ? `Score moyen de ${strongest.avg}% (${strongest.answered} questions)`
                    : 'Fais un quiz pour révéler ton point fort.'}
                </p>
              </div>
            </div>
            {strongest ? (
              <button
                type="button"
                onClick={() => onOpenSubject(strongest.id)}
                className="self-start text-sm font-semibold text-emerald-800 hover:underline min-h-[36px]"
              >
                Ouvrir la fiche →
              </button>
            ) : null}
          </section>

          {/* Priority subject to rework */}
          <section className="flex flex-col justify-between gap-4 rounded-2xl border border-red-200 bg-red-50/70 p-5">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-800">
                <Target className="h-5 w-5" />
              </div>
              <div className="space-y-0.5">
                <p className="text-xs font-semibold text-red-800">À retravailler en priorité</p>
                <h2 className="text-lg font-bold text-slate-900">
                  {weakest ? weakest.name : 'Pas encore assez de données'}
                </h2>
                <p className="text-sm text-slate-700 tabular-nums">
                  {weakest
                    ? `Score moyen de ${weakest.avg}% (${weakest.answered} questions)`
                    : 'Réponds à au moins 2 matières pour comparer.'}
                </p>
              </div>
            </div>
            {weakest ? (
              <button
                type="button"
                onClick={() => onOpenSubject(weakest.id)}
                className="self-start text-sm font-semibold text-red-800 hover:underline min-h-[36px]"
              >
                Réviser cette matière →
              </button>
            ) : null}
          </section>
        </div>
      )}

      {/* Score average per subject with bars */}
      <section className="space-y-3">
        <h2 className="text-lg font-bold text-slate-900">Score moyen par matière</h2>
        <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
          {SUBJECTS.map((subject) => {
            const avg = getSubjectAverage(progress, subject.id);
            const answered = progress.subjectStats[subject.id]?.answered ?? 0;

            return (
              <button
                key={subject.id}
                type="button"
                onClick={() => onOpenSubject(subject.id)}
                className="flex w-full items-center gap-3.5 px-4 py-3.5 text-left transition-colors hover:bg-slate-50"
              >
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${subject.softBg} ${subject.textColor}`}
                >
                  <SubjectIcon name={subject.icon} className="h-4 w-4" />
                </div>

                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="truncate text-sm font-semibold text-slate-900">
                      {subject.name}
                    </span>
                    <span
                      className={`shrink-0 text-sm font-bold tabular-nums ${
                        avg === null
                          ? 'text-slate-400'
                          : avg >= 70
                          ? 'text-emerald-700'
                          : avg >= 50
                          ? 'text-slate-900'
                          : 'text-red-700'
                      }`}
                    >
                      {avg === null ? '—' : `${avg}%`}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${avg ?? 0}%`,
                          backgroundColor:
                            avg === null
                              ? 'transparent'
                              : avg >= 70
                              ? '#047857'
                              : avg >= 50
                              ? '#0F294A'
                              : '#B91C1C'
                        }}
                      />
                    </div>
                    <span className="w-12 shrink-0 text-right text-[11px] text-slate-500 tabular-nums">
                      {answered} rép.
                    </span>
                  </div>
                </div>

                <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
              </button>
            );
          })}
        </div>
      </section>

      {/* Quiz History */}
      {progress.history.length > 0 ? (
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900">Historique récent</h2>
          <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
            {progress.history.slice(0, 10).map((attempt) => {
              const pct = Math.round((attempt.score / attempt.total) * 100);
              return (
                <div
                  key={attempt.id}
                  className="flex items-center justify-between gap-3 px-4 py-3"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-900">
                      {attempt.mode === 'daily' ? 'Quiz du jour' : attempt.subjectName}
                    </p>
                    <p className="text-xs text-slate-500">
                      {formatShortFrenchDate(attempt.dateIso)}
                      <span aria-hidden="true"> · </span>
                      {attempt.total} questions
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
                      {attempt.score}/{attempt.total} ({pct}%)
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ) : null}

      {/* Reset Progress */}
      {hasData ? (
        <section className="rounded-2xl border border-slate-200 bg-white p-4">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-red-700 hover:underline"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Réinitialiser tous mes progrès</span>
            </button>
          ) : (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm font-medium text-slate-800">
                Effacer tous les scores, l’historique et la série de jours ?
              </p>
              <div className="flex shrink-0 gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="min-h-[40px] rounded-xl border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-700"
                >
                  Annuler
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setConfirmReset(false);
                    onResetProgress();
                  }}
                  className="min-h-[40px] rounded-xl bg-red-700 px-4 text-xs font-semibold text-white"
                >
                  Confirmer
                </button>
              </div>
            </div>
          )}
        </section>
      ) : null}
    </div>
  );
}
