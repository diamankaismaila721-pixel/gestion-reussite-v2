import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Play,
  RotateCcw,
  X,
  XCircle
} from 'lucide-react';
import { ActiveQuizState, ProgressData, SubjectId } from '../types';
import { SUBJECTS, SUBJECT_MAP } from '../data/subjects';
import { getQuestionsBySubject } from '../data/questions';
import { getSubjectAverage } from '../utils/storage';
import { SubjectIcon } from './SubjectIcon';
import { ProgressRing } from './ProgressRing';

interface QuizViewProps {
  progress: ProgressData;
  activeQuiz: ActiveQuizState | null;
  onStartDailyQuiz: () => void;
  onStartSubjectQuiz: (subjectId: SubjectId) => void;
  onAnswerQuestion: (optionIndex: number) => void;
  onNextQuestion: () => void;
  onRestartQuiz: () => void;
  onExitQuiz: () => void;
  onGoToProgress: () => void;
  onOpenSubject: (subjectId: SubjectId) => void;
  onOpenChapter: (chapterId: string) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

function getEncouragement(score: number, total: number): { title: string; message: string } {
  const pct = (score / total) * 100;
  if (pct >= 90) {
    return {
      title: 'Excellent travail !',
      message: 'Tu maîtrises très bien ces notions. Continue sur cette belle lancée.'
    };
  }
  if (pct >= 70) {
    return {
      title: 'Très bon résultat !',
      message: 'Les bases sont solides. Relis juste les points manqués pour viser le 10/10.'
    };
  }
  if (pct >= 50) {
    return {
      title: 'Bon effort, tu avances !',
      message: 'Tu as déjà la moyenne. Un rapide tour sur les fiches va t’aider à gagner des points.'
    };
  }
  return {
    title: 'C’est en s’entraînant qu’on progresse',
    message: 'Ne te décourage pas ! Relis les explications ci-dessous puis retente le quiz.'
  };
}

export function QuizView({
  progress,
  activeQuiz,
  onStartDailyQuiz,
  onStartSubjectQuiz,
  onAnswerQuestion,
  onNextQuestion,
  onRestartQuiz,
  onExitQuiz,
  onGoToProgress,
  onOpenSubject,
  onOpenChapter
}: QuizViewProps) {
  const [confirmExit, setConfirmExit] = useState(false);

  // -------------------------------------------------------------------------
  // 1. QUIZ HUB (when no quiz is running)
  // -------------------------------------------------------------------------
  if (!activeQuiz) {
    return (
      <div className="space-y-6 animate-fade-in">
        <header className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Quiz d’entraînement
          </h1>
          <p className="text-[15px] text-slate-600">
            4 réponses par question, correction immédiate et explication après chaque essai.
          </p>
        </header>

        {/* Featured Daily Quiz */}
        <section className="flex flex-col justify-between gap-4 rounded-2xl bg-[#0F294A] p-6 text-white sm:flex-row sm:items-center">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-blue-200">
              10 questions · Toutes les matières mélangées
            </p>
            <h2 className="text-xl font-bold text-white sm:text-2xl">Quiz du jour</h2>
            <p className="text-sm text-blue-100">
              Idéal pour tester ta mémoire globale et entretenir ta série de révision.
            </p>
          </div>
          <button
            type="button"
            onClick={onStartDailyQuiz}
            className="inline-flex min-h-[50px] shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-6 text-[15px] font-bold text-[#0F294A] transition-transform hover:bg-blue-50 active:scale-[0.98]"
          >
            <Play className="h-4 w-4 fill-current" />
            <span>Lancer</span>
          </button>
        </section>

        {/* By subject */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900">Choisir une matière</h2>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {SUBJECTS.map((subject) => {
              const count = getQuestionsBySubject(subject.id).length;
              const avg = getSubjectAverage(progress, subject.id);

              return (
                <button
                  key={subject.id}
                  type="button"
                  onClick={() => onStartSubjectQuiz(subject.id)}
                  className="flex min-h-[68px] items-center gap-3.5 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-left transition-colors hover:border-slate-300 hover:bg-slate-50 active:scale-[0.99]"
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${subject.softBg} ${subject.textColor}`}
                  >
                    <SubjectIcon name={subject.icon} className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[15px] font-semibold text-slate-900">
                      {subject.name}
                    </p>
                    <p className="text-xs text-slate-500 tabular-nums">
                      {Math.min(10, count)} questions
                      {avg !== null ? ` · Moy. ${avg}%` : ''}
                    </p>
                  </div>
                  <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
                </button>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  // -------------------------------------------------------------------------
  // 2. QUIZ RESULT SCREEN
  // -------------------------------------------------------------------------
  if (activeQuiz.isFinished) {
    const total = activeQuiz.questions.length;
    const score = activeQuiz.questions.reduce(
      (acc, q, idx) => acc + (activeQuiz.answers[idx] === q.correctIndex ? 1 : 0),
      0
    );
    const pct = Math.round((score / total) * 100);
    const scoreOutOf10 = total === 10 ? score : Math.round((score / total) * 10 * 10) / 10;
    const { title, message } = getEncouragement(score, total);
    const mistakes = activeQuiz.questions
      .map((q, idx) => ({ q, userAnswer: activeQuiz.answers[idx] }))
      .filter(({ q, userAnswer }) => userAnswer !== q.correctIndex);

    return (
      <div className="mx-auto max-w-2xl space-y-6 animate-fade-in">
        <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 text-center sm:p-8">
          <p className="text-xs font-semibold text-slate-500">{activeQuiz.title}</p>

          <div className="flex justify-center">
            <ProgressRing
              value={pct}
              size={132}
              strokeWidth={10}
              progressColor={pct >= 70 ? '#047857' : pct >= 50 ? '#0F294A' : '#B91C1C'}
              label={`${scoreOutOf10}/10`}
              sublabel={`${pct}%`}
              labelClassName="text-2xl font-bold text-slate-900"
            />
          </div>

          <div className="space-y-1.5">
            <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
            <p className="mx-auto max-w-md text-[15px] leading-relaxed text-slate-600">
              {message}
            </p>
            <p className="text-sm font-medium text-slate-500 tabular-nums">
              {score} bonne{score > 1 ? 's' : ''} réponse{score > 1 ? 's' : ''} sur {total} questions
            </p>
          </div>

          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={onRestartQuiz}
              className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-[#0F294A] px-6 text-[15px] font-bold text-white transition-transform hover:bg-[#163A66] active:scale-[0.98]"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Recommencer</span>
            </button>
            <button
              type="button"
              onClick={onGoToProgress}
              className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 text-[15px] font-semibold text-slate-900 hover:bg-slate-50"
            >
              <span>Voir mes progrès</span>
            </button>
          </div>

          {activeQuiz.mode === 'chapter' && activeQuiz.chapterId ? (
            <button
              type="button"
              onClick={() => {
                const cid = activeQuiz.chapterId!;
                onExitQuiz();
                onOpenChapter(cid);
              }}
              className="min-h-[44px] text-sm font-semibold text-[#0F294A] hover:underline"
            >
              Retour au chapitre
            </button>
          ) : activeQuiz.subjectId ? (
            <button
              type="button"
              onClick={() => onOpenSubject(activeQuiz.subjectId!)}
              className="min-h-[44px] text-sm font-semibold text-[#0F294A] hover:underline"
            >
              Revoir la fiche de révision
            </button>
          ) : (
            <button
              type="button"
              onClick={onExitQuiz}
              className="min-h-[44px] text-sm font-semibold text-slate-600 hover:underline"
            >
              Choisir un autre quiz
            </button>
          )}
        </section>

        {/* Mistake review */}
        {mistakes.length > 0 ? (
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900">
              Points à retenir ({mistakes.length} erreur{mistakes.length > 1 ? 's' : ''})
            </h2>
            <div className="space-y-3">
              {mistakes.map(({ q, userAnswer }) => {
                const subject = SUBJECT_MAP[q.subjectId];
                return (
                  <div
                    key={q.id}
                    className="space-y-2.5 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5"
                  >
                    <p className="text-xs font-medium text-slate-500">
                      {subject?.name ?? q.subjectId}
                    </p>
                    <p className="text-[15px] font-semibold leading-snug text-slate-900">
                      {q.question}
                    </p>
                    <div className="space-y-1.5 text-sm">
                      {userAnswer !== null ? (
                        <p className="flex items-start gap-2 text-red-700">
                          <XCircle className="mt-0.5 h-4 w-4 shrink-0" />
                          <span>
                            Ta réponse : {q.options[userAnswer]}
                          </span>
                        </p>
                      ) : null}
                      <p className="flex items-start gap-2 font-semibold text-emerald-800">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                        <span>Bonne réponse : {q.options[q.correctIndex]}</span>
                      </p>
                    </div>
                    <p className="rounded-xl bg-slate-50 p-3 text-sm leading-relaxed text-slate-600">
                      {q.explanation}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>
        ) : null}
      </div>
    );
  }

  // -------------------------------------------------------------------------
  // 3. ACTIVE QUESTION SCREEN
  // -------------------------------------------------------------------------
  const total = activeQuiz.questions.length;
  const currentQuestion = activeQuiz.questions[activeQuiz.currentIndex];
  const selectedOption = activeQuiz.answers[activeQuiz.currentIndex];
  const hasAnswered = selectedOption !== null;
  const isCorrect = hasAnswered && selectedOption === currentQuestion.correctIndex;
  const subject = SUBJECT_MAP[currentQuestion.subjectId];
  const progressPercent = ((activeQuiz.currentIndex + (hasAnswered ? 1 : 0)) / total) * 100;

  return (
    <div className="mx-auto max-w-2xl space-y-5 animate-fade-in">
      {/* Top Quiz Bar */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setConfirmExit(true)}
          aria-label="Quitter le quiz"
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-200/70 hover:text-slate-900"
        >
          <X className="h-4 w-4" />
          <span>Quitter</span>
        </button>

        <p className="truncate text-sm font-semibold text-slate-700">{activeQuiz.title}</p>

        <span className="shrink-0 font-mono text-sm font-bold text-[#0F294A] tabular-nums">
          {activeQuiz.currentIndex + 1}/{total}
        </span>
      </div>

      {/* Inline Exit Confirmation */}
      {confirmExit ? (
        <div className="flex flex-col gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-medium text-amber-950">
            Quitter ce quiz maintenant ? Ta progression sur cette série ne sera pas enregistrée.
          </p>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              onClick={() => setConfirmExit(false)}
              className="min-h-[40px] rounded-xl border border-amber-300 bg-white px-3.5 text-xs font-semibold text-slate-800"
            >
              Continuer
            </button>
            <button
              type="button"
              onClick={() => {
                setConfirmExit(false);
                onExitQuiz();
              }}
              className="min-h-[40px] rounded-xl bg-red-700 px-3.5 text-xs font-semibold text-white"
            >
              Quitter
            </button>
          </div>
        </div>
      ) : null}

      {/* Progress Bar */}
      <div
        className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200"
        role="progressbar"
        aria-valuenow={Math.round(progressPercent)}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-full rounded-full bg-[#0F294A] transition-all duration-300 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Question Card */}
      <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="space-y-2.5">
          <p className="text-xs font-semibold text-slate-500">
            {subject?.name ?? 'DUT1 Gestion'}
            <span aria-hidden="true"> · </span>
            Question {activeQuiz.currentIndex + 1} sur {total}
          </p>
          <h1 className="text-lg font-bold leading-snug text-slate-900 sm:text-xl">
            {currentQuestion.question}
          </h1>
        </div>

        {/* 4 Answer Options */}
        <div className="space-y-3">
          {currentQuestion.options.map((optionText, optIdx) => {
            const isSelected = selectedOption === optIdx;
            const isRightOption = optIdx === currentQuestion.correctIndex;

            let optionClasses =
              'border-slate-200 bg-white text-slate-900 hover:border-[#0F294A] hover:bg-blue-50/40';
            let letterClasses = 'bg-slate-100 text-slate-700';

            if (hasAnswered) {
              if (isRightOption) {
                optionClasses = 'border-emerald-600 bg-emerald-50 text-emerald-950';
                letterClasses = 'bg-emerald-700 text-white';
              } else if (isSelected && !isRightOption) {
                optionClasses = 'border-red-600 bg-red-50 text-red-950';
                letterClasses = 'bg-red-700 text-white';
              } else {
                optionClasses = 'border-slate-200 bg-slate-50 text-slate-500 opacity-75';
                letterClasses = 'bg-slate-200 text-slate-500';
              }
            }

            return (
              <button
                key={optIdx}
                type="button"
                disabled={hasAnswered}
                onClick={() => onAnswerQuestion(optIdx)}
                className={`flex min-h-[58px] w-full items-center gap-3.5 rounded-xl border-2 px-4 py-3 text-left text-[15px] font-medium leading-snug transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F294A] ${optionClasses} ${
                  hasAnswered ? 'cursor-default' : 'active:scale-[0.99]'
                }`}
              >
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold ${letterClasses}`}
                >
                  {OPTION_LETTERS[optIdx]}
                </span>
                <span className="flex-1">{optionText}</span>
                {hasAnswered && isRightOption ? (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-700" aria-label="Bonne réponse" />
                ) : null}
                {hasAnswered && isSelected && !isRightOption ? (
                  <XCircle className="h-5 w-5 shrink-0 text-red-700" aria-label="Mauvaise réponse" />
                ) : null}
              </button>
            );
          })}
        </div>

        {/* Immediate Feedback + Explanation */}
        {hasAnswered ? (
          <div
            className={`space-y-2 rounded-xl border p-4 animate-fade-in ${
              isCorrect
                ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                : 'border-red-200 bg-red-50 text-red-950'
            }`}
            role="status"
            aria-live="polite"
          >
            <p className="flex items-center gap-2 text-sm font-bold">
              {isCorrect ? (
                <>
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-700" />
                  <span>Bonne réponse !</span>
                </>
              ) : (
                <>
                  <XCircle className="h-5 w-5 shrink-0 text-red-700" />
                  <span>Réponse incorrecte</span>
                </>
              )}
            </p>
            <p className="text-sm leading-relaxed">{currentQuestion.explanation}</p>
          </div>
        ) : null}

        {/* Next Button */}
        {hasAnswered ? (
          <button
            type="button"
            onClick={onNextQuestion}
            className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-[#0F294A] px-6 text-[15px] font-bold text-white transition-transform hover:bg-[#163A66] active:scale-[0.98]"
          >
            <span>
              {activeQuiz.currentIndex + 1 >= total ? 'Voir mon résultat' : 'Question suivante'}
            </span>
            <ArrowRight className="h-5 w-5" />
          </button>
        ) : null}
      </section>
    </div>
  );
}
