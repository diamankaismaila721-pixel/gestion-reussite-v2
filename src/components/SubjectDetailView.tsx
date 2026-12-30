import { ArrowLeft, BookMarked, Calculator, Play } from 'lucide-react';
import { ProgressData, Subject } from '../types';
import { getSubjectAverage } from '../utils/storage';
import { getQuestionsBySubject } from '../data/questions';
import { getExercisesBySubject } from '../data/exercises';
import { SubjectIcon } from './SubjectIcon';

interface SubjectDetailViewProps {
  subject: Subject;
  progress: ProgressData;
  onBack: () => void;
  onStartQuiz: () => void;
  onOpenExercises: () => void;
  onOpenSyscohada: () => void;
}

export function SubjectDetailView({
  subject,
  progress,
  onBack,
  onStartQuiz,
  onOpenExercises,
  onOpenSyscohada
}: SubjectDetailViewProps) {
  const avg = getSubjectAverage(progress, subject.id);
  const stat = progress.subjectStats[subject.id];
  const questionCount = getQuestionsBySubject(subject.id).length;
  const exercises = getExercisesBySubject(subject.id);
  const completedCount = exercises.filter((e) =>
    progress.completedExercises.includes(e.id)
  ).length;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Back button */}
      <button
        type="button"
        onClick={onBack}
        className="inline-flex min-h-[44px] items-center gap-2 rounded-xl px-2 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-200/60 hover:text-slate-900"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Retour aux matières</span>
      </button>

      {/* Header card */}
      <header className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-4">
            <div
              className={`flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl ${subject.softBg} ${subject.textColor}`}
            >
              <SubjectIcon name={subject.icon} className="h-6 w-6" />
            </div>
            <div className="space-y-1">
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                {subject.name}
              </h1>
              <p className="text-sm text-slate-600">{subject.subtitle}</p>
              <p className="text-xs text-slate-500 tabular-nums">
                {subject.concepts.length} notions clés
                <span aria-hidden="true"> · </span>
                {questionCount} questions de quiz
                {avg !== null ? (
                  <>
                    <span aria-hidden="true"> · </span>
                    <span className={avg >= 70 ? 'font-semibold text-emerald-700' : 'font-semibold text-slate-800'}>
                      Moyenne : {avg}% ({stat?.answered ?? 0} rép.)
                    </span>
                  </>
                ) : null}
              </p>
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onStartQuiz}
            className="inline-flex min-h-[50px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#0F294A] px-5 text-[15px] font-bold text-white transition-transform hover:bg-[#163A66] active:scale-[0.98]"
          >
            <Play className="h-4 w-4 fill-current" />
            <span>Faire un quiz ({Math.min(10, questionCount)} questions)</span>
          </button>

          {subject.hasCalculations ? (
            <button
              type="button"
              onClick={onOpenExercises}
              className="inline-flex min-h-[50px] flex-1 items-center justify-center gap-2 rounded-xl border border-[#0F294A] bg-white px-5 text-[15px] font-bold text-[#0F294A] transition-colors hover:bg-blue-50 active:scale-[0.98]"
            >
              <Calculator className="h-4 w-4" />
              <span>
                Exercices de calcul ({completedCount}/{exercises.length})
              </span>
            </button>
          ) : null}

          {subject.id === 'comptabilite' ? (
            <button
              type="button"
              onClick={onOpenSyscohada}
              className="inline-flex min-h-[50px] flex-1 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-slate-50 px-5 text-[15px] font-bold text-slate-900 transition-colors hover:bg-slate-100 active:scale-[0.98]"
            >
              <BookMarked className="h-4 w-4 text-[#0F294A]" />
              <span>Plan SYSCOHADA révisé</span>
            </button>
          ) : null}
        </div>
      </header>

      {/* Content layout: 2 columns on desktop */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Key Concepts */}
        <section className="space-y-3 lg:col-span-7">
          <h2 className="text-lg font-bold text-slate-900">
            Fiche de révision — Notions clés
          </h2>
          <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
            {subject.concepts.map((concept, idx) => (
              <div key={concept.title} className="flex gap-3.5 p-4">
                <span
                  className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-slate-100 font-mono text-xs font-semibold text-slate-700 tabular-nums"
                  aria-hidden="true"
                >
                  {idx + 1}
                </span>
                <div className="space-y-1">
                  <h3 className="text-[15px] font-semibold text-slate-900">{concept.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-600">{concept.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Formulas */}
        <section className="space-y-3 lg:col-span-5">
          <h2 className="text-lg font-bold text-slate-900">
            Formules & repères importants
          </h2>
          <div className="space-y-3">
            {subject.formulas.map((formula) => (
              <div
                key={formula.label}
                className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2"
              >
                <p className="text-xs font-semibold text-slate-500">{formula.label}</p>
                <div className="rounded-xl bg-[#EEF3F9] px-3.5 py-2.5 font-mono text-sm font-semibold leading-relaxed text-[#0F294A] break-words">
                  {formula.expression}
                </div>
                {formula.note ? (
                  <p className="text-xs leading-snug text-slate-500">{formula.note}</p>
                ) : null}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
