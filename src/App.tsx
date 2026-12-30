/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import {
  BarChart3,
  BookOpen,
  GraduationCap,
  HelpCircle,
  Home,
  LayoutGrid
} from 'lucide-react';
import {
  ActiveQuizState,
  CourseChapter,
  ProgressData,
  SubjectId,
  TabId
} from './types';
import { SUBJECT_MAP } from './data/subjects';
import { buildDailyQuiz, buildSubjectQuiz, shuffleArray } from './data/questions';
import { getChapterById } from './data/courses';
import {
  clearProgress,
  loadProgress,
  recordExerciseCompleted,
  recordQuizResult,
  toggleChapterRead
} from './utils/storage';
import { HomeView } from './components/HomeView';
import { CoursesView } from './components/CoursesView';
import { SubjectsView } from './components/SubjectsView';
import { SubjectDetailView } from './components/SubjectDetailView';
import { ExercisesView } from './components/ExercisesView';
import { QuizView } from './components/QuizView';
import { ProgressView } from './components/ProgressView';
import { SyscohadaView } from './components/SyscohadaView';
import { PWAInstallButton } from './components/PWAInstallButton';

const NAV_ITEMS: { id: TabId; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Accueil', icon: Home },
  { id: 'courses', label: 'Cours', icon: BookOpen },
  { id: 'subjects', label: 'Matières', icon: LayoutGrid },
  { id: 'quiz', label: 'Quiz', icon: HelpCircle },
  { id: 'progress', label: 'Progrès', icon: BarChart3 }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [selectedSubjectId, setSelectedSubjectId] = useState<SubjectId | null>(null);
  const [showExercises, setShowExercises] = useState(false);

  // Courses navigation state
  const [courseSubjectId, setCourseSubjectId] = useState<SubjectId | null>(null);
  const [courseChapterId, setCourseChapterId] = useState<string | null>(null);
  const [syscohadaBackTarget, setSyscohadaBackTarget] = useState<'home' | 'courses' | 'subjects'>('home');

  const [activeQuiz, setActiveQuiz] = useState<ActiveQuizState | null>(null);
  const [progress, setProgress] = useState<ProgressData>(() => loadProgress());

  // Scroll smoothly to top on major view switches
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [
    activeTab,
    selectedSubjectId,
    showExercises,
    courseSubjectId,
    courseChapterId,
    activeQuiz?.isFinished
  ]);

  const handleSelectTab = (tab: TabId) => {
    setActiveTab(tab);
    if (tab !== 'subjects') {
      setShowExercises(false);
    }
    if (tab === 'subjects') {
      setSelectedSubjectId(null);
      setShowExercises(false);
    }
    if (tab === 'courses') {
      setCourseSubjectId(null);
      setCourseChapterId(null);
    }
  };

  const handleOpenSubject = (subjectId: SubjectId) => {
    setSelectedSubjectId(subjectId);
    setShowExercises(false);
    setActiveTab('subjects');
  };

  const handleOpenExercises = (subjectId: SubjectId) => {
    setSelectedSubjectId(subjectId);
    setShowExercises(true);
    setActiveTab('subjects');
  };

  const handleOpenChapter = (chapterId: string) => {
    const ch = getChapterById(chapterId);
    if (!ch) return;
    setCourseSubjectId(ch.subjectId);
    setCourseChapterId(ch.id);
    setActiveTab('courses');
  };

  const handleOpenSyscohada = (from: 'home' | 'courses' | 'subjects') => {
    setSyscohadaBackTarget(from);
    setActiveTab('syscohada');
  };

  const handleToggleChapterRead = (chapterId: string) => {
    setProgress((prev) => toggleChapterRead(prev, chapterId));
  };

  const handleStartDailyQuiz = () => {
    const questions = buildDailyQuiz(10);
    setActiveQuiz({
      mode: 'daily',
      title: 'Quiz du jour',
      subjectId: null,
      chapterId: null,
      questions,
      currentIndex: 0,
      answers: new Array(questions.length).fill(null),
      isFinished: false
    });
    setActiveTab('quiz');
  };

  const handleStartSubjectQuiz = (subjectId: SubjectId) => {
    const subject = SUBJECT_MAP[subjectId];
    if (!subject) return;
    const questions = buildSubjectQuiz(subjectId, 10);
    setActiveQuiz({
      mode: 'subject',
      title: subject.shortName,
      subjectId,
      chapterId: null,
      questions,
      currentIndex: 0,
      answers: new Array(questions.length).fill(null),
      isFinished: false
    });
    setActiveTab('quiz');
  };

  const handleStartChapterQuiz = (chapter: CourseChapter) => {
    const targetCount = Math.min(10, chapter.quizQuestions.length);
    const questions = shuffleArray(chapter.quizQuestions).slice(0, targetCount);
    setActiveQuiz({
      mode: 'chapter',
      title: `Ch. ${chapter.order} · ${chapter.title}`,
      subjectId: chapter.subjectId,
      chapterId: chapter.id,
      questions,
      currentIndex: 0,
      answers: new Array(questions.length).fill(null),
      isFinished: false
    });
    setActiveTab('quiz');
  };

  const handleAnswerQuestion = (optionIndex: number) => {
    setActiveQuiz((prev) => {
      if (!prev || prev.isFinished) return prev;
      if (prev.answers[prev.currentIndex] !== null) return prev;
      const nextAnswers = [...prev.answers];
      nextAnswers[prev.currentIndex] = optionIndex;
      return { ...prev, answers: nextAnswers };
    });
  };

  const handleNextQuestion = () => {
    if (!activeQuiz) return;
    const isLast = activeQuiz.currentIndex + 1 >= activeQuiz.questions.length;
    if (!isLast) {
      setActiveQuiz((prev) =>
        prev ? { ...prev, currentIndex: prev.currentIndex + 1 } : null
      );
      return;
    }

    const label =
      activeQuiz.mode === 'chapter'
        ? activeQuiz.title
        : activeQuiz.subjectId
        ? SUBJECT_MAP[activeQuiz.subjectId]?.name ?? 'Matière'
        : 'Quiz du jour';

    setProgress((prev) =>
      recordQuizResult(
        prev,
        activeQuiz.mode,
        activeQuiz.subjectId,
        label,
        activeQuiz.questions,
        activeQuiz.answers,
        activeQuiz.chapterId
      )
    );
    setActiveQuiz((prev) => (prev ? { ...prev, isFinished: true } : null));
  };

  const handleRestartQuiz = () => {
    if (!activeQuiz) return;
    if (activeQuiz.mode === 'daily') {
      handleStartDailyQuiz();
    } else if (activeQuiz.mode === 'chapter' && activeQuiz.chapterId) {
      const ch = getChapterById(activeQuiz.chapterId);
      if (ch) handleStartChapterQuiz(ch);
    } else if (activeQuiz.subjectId) {
      handleStartSubjectQuiz(activeQuiz.subjectId);
    }
  };

  const handleExitQuiz = () => {
    setActiveQuiz(null);
  };

  const handleExerciseSolved = (exerciseId: string) => {
    setProgress((prev) => recordExerciseCompleted(prev, exerciseId));
  };

  const handleResetProgress = () => {
    setProgress(clearProgress());
  };

  const selectedSubject = selectedSubjectId ? SUBJECT_MAP[selectedSubjectId] : null;

  return (
    <div className="min-h-screen bg-[#F4F6FA] text-slate-900 lg:flex">
      {/* Desktop Left Sidebar Navigation */}
      <aside className="hidden lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-64 lg:shrink-0 lg:flex-col lg:justify-between lg:border-r lg:border-slate-200 lg:bg-white lg:p-5">
        <div className="space-y-8">
          <button
            type="button"
            onClick={() => handleSelectTab('home')}
            className="flex items-center gap-3 text-left"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F294A] text-white">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <span className="block font-display text-lg font-bold leading-none text-[#0F294A]">
                Gestion Réussite
              </span>
              <span className="mt-1 block text-xs font-medium text-slate-500">
                DUT1 Gestion
              </span>
            </div>
          </button>

          <nav className="space-y-1" aria-label="Navigation principale">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive =
                activeTab === item.id ||
                (activeTab === 'syscohada' && syscohadaBackTarget === item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectTab(item.id)}
                  className={`flex min-h-[46px] w-full items-center gap-3 rounded-xl px-3.5 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#0F294A] text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <Icon className="h-5 w-5 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="space-y-3">
          <PWAInstallButton variant="sidebar" />
          <p className="px-2 text-xs leading-relaxed text-slate-500">
            Sauvegarde locale automatique · Aucun compte requis
          </p>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex min-h-screen flex-1 flex-col">
        {/* Compact Mobile Top Header (non-sticky for maximum reading area) */}
        <header className="flex h-13 items-center justify-between border-b border-slate-200 bg-white px-4 lg:hidden">
          <button
            type="button"
            onClick={() => handleSelectTab('home')}
            className="flex items-center gap-2.5"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0F294A] text-white">
              <GraduationCap className="h-4 w-4" />
            </span>
            <span className="font-display text-base font-bold tracking-tight text-[#0F294A] whitespace-nowrap">
              Gestion Réussite
            </span>
          </button>
          <span className="text-xs font-medium text-slate-500 whitespace-nowrap">
            DUT1 Gestion
          </span>
        </header>
        <PWAInstallButton variant="mobile-bar" />

        {/* Scrollable Content */}
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-[168px] pt-5 sm:px-6 lg:px-10 lg:pb-12 lg:pt-8">
          {activeTab === 'home' ? (
            <HomeView
              progress={progress}
              onStartDailyQuiz={handleStartDailyQuiz}
              onOpenSubject={handleOpenSubject}
              onOpenExercises={handleOpenExercises}
              onOpenSyscohada={() => handleOpenSyscohada('home')}
              onGoToCourses={() => handleSelectTab('courses')}
              onGoToSubjects={() => handleSelectTab('subjects')}
              onGoToProgress={() => handleSelectTab('progress')}
            />
          ) : null}

          {activeTab === 'courses' ? (
            <CoursesView
              progress={progress}
              selectedSubjectId={courseSubjectId}
              selectedChapterId={courseChapterId}
              onSelectSubject={(id) => {
                setCourseSubjectId(id);
                setCourseChapterId(null);
              }}
              onSelectChapter={setCourseChapterId}
              onToggleChapterRead={handleToggleChapterRead}
              onStartChapterQuiz={handleStartChapterQuiz}
              onOpenSyscohada={() => handleOpenSyscohada('courses')}
            />
          ) : null}

          {activeTab === 'subjects' && !selectedSubject ? (
            <SubjectsView
              progress={progress}
              onSelectSubject={(id) => {
                setSelectedSubjectId(id);
                setShowExercises(false);
              }}
            />
          ) : null}

          {activeTab === 'subjects' && selectedSubject && !showExercises ? (
            <SubjectDetailView
              subject={selectedSubject}
              progress={progress}
              onBack={() => setSelectedSubjectId(null)}
              onStartQuiz={() => handleStartSubjectQuiz(selectedSubject.id)}
              onOpenExercises={() => setShowExercises(true)}
              onOpenSyscohada={() => handleOpenSyscohada('subjects')}
            />
          ) : null}

          {activeTab === 'subjects' && selectedSubject && showExercises ? (
            <ExercisesView
              subject={selectedSubject}
              progress={progress}
              onBack={() => setShowExercises(false)}
              onExerciseSolved={handleExerciseSolved}
            />
          ) : null}

          {activeTab === 'syscohada' ? (
            <SyscohadaView
              onBack={() => setActiveTab(syscohadaBackTarget)}
              backLabel={
                syscohadaBackTarget === 'courses'
                  ? 'Retour aux cours'
                  : syscohadaBackTarget === 'subjects'
                  ? 'Retour à Comptabilité'
                  : 'Retour à l’accueil'
              }
            />
          ) : null}

          {activeTab === 'quiz' ? (
            <QuizView
              progress={progress}
              activeQuiz={activeQuiz}
              onStartDailyQuiz={handleStartDailyQuiz}
              onStartSubjectQuiz={handleStartSubjectQuiz}
              onAnswerQuestion={handleAnswerQuestion}
              onNextQuestion={handleNextQuestion}
              onRestartQuiz={handleRestartQuiz}
              onExitQuiz={handleExitQuiz}
              onGoToProgress={() => handleSelectTab('progress')}
              onOpenSubject={handleOpenSubject}
              onOpenChapter={handleOpenChapter}
            />
          ) : null}

          {activeTab === 'progress' ? (
            <ProgressView
              progress={progress}
              onOpenSubject={handleOpenSubject}
              onStartDailyQuiz={handleStartDailyQuiz}
              onResetProgress={handleResetProgress}
            />
          ) : null}
        </main>
      </div>

      {/* Floating Mobile Bottom Navigation Bar (5 tabs, positioned 76px above bottom to clear host badge) */}
      <nav
        aria-label="Navigation mobile"
        className="fixed bottom-[76px] left-[12px] right-[12px] z-40 rounded-2xl border border-slate-200 bg-white/95 shadow-lg shadow-slate-900/10 backdrop-blur-md lg:hidden"
      >
        <div className="grid h-16 grid-cols-5 items-center px-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive =
              activeTab === item.id ||
              (activeTab === 'syscohada' && syscohadaBackTarget === item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectTab(item.id)}
                className={`flex min-h-[56px] min-w-0 flex-col items-center justify-center gap-1 rounded-xl transition-colors ${
                  isActive ? 'text-[#0F294A]' : 'text-slate-500 hover:text-slate-800'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                <Icon className="h-[21px] w-[21px] shrink-0" strokeWidth={isActive ? 2.4 : 1.9} />
                <span
                  className={`text-[10.5px] leading-none whitespace-nowrap ${
                    isActive ? 'font-bold' : 'font-medium'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
