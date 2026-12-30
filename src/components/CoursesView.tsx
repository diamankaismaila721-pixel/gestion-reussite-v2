import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookMarked,
  BookOpen,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  ClipboardList,
  Clock,
  Lightbulb,
  List,
  Play,
  Target
} from 'lucide-react';
import { CourseChapter, ProgressData, SubjectId } from '../types';
import { SUBJECTS, SUBJECT_MAP } from '../data/subjects';
import {
  TOTAL_CHAPTERS_COUNT,
  getChapterById,
  getChaptersBySubject,
  getReadCountForSubject
} from '../data/courses';
import { SubjectIcon } from './SubjectIcon';

interface CoursesViewProps {
  progress: ProgressData;
  selectedSubjectId: SubjectId | null;
  selectedChapterId: string | null;
  onSelectSubject: (subjectId: SubjectId | null) => void;
  onSelectChapter: (chapterId: string | null) => void;
  onToggleChapterRead: (chapterId: string) => void;
  onStartChapterQuiz: (chapter: CourseChapter) => void;
  onOpenSyscohada: () => void;
}

function MatrixRenderer({
  block
}: {
  block: { label: string; rows: string[][]; rhs?: string[] };
}) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-slate-50 p-4">
      <p className="mb-2.5 text-xs font-semibold text-slate-600">{block.label}</p>
      <div className="inline-flex items-center gap-3 font-mono text-sm text-[#0F294A] tabular-nums">
        <div className="rounded-sm border-x-2 border-[#0F294A] px-3 py-1.5">
          <table className="border-collapse">
            <tbody>
              {block.rows.map((row, rIdx) => (
                <tr key={rIdx}>
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="whitespace-nowrap px-2.5 py-1 text-center font-semibold">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {block.rhs && block.rhs.length > 0 ? (
          <>
            <span className="font-bold text-slate-500">=</span>
            <div className="rounded-sm border-x-2 border-[#0F294A] px-3 py-1.5">
              <table className="border-collapse">
                <tbody>
                  {block.rhs.map((val, rIdx) => (
                    <tr key={rIdx}>
                      <td className="whitespace-nowrap px-2 py-1 text-center font-semibold">
                        {val}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}

export function CoursesView({
  progress,
  selectedSubjectId,
  selectedChapterId,
  onSelectSubject,
  onSelectChapter,
  onToggleChapterRead,
  onStartChapterQuiz,
  onOpenSyscohada
}: CoursesViewProps) {
  const [showTdCorrection, setShowTdCorrection] = useState(false);

  // Reset collapsible TD correction when switching chapters
  useEffect(() => {
    setShowTdCorrection(false);
  }, [selectedChapterId]);

  const readSet = new Set(progress.readChapters);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // -------------------------------------------------------------------------
  // 3. CHAPTER READER VIEW (full 10-part DUT1 course + clickable TOC)
  // -------------------------------------------------------------------------
  if (selectedChapterId) {
    const chapter = getChapterById(selectedChapterId);
    const subject = chapter ? SUBJECT_MAP[chapter.subjectId] : null;

    if (!chapter || !subject) {
      return (
        <div className="space-y-4">
          <button
            type="button"
            onClick={() => onSelectChapter(null)}
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-slate-600"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Retour aux chapitres</span>
          </button>
          <p className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
            Chapitre introuvable.
          </p>
        </div>
      );
    }

    const siblings = getChaptersBySubject(chapter.subjectId);
    const currentIdx = siblings.findIndex((c) => c.id === chapter.id);
    const prevChapter = currentIdx > 0 ? siblings[currentIdx - 1] : null;
    const nextChapter =
      currentIdx >= 0 && currentIdx < siblings.length - 1 ? siblings[currentIdx + 1] : null;
    const isRead = readSet.has(chapter.id);

    const hasIntro = Boolean(chapter.introduction);
    const hasFormulas = Boolean(chapter.formulas && chapter.formulas.length > 0);
    const hasAccountsOrEntries = Boolean(
      (chapter.syscohadaAccounts && chapter.syscohadaAccounts.length > 0) ||
        (chapter.journalEntries && chapter.journalEntries.length > 0)
    );
    const hasWorkedExamples = Boolean(
      chapter.workedExamples && chapter.workedExamples.length > 0
    );
    const hasCommonMistakes = Boolean(
      chapter.commonMistakes && chapter.commonMistakes.length > 0
    );
    const hasTdExercise = Boolean(chapter.tdExercise);

    // Dynamic sequential numbering matching the 10-part template
    let n = 1;
    const introNum = hasIntro ? n++ : 0;
    const objectivesNum = n++;
    const courseNum = n++;
    const definitionsNum = chapter.definitions.length > 0 ? n++ : 0;
    const formulasNum = hasFormulas ? n++ : 0;
    const examplesNum = hasWorkedExamples || hasAccountsOrEntries ? n++ : 0;
    const exampleSynthNum = !hasWorkedExamples ? (examplesNum || n++) : 0;
    const mistakesNum = hasCommonMistakes ? n++ : 0;
    const tdNum = hasTdExercise ? n++ : 0;
    const takeawaysNum = n++;
    const quizSectionNum = n;

    const tocItems: { id: string; label: string }[] = [];
    if (hasIntro) tocItems.push({ id: 'sec-intro', label: `${introNum}. Introduction` });
    tocItems.push({ id: 'sec-objectives', label: `${objectivesNum}. Objectifs` });
    tocItems.push({ id: 'sec-course', label: `${courseNum}. Cours complet` });
    if (definitionsNum) tocItems.push({ id: 'sec-definitions', label: `${definitionsNum}. Définitions` });
    if (formulasNum) tocItems.push({ id: 'sec-formulas', label: `${formulasNum}. Formules` });
    if (hasAccountsOrEntries || hasWorkedExamples) {
      tocItems.push({
        id: 'sec-examples',
        label: `${examplesNum}. ${hasAccountsOrEntries ? 'Écritures & Exemples' : 'Exemples chiffrés'}`
      });
    } else {
      tocItems.push({ id: 'sec-example-synth', label: `${exampleSynthNum}. Exemple chiffré` });
    }
    if (mistakesNum) tocItems.push({ id: 'sec-mistakes', label: `${mistakesNum}. Erreurs fréquentes` });
    if (tdNum) tocItems.push({ id: 'sec-td', label: `${tdNum}. Exercice TD` });
    tocItems.push({ id: 'sec-takeaways', label: `${takeawaysNum}. À retenir` });
    tocItems.push({
      id: 'sec-quiz',
      label: `${quizSectionNum}. Mini-quiz (${chapter.quizQuestions.length} q.)`
    });

    const quizCount = chapter.quizQuestions.length;

    return (
      <article className="mx-auto max-w-3xl space-y-6 animate-fade-in">
        {/* Back link */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onSelectChapter(null)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl px-2 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-200/70 hover:text-slate-900"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{subject.shortName} · Chapitres</span>
          </button>

          <div className="flex items-center gap-3">
            {chapter.subjectId === 'comptabilite' ? (
              <button
                type="button"
                onClick={onOpenSyscohada}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-[#0F294A] hover:bg-slate-50"
              >
                <BookMarked className="h-3.5 w-3.5" />
                <span>Plan SYSCOHADA</span>
              </button>
            ) : null}

            {isRead ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                <CheckCircle2 className="h-4 w-4" />
                <span>Lu</span>
              </span>
            ) : null}
          </div>
        </div>

        {/* Chapter Header */}
        <header className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <div
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${subject.softBg} ${subject.textColor}`}
            >
              <SubjectIcon name={subject.icon} className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-slate-500 tabular-nums">
                {subject.name}
                {chapter.semester ? (
                  <>
                    <span aria-hidden="true"> · </span>
                    Semestre {chapter.semester}
                  </>
                ) : null}
                <span aria-hidden="true"> · </span>
                Chapitre {chapter.order} / {siblings.length}
              </p>
              <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-500 tabular-nums">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Lecture : {chapter.readTimeMinutes} min</span>
                <span aria-hidden="true"> · </span>
                <span>{quizCount} questions</span>
              </p>
            </div>
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-[28px]">
            {chapter.order}. {chapter.title}
          </h1>
        </header>

        {/* CLICKABLE TABLE OF CONTENTS */}
        <nav
          aria-label="Sommaire du chapitre"
          className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5"
        >
          <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-slate-500">
            <List className="h-4 w-4 text-[#0F294A]" />
            <span>Sommaire</span>
          </p>
          <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            {tocItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="flex min-h-[38px] items-center justify-between gap-2 rounded-lg bg-slate-50 px-3 py-1.5 text-left text-xs font-semibold text-[#0F294A] transition-colors hover:bg-[#EEF3F9]"
              >
                <span className="truncate">{item.label}</span>
                <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />
              </button>
            ))}
          </div>
        </nav>

        {/* 1. INTRODUCTION */}
        {hasIntro && chapter.introduction ? (
          <section
            id="sec-intro"
            className="scroll-mt-6 space-y-3 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
          >
            <h2 className="text-lg font-bold text-slate-900">
              {introNum}. Introduction
            </h2>
            <p className="whitespace-pre-line text-[15px] leading-[1.72] text-slate-700">
              {chapter.introduction}
            </p>
          </section>
        ) : null}

        {/* 2. OBJECTIFS PÉDAGOGIQUES */}
        <section
          id="sec-objectives"
          className="scroll-mt-6 space-y-3 rounded-2xl border border-slate-200 bg-[#EEF3F9] p-5"
        >
          <h2 className="flex items-center gap-2 text-base font-bold text-[#0F294A]">
            <Target className="h-5 w-5 shrink-0" />
            <span>{objectivesNum}. Objectifs pédagogiques</span>
          </h2>
          <ul className="space-y-2 text-sm leading-relaxed text-slate-800">
            {chapter.objectives.map((obj, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-white font-mono text-[11px] font-bold text-[#0F294A] tabular-nums">
                  {idx + 1}
                </span>
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 3. COURS COMPLET (I, II, III... + sous-parties) */}
        <section
          id="sec-course"
          className="scroll-mt-6 space-y-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
        >
          <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
            <BookOpen className="h-5 w-5 shrink-0 text-[#0F294A]" />
            <span>{courseNum}. Cours complet</span>
          </h2>
          <div className="space-y-7">
            {chapter.sections.map((section) => (
              <div key={section.heading} className="space-y-3">
                <h3 className="border-b border-slate-200 pb-2 text-[17px] font-bold text-[#0F294A]">
                  {section.heading}
                </h3>
                {section.paragraphs.map((para, pIdx) => (
                  <p
                    key={pIdx}
                    className="whitespace-pre-line text-[15px] leading-[1.72] text-slate-700"
                  >
                    {para}
                  </p>
                ))}
                {section.matrixBlock ? <MatrixRenderer block={section.matrixBlock} /> : null}
                {section.subsections && section.subsections.length > 0 ? (
                  <div className="space-y-4 pt-1">
                    {section.subsections.map((sub) => (
                      <div key={sub.title} className="space-y-2">
                        <h4 className="text-[15px] font-bold text-slate-900">{sub.title}</h4>
                        {sub.paragraphs.map((p, i) => (
                          <p
                            key={i}
                            className="whitespace-pre-line text-[15px] leading-[1.72] text-slate-700"
                          >
                            {p}
                          </p>
                        ))}
                        {sub.matrixBlock ? <MatrixRenderer block={sub.matrixBlock} /> : null}
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </section>

        {/* 4. DÉFINITIONS IMPORTANTES */}
        {chapter.definitions.length > 0 ? (
          <section id="sec-definitions" className="scroll-mt-6 space-y-3">
            <h2 className="text-lg font-bold text-slate-900">
              {definitionsNum}. Définitions importantes
            </h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {chapter.definitions.map((def) => (
                <div
                  key={def.term}
                  className="rounded-2xl border border-blue-200 bg-blue-50/60 p-4 space-y-1.5"
                >
                  <p className="text-sm font-bold text-[#0F294A]">{def.term}</p>
                  <p className="text-sm leading-relaxed text-slate-700">{def.meaning}</p>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {/* 5. FORMULES IMPORTANTES (+ signification de chaque symbole) */}
        {hasFormulas && chapter.formulas ? (
          <section id="sec-formulas" className="scroll-mt-6 space-y-3">
            <h2 className="text-lg font-bold text-slate-900">
              {formulasNum}. Formules et signification des symboles
            </h2>
            <div className="space-y-3">
              {chapter.formulas.map((f) => (
                <div
                  key={f.label}
                  className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2.5"
                >
                  <p className="text-xs font-bold text-slate-600">{f.label}</p>
                  <div className="overflow-x-auto rounded-xl bg-[#0F294A] px-4 py-3 font-mono text-sm font-semibold leading-relaxed text-white break-words">
                    {f.expression}
                  </div>
                  {f.symbols && f.symbols.length > 0 ? (
                    <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1">
                      {f.symbols.map((sym) => (
                        <li
                          key={sym.symbol}
                          className="flex items-baseline gap-2.5 py-1.5 text-xs text-slate-700"
                        >
                          <span className="shrink-0 font-mono font-bold text-[#0F294A]">
                            {sym.symbol}
                          </span>
                          <span>: {sym.meaning}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {f.note ? <p className="text-xs leading-relaxed text-slate-500">{f.note}</p> : null}
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {/* 6. COMPTES SYSCOHADA + ÉCRITURES + EXEMPLES CONCRETS CHIFFRÉS */}
        {hasAccountsOrEntries || hasWorkedExamples ? (
          <section id="sec-examples" className="scroll-mt-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-slate-900">
                {examplesNum}.{' '}
                {hasAccountsOrEntries
                  ? 'Comptes SYSCOHADA, écritures et exemples chiffrés'
                  : 'Exemples concrets chiffrés et corrigés'}
              </h2>
              {hasAccountsOrEntries ? (
                <button
                  type="button"
                  onClick={onOpenSyscohada}
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-[#0F294A] hover:underline"
                >
                  <BookMarked className="h-3.5 w-3.5" />
                  <span>Ouvrir le plan comptable</span>
                </button>
              ) : null}
            </div>

            {chapter.syscohadaAccounts && chapter.syscohadaAccounts.length > 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2">
                <p className="text-xs font-bold text-slate-600">
                  Comptes SYSCOHADA révisé utilisés dans ce chapitre
                </p>
                <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                  {chapter.syscohadaAccounts.map((acc) => (
                    <p
                      key={acc}
                      className="rounded-lg bg-slate-50 px-3 py-2 font-mono text-[12.5px] leading-snug text-slate-800"
                    >
                      {acc}
                    </p>
                  ))}
                </div>
              </div>
            ) : null}

            {chapter.journalEntries?.map((entry) => {
              const hasDates = entry.rows.some((r) => Boolean(r.date));
              return (
                <div
                  key={entry.title}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
                >
                  <div className="border-b border-slate-200 bg-slate-50 px-4 py-3">
                    <h3 className="text-sm font-bold text-slate-900">{entry.title}</h3>
                    {entry.description ? (
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                        {entry.description}
                      </p>
                    ) : null}
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[460px] border-collapse text-sm">
                      <thead>
                        <tr className="border-b border-slate-200 bg-slate-50/70 text-left text-xs font-semibold text-slate-600">
                          {hasDates ? <th className="px-3 py-2.5">Date</th> : null}
                          <th className="px-3 py-2.5">Compte</th>
                          <th className="px-3 py-2.5">Libellé</th>
                          <th className="px-3 py-2.5 text-right">Débit</th>
                          <th className="px-3 py-2.5 text-right">Crédit</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {entry.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="text-slate-800">
                            {hasDates ? (
                              <td className="whitespace-nowrap px-3 py-2.5 text-xs text-slate-500 tabular-nums">
                                {row.date ?? ''}
                              </td>
                            ) : null}
                            <td className="whitespace-nowrap px-3 py-2.5 font-mono text-xs font-bold text-[#0F294A] tabular-nums">
                              {row.account}
                            </td>
                            <td
                              className={`px-3 py-2.5 text-xs sm:text-sm ${
                                row.credit ? 'pl-6 text-slate-700' : 'text-slate-900'
                              }`}
                            >
                              {row.label}
                            </td>
                            <td className="whitespace-nowrap px-3 py-2.5 text-right font-mono text-xs font-semibold text-slate-900 tabular-nums">
                              {row.debit ?? ''}
                            </td>
                            <td className="whitespace-nowrap px-3 py-2.5 text-right font-mono text-xs font-semibold text-emerald-800 tabular-nums">
                              {row.credit ?? ''}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              );
            })}

            {chapter.workedExamples?.map((ex, idx) => (
              <div
                key={ex.title}
                className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5"
              >
                <div className="space-y-1">
                  <p className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 tabular-nums">
                    <Building2 className="h-4 w-4 text-[#0F294A]" />
                    <span>Exemple corrigé {idx + 1}</span>
                  </p>
                  <h3 className="text-[15px] font-bold text-[#0F294A]">{ex.title}</h3>
                  <p className="whitespace-pre-line text-sm leading-relaxed text-slate-700">
                    {ex.statement}
                  </p>
                </div>
                <ol className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-800">
                  {ex.steps.map((step, sIdx) => (
                    <li key={sIdx} className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-white font-mono text-[11px] font-bold text-[#0F294A] tabular-nums">
                        {sIdx + 1}
                      </span>
                      <span className="whitespace-pre-line leading-relaxed break-words">{step}</span>
                    </li>
                  ))}
                </ol>
                <p className="rounded-xl bg-emerald-50 px-3.5 py-2.5 text-sm font-bold text-emerald-900">
                  Résultat : {ex.result}
                </p>
              </div>
            ))}
          </section>
        ) : null}

        {/* LEGACY SYNTHESIS EXAMPLE (for untouched subjects without workedExamples) */}
        {!hasWorkedExamples ? (
          <section
            id="sec-example-synth"
            className="scroll-mt-6 space-y-3 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
          >
            <div className="space-y-1">
              <p className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                <Building2 className="h-4 w-4 text-[#0F294A]" />
                <span>{exampleSynthNum}. Exemple concret — Entreprise sénégalaise</span>
              </p>
              <h2 className="text-lg font-bold text-slate-900">{chapter.example.title}</h2>
            </div>

            <p className="whitespace-pre-line text-[15px] leading-relaxed text-slate-700">
              {chapter.example.context}
            </p>

            {chapter.example.data && chapter.example.data.length > 0 ? (
              <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-slate-50">
                {chapter.example.data.map((row) => (
                  <div
                    key={row.label}
                    className="flex flex-col gap-0.5 px-4 py-2.5 text-sm sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                  >
                    <span className="text-slate-600">{row.label}</span>
                    <span className="font-mono text-[13px] font-semibold text-slate-900 tabular-nums">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            ) : null}

            {chapter.example.calculation && chapter.example.calculation.length > 0 ? (
              <div className="space-y-1.5 rounded-xl border border-slate-200 bg-[#EEF3F9] p-4">
                {chapter.example.calculation.map((line, cIdx) => (
                  <p
                    key={cIdx}
                    className="font-mono text-[13px] font-medium leading-relaxed text-[#0F294A] tabular-nums"
                  >
                    {line}
                  </p>
                ))}
              </div>
            ) : null}

            <p className="text-sm font-semibold leading-relaxed text-emerald-800">
              Conclusion : {chapter.example.conclusion}
            </p>
          </section>
        ) : null}

        {/* 7. ERREURS FRÉQUENTES DES ÉTUDIANTS */}
        {hasCommonMistakes && chapter.commonMistakes ? (
          <section id="sec-mistakes" className="scroll-mt-6 space-y-3">
            <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
              <AlertTriangle className="h-5 w-5 shrink-0 text-red-700" />
              <span>{mistakesNum}. Erreurs fréquentes et comment les éviter</span>
            </h2>
            <div className="space-y-3">
              {chapter.commonMistakes.map((err, idx) => (
                <div
                  key={idx}
                  className="space-y-2 rounded-2xl border border-red-200 bg-red-50/50 p-4"
                >
                  <p className="text-sm font-bold text-red-900">
                    Erreur : {err.mistake}
                  </p>
                  <p className="text-sm leading-relaxed text-slate-700">
                    <span className="font-semibold text-slate-900">Pourquoi c’est faux : </span>
                    {err.why}
                  </p>
                  <p className="text-sm leading-relaxed text-emerald-900">
                    <span className="font-semibold">Comment l’éviter : </span>
                    {err.tip}
                  </p>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {/* 8. EXERCICE TYPE TD (avec correction cachée) */}
        {hasTdExercise && chapter.tdExercise ? (
          <section
            id="sec-td"
            className="scroll-mt-6 space-y-4 rounded-2xl border border-slate-300 bg-white p-5 sm:p-6"
          >
            <div className="space-y-1">
              <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[#0F294A]">
                <ClipboardList className="h-4 w-4" />
                <span>{tdNum}. Exercice type TD</span>
              </p>
              <h2 className="text-lg font-bold text-slate-900">{chapter.tdExercise.title}</h2>
            </div>

            <p className="whitespace-pre-line text-[15px] leading-relaxed text-slate-700">
              {chapter.tdExercise.scenario}
            </p>

            {chapter.tdExercise.data && chapter.tdExercise.data.length > 0 ? (
              <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-slate-50">
                {chapter.tdExercise.data.map((row) => (
                  <div
                    key={row.label}
                    className="flex flex-col gap-0.5 px-4 py-2.5 text-sm sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                  >
                    <span className="text-slate-600">{row.label}</span>
                    <span className="font-mono text-[13px] font-semibold text-slate-900 tabular-nums">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            ) : null}

            <div className="space-y-2">
              <p className="text-sm font-bold text-slate-900">Travail demandé :</p>
              <ol className="space-y-1.5 text-sm leading-relaxed text-slate-800">
                {chapter.tdExercise.questions.map((q, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#EEF3F9] font-mono text-[11px] font-bold text-[#0F294A] tabular-nums">
                      {idx + 1}
                    </span>
                    <span>{q}</span>
                  </li>
                ))}
              </ol>
            </div>

            <button
              type="button"
              onClick={() => setShowTdCorrection((prev) => !prev)}
              aria-expanded={showTdCorrection}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border-2 border-[#0F294A] bg-white px-5 text-sm font-bold text-[#0F294A] transition-colors hover:bg-[#EEF3F9] active:scale-[0.98] sm:w-auto"
            >
              {showTdCorrection ? (
                <>
                  <ChevronUp className="h-4 w-4" />
                  <span>Masquer la correction</span>
                </>
              ) : (
                <>
                  <ChevronDown className="h-4 w-4" />
                  <span>Voir la correction</span>
                </>
              )}
            </button>

            {showTdCorrection ? (
              <div className="space-y-2.5 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 animate-fade-in">
                <p className="text-xs font-bold uppercase tracking-wide text-emerald-900">
                  Correction détaillée
                </p>
                {chapter.tdExercise.correction.map((line, idx) => (
                  <p
                    key={idx}
                    className="whitespace-pre-line text-sm leading-relaxed text-slate-800"
                  >
                    {line}
                  </p>
                ))}
              </div>
            ) : null}
          </section>
        ) : null}

        {/* 9. À RETENIR (8 points max) */}
        <section
          id="sec-takeaways"
          className="scroll-mt-6 space-y-3 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 sm:p-6"
        >
          <h2 className="flex items-center gap-2 text-lg font-bold text-emerald-950">
            <Lightbulb className="h-5 w-5 shrink-0 text-emerald-700" />
            <span>{takeawaysNum}. À retenir</span>
          </h2>
          <ul className="space-y-2.5 text-sm leading-relaxed text-slate-800">
            {chapter.takeaways.slice(0, 8).map((point, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" strokeWidth={2.5} />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 10. ACTIONS : Tester ce chapitre + Marquer comme lu */}
        <section
          id="sec-quiz"
          className="scroll-mt-6 flex flex-col gap-3 sm:flex-row"
        >
          <button
            type="button"
            onClick={() => onStartChapterQuiz(chapter)}
            className="inline-flex min-h-[54px] flex-1 items-center justify-center gap-2.5 rounded-xl bg-[#0F294A] px-6 text-[15px] font-bold text-white transition-transform hover:bg-[#163A66] active:scale-[0.98]"
          >
            <Play className="h-4 w-4 fill-current" />
            <span>
              Tester ce chapitre ({quizCount} question{quizCount > 1 ? 's' : ''})
            </span>
          </button>

          <button
            type="button"
            onClick={() => onToggleChapterRead(chapter.id)}
            className={`inline-flex min-h-[54px] flex-1 items-center justify-center gap-2 rounded-xl border-2 px-6 text-[15px] font-bold transition-colors active:scale-[0.98] ${
              isRead
                ? 'border-emerald-600 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                : 'border-slate-300 bg-white text-slate-900 hover:border-emerald-600 hover:bg-emerald-50/40'
            }`}
          >
            <CheckCircle2 className={`h-5 w-5 ${isRead ? 'text-emerald-700' : 'text-slate-400'}`} />
            <span>{isRead ? 'Chapitre lu' : 'Marquer comme lu'}</span>
          </button>
        </section>

        {/* Prev / Next Chapter Navigation */}
        <nav
          aria-label="Navigation entre chapitres"
          className="flex flex-col gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between"
        >
          {prevChapter ? (
            <button
              type="button"
              onClick={() => onSelectChapter(prevChapter.id)}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-left text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" />
              <span className="truncate">
                Ch. {prevChapter.order} : {prevChapter.title}
              </span>
            </button>
          ) : (
            <div />
          )}

          {nextChapter ? (
            <button
              type="button"
              onClick={() => onSelectChapter(nextChapter.id)}
              className="inline-flex min-h-[48px] items-center justify-end gap-2 rounded-xl border border-slate-200 bg-white px-4 text-right text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              <span className="truncate">
                Ch. {nextChapter.order} : {nextChapter.title}
              </span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </button>
          ) : null}
        </nav>
      </article>
    );
  }

  // -------------------------------------------------------------------------
  // 2. SUBJECT CHAPTER LIST VIEW
  // -------------------------------------------------------------------------
  if (selectedSubjectId) {
    const subject = SUBJECT_MAP[selectedSubjectId];
    const chapters = getChaptersBySubject(selectedSubjectId);
    const readCount = getReadCountForSubject(progress.readChapters, selectedSubjectId);

    if (!subject) return null;

    const renderChapterRow = (chapter: CourseChapter) => {
      const isRead = readSet.has(chapter.id);
      return (
        <button
          key={chapter.id}
          type="button"
          onClick={() => onSelectChapter(chapter.id)}
          className={`group flex min-h-[76px] w-full items-center gap-4 rounded-2xl border bg-white p-4 text-left transition-all duration-150 hover:shadow-xs active:scale-[0.99] ${
            isRead
              ? 'border-emerald-200 hover:border-emerald-300'
              : 'border-slate-200 hover:border-[#0F294A]/40'
          }`}
        >
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-mono text-sm font-bold ${
              isRead ? 'bg-emerald-600 text-white' : 'bg-[#EEF3F9] text-[#0F294A]'
            }`}
          >
            {isRead ? (
              <Check className="h-5 w-5" strokeWidth={2.8} aria-label="Chapitre lu" />
            ) : (
              chapter.order
            )}
          </div>

          <div className="min-w-0 flex-1 space-y-0.5">
            <p className="text-[15px] font-bold leading-snug text-slate-900">
              {chapter.order}. {chapter.title}
            </p>
            <p className="text-xs text-slate-500 tabular-nums">
              {chapter.readTimeMinutes} min de lecture
              <span aria-hidden="true"> · </span>
              Mini-quiz de {chapter.quizQuestions.length} questions
              {isRead ? (
                <>
                  <span aria-hidden="true"> · </span>
                  <span className="font-semibold text-emerald-700">Lu</span>
                </>
              ) : null}
            </p>
          </div>

          <ChevronRight className="h-5 w-5 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-slate-700" />
        </button>
      );
    };

    return (
      <div className="mx-auto max-w-3xl space-y-5 animate-fade-in">
        <button
          type="button"
          onClick={() => onSelectSubject(null)}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl px-2 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-200/70 hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Tous les cours</span>
        </button>

        <header className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3.5">
            <div
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${subject.softBg} ${subject.textColor}`}
            >
              <SubjectIcon name={subject.icon} className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">{subject.name}</h1>
              <p className="mt-0.5 text-sm text-slate-600 tabular-nums">
                {readCount} / {chapters.length} chapitres lus
              </p>
            </div>
          </div>

          <div className="w-full sm:w-44">
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-emerald-600 transition-all duration-500"
                style={{ width: `${(readCount / chapters.length) * 100}%` }}
              />
            </div>
          </div>
        </header>

        {selectedSubjectId === 'comptabilite' ? (
          <button
            type="button"
            onClick={onOpenSyscohada}
            className="flex min-h-[68px] w-full items-center justify-between gap-4 rounded-2xl bg-[#0F294A] p-4 text-left text-white transition-colors hover:bg-[#163A66] active:scale-[0.99]"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white">
                <BookMarked className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[15px] font-bold">Référentiel SYSCOHADA révisé</p>
                <p className="text-xs text-blue-100">
                  Plan comptable classes 1–9, recherche hors ligne, états financiers & principes
                </p>
              </div>
            </div>
            <ChevronRight className="h-5 w-5 shrink-0 text-blue-200" />
          </button>
        ) : null}

        {selectedSubjectId === 'comptabilite' ? (
          <div className="space-y-6">
            {([1, 2] as const).map((sem) => {
              const semChapters = chapters.filter((c) => c.semester === sem);
              if (semChapters.length === 0) return null;
              return (
                <section key={sem} className="space-y-3">
                  <h2 className="text-base font-bold text-[#0F294A]">
                    Semestre {sem}
                    <span className="ml-2 text-xs font-medium text-slate-500 tabular-nums">
                      ({sem === 1 ? 'Ch. 1–5' : 'Ch. 6–12'})
                    </span>
                  </h2>
                  <div className="space-y-3">{semChapters.map(renderChapterRow)}</div>
                </section>
              );
            })}
          </div>
        ) : (
          <div className="space-y-3">{chapters.map(renderChapterRow)}</div>
        )}
      </div>
    );
  }

  // -------------------------------------------------------------------------
  // 1. COURSES DIRECTORY
  // -------------------------------------------------------------------------
  const totalRead = progress.readChapters.length;
  const overallPct = Math.round((totalRead / TOTAL_CHAPTERS_COUNT) * 100);

  return (
    <div className="space-y-6 animate-fade-in">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Cours complets
          </h1>
          <p className="text-[15px] text-slate-600">
            {TOTAL_CHAPTERS_COUNT} chapitres détaillés niveau DUT1 avec exemples sénégalais, exercices TD corrigés et mini-quiz.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 tabular-nums">
          {totalRead} / {TOTAL_CHAPTERS_COUNT} lus ({overallPct}%)
        </div>
      </header>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {SUBJECTS.map((subject) => {
          const readCount = getReadCountForSubject(progress.readChapters, subject.id);
          const chaptersCount = getChaptersBySubject(subject.id).length;
          const pct = chaptersCount > 0 ? Math.round((readCount / chaptersCount) * 100) : 0;
          const allDone = readCount === chaptersCount && chaptersCount > 0;

          return (
            <button
              key={subject.id}
              type="button"
              onClick={() => onSelectSubject(subject.id)}
              className="group flex min-h-[120px] flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 text-left transition-all duration-150 hover:border-slate-300 hover:shadow-xs active:scale-[0.99]"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${subject.softBg} ${subject.textColor}`}
                  >
                    <SubjectIcon name={subject.icon} className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-[15px] font-bold leading-snug text-slate-900">
                      {subject.name}
                    </h2>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
                      {subject.subtitle}
                    </p>
                  </div>
                </div>
                <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-slate-700" />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="text-slate-500 tabular-nums">
                    {readCount} / {chaptersCount} chapitres lus
                  </span>
                  {allDone ? (
                    <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>Terminé</span>
                    </span>
                  ) : (
                    <span className="font-semibold text-slate-700 tabular-nums">{pct}%</span>
                  )}
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${pct}%`,
                      backgroundColor: allDone ? '#059669' : '#0F294A'
                    }}
                  />
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
