import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  Lightbulb,
  RotateCcw,
  XCircle
} from 'lucide-react';
import { ProgressData, Subject } from '../types';
import { getExercisesBySubject } from '../data/exercises';
import { SubjectIcon } from './SubjectIcon';

interface ExercisesViewProps {
  subject: Subject;
  progress: ProgressData;
  onBack: () => void;
  onExerciseSolved: (exerciseId: string) => void;
}

function parseFrenchNumber(raw: string): number | null {
  const cleaned = raw.trim().replace(/\s+/g, '').replace(',', '.');
  if (!cleaned) return null;
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : null;
}

export function ExercisesView({
  subject,
  progress,
  onBack,
  onExerciseSolved
}: ExercisesViewProps) {
  const exercises = getExercisesBySubject(subject.id);
  const [index, setIndex] = useState(0);
  const [inputValue, setInputValue] = useState('');
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong' | 'invalid'>('idle');
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  const exercise = exercises[index];

  if (!exercise) {
    return (
      <div className="space-y-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-slate-600"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Retour</span>
        </button>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center">
          <p className="text-sm text-slate-600">Aucun exercice de calcul pour cette matière.</p>
        </div>
      </div>
    );
  }

  const goTo = (nextIdx: number) => {
    setIndex(nextIdx);
    setInputValue('');
    setStatus('idle');
    setShowHint(false);
    setShowSolution(false);
  };

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseFrenchNumber(inputValue);
    if (parsed === null) {
      setStatus('invalid');
      return;
    }
    const isCorrect = Math.abs(parsed - exercise.expectedAnswer) <= exercise.tolerance;
    if (isCorrect) {
      setStatus('correct');
      setShowSolution(true);
      onExerciseSolved(exercise.id);
    } else {
      setStatus('wrong');
    }
  };

  const handleRetry = () => {
    setInputValue('');
    setStatus('idle');
  };

  const isAlreadyDone = progress.completedExercises.includes(exercise.id);

  return (
    <div className="mx-auto max-w-2xl space-y-5 animate-fade-in">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex min-h-[44px] items-center gap-2 rounded-xl px-2 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-200/60 hover:text-slate-900"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Retour à {subject.shortName}</span>
      </button>

      {/* Header */}
      <header className="flex items-center gap-3.5">
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${subject.softBg} ${subject.textColor}`}
        >
          <SubjectIcon name={subject.icon} className="h-6 w-6" />
        </div>
        <div>
          <p className="text-xs font-medium text-slate-500">Exercices de calcul</p>
          <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">{subject.name}</h1>
        </div>
      </header>

      {/* Exercise selector */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {exercises.map((item, i) => {
          const solved = progress.completedExercises.includes(item.id);
          const active = i === index;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => goTo(i)}
              className={`inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl border px-4 text-sm font-semibold transition-colors tabular-nums ${
                active
                  ? 'border-[#0F294A] bg-[#0F294A] text-white'
                  : solved
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {solved ? <CheckCircle2 className="h-4 w-4" /> : null}
              <span>Exercice {i + 1}</span>
            </button>
          );
        })}
      </div>

      {/* Problem card */}
      <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-slate-900">{exercise.title}</h2>
            {isAlreadyDone ? (
              <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-emerald-700">
                <CheckCircle2 className="h-4 w-4" />
                <span>Réussi</span>
              </span>
            ) : null}
          </div>
          <p className="text-[15px] leading-relaxed text-slate-600">{exercise.scenario}</p>
        </div>

        {/* Data table */}
        <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-slate-50">
          {exercise.dataPoints.map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between gap-4 px-4 py-2.5 text-sm"
            >
              <span className="text-slate-600">{row.label}</span>
              <span className="shrink-0 font-mono font-semibold text-slate-900 tabular-nums">
                {row.value}
              </span>
            </div>
          ))}
        </div>

        {/* Question + Input form */}
        <form onSubmit={handleCheck} className="space-y-3">
          <label htmlFor="calc-answer" className="block text-[15px] font-bold text-slate-900">
            {exercise.question}
          </label>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <input
                id="calc-answer"
                type="text"
                inputMode="decimal"
                value={inputValue}
                onChange={(e) => {
                  setInputValue(e.target.value);
                  if (status !== 'idle') setStatus('idle');
                }}
                placeholder={exercise.placeholder}
                className="h-12 w-full rounded-xl border border-slate-300 bg-white pl-4 pr-20 font-mono text-base font-semibold text-slate-900 tabular-nums placeholder:font-sans placeholder:font-normal placeholder:text-slate-400 focus:border-[#0F294A] focus:outline-none focus:ring-2 focus:ring-[#0F294A]/20"
              />
              <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-sm font-medium text-slate-500">
                {exercise.unit}
              </span>
            </div>
            <button
              type="submit"
              className="min-h-[48px] shrink-0 rounded-xl bg-[#0F294A] px-5 text-sm font-bold text-white transition-colors hover:bg-[#163A66] active:scale-[0.98]"
            >
              Vérifier
            </button>
          </div>
        </form>

        {/* Feedback banner */}
        {status === 'invalid' ? (
          <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-sm text-amber-900">
            <Lightbulb className="mt-0.5 h-4 w-4 shrink-0" />
            <span>Saisis un nombre valide (ex. 1200 ou 12,5) sans le symbole €.</span>
          </div>
        ) : null}

        {status === 'correct' ? (
          <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-900">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
            <div>
              <p className="font-bold">Exact ! Bonne réponse</p>
              <p className="mt-0.5 text-sm">
                Le résultat attendu est bien{' '}
                <span className="font-mono font-semibold tabular-nums">
                  {exercise.expectedAnswer.toLocaleString('fr-FR')} {exercise.unit}
                </span>
                .
              </p>
            </div>
          </div>
        ) : null}

        {status === 'wrong' ? (
          <div className="flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-red-900 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-700" />
              <div>
                <p className="font-bold">Pas encore, essaie à nouveau</p>
                <p className="mt-0.5 text-sm">
                  Tu peux afficher l’indice ou consulter le corrigé détaillé ci-dessous.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleRetry}
              className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 rounded-lg border border-red-300 bg-white px-3.5 text-xs font-semibold text-red-800 hover:bg-red-100"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Réessayer</span>
            </button>
          </div>
        ) : null}

        {/* Hint & Solution controls */}
        <div className="flex flex-wrap gap-2 pt-1">
          <button
            type="button"
            onClick={() => setShowHint((h) => !h)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm font-semibold text-slate-700 hover:bg-slate-100"
          >
            <Lightbulb className="h-4 w-4" />
            <span>{showHint ? 'Masquer l’indice' : 'Voir un indice'}</span>
          </button>
          <button
            type="button"
            onClick={() => setShowSolution((s) => !s)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm font-semibold text-slate-700 hover:bg-slate-100"
          >
            <Eye className="h-4 w-4" />
            <span>{showSolution ? 'Masquer le corrigé' : 'Voir le corrigé'}</span>
          </button>
        </div>

        {showHint ? (
          <div className="rounded-xl border border-slate-200 bg-[#EEF3F9] p-4 text-sm leading-relaxed text-[#0F294A]">
            <span className="font-bold">Indice : </span>
            {exercise.hint}
          </div>
        ) : null}

        {showSolution ? (
          <div className="space-y-2.5 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-semibold text-slate-500">Corrigé étape par étape</p>
            <ol className="space-y-1.5 text-sm text-slate-800">
              {exercise.steps.map((step, sIdx) => (
                <li key={sIdx} className="flex gap-2.5">
                  <span className="font-mono text-xs font-semibold text-slate-500 pt-0.5">
                    {sIdx + 1}.
                  </span>
                  <span className="font-mono text-[13px] leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
            <p className="pt-1 text-sm font-bold text-slate-900">
              Réponse finale :{' '}
              <span className="font-mono tabular-nums text-emerald-700">
                {exercise.expectedAnswer.toLocaleString('fr-FR')} {exercise.unit}
              </span>
            </p>
          </div>
        ) : null}

        {/* Next / Previous Exercise */}
        {exercises.length > 1 ? (
          <div className="flex items-center justify-between gap-3 border-t border-slate-200 pt-4">
            <button
              type="button"
              disabled={index === 0}
              onClick={() => goTo(index - 1)}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3 text-sm font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:pointer-events-none"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Précédent</span>
            </button>
            <button
              type="button"
              disabled={index === exercises.length - 1}
              onClick={() => goTo(index + 1)}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-slate-900 px-4 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-40 disabled:pointer-events-none"
            >
              <span>Suivant</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        ) : null}
      </section>
    </div>
  );
}
