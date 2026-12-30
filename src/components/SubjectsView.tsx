import { useMemo, useState } from 'react';
import { Calculator, ChevronRight, Search, X } from 'lucide-react';
import { ProgressData, SubjectId } from '../types';
import { SUBJECTS } from '../data/subjects';
import { getSubjectAverage } from '../utils/storage';
import { getQuestionsBySubject } from '../data/questions';
import { SubjectIcon } from './SubjectIcon';

interface SubjectsViewProps {
  progress: ProgressData;
  onSelectSubject: (subjectId: SubjectId) => void;
}

type FilterMode = 'all' | 'calc';

export function SubjectsView({ progress, onSelectSubject }: SubjectsViewProps) {
  const [filter, setFilter] = useState<FilterMode>('all');
  const [query, setQuery] = useState('');
  const calcCount = useMemo(() => SUBJECTS.filter((s) => s.hasCalculations).length, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SUBJECTS.filter((s) => {
      if (filter === 'calc' && !s.hasCalculations) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.subtitle.toLowerCase().includes(q) ||
        s.shortName.toLowerCase().includes(q)
      );
    });
  }, [filter, query]);

  return (
    <div className="space-y-5 animate-fade-in">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Les {SUBJECTS.length} matières
        </h1>
        <p className="text-[15px] text-slate-600">
          Ouvre une matière pour lire sa fiche clé, faire un quiz ou t’entraîner aux calculs.
        </p>
      </header>

      {/* Search + Segmented Filter */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-sm">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher une matière..."
            className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F294A] focus:outline-none focus:ring-2 focus:ring-[#0F294A]/15"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Effacer la recherche"
              className="absolute right-1.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-4 w-4" />
            </button>
          ) : null}
        </div>

        <div className="inline-flex rounded-xl bg-slate-200/70 p-1">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`min-h-[38px] flex-1 whitespace-nowrap rounded-lg px-4 text-xs font-semibold transition-colors sm:flex-initial ${
              filter === 'all'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Toutes ({SUBJECTS.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter('calc')}
            className={`min-h-[38px] flex-1 whitespace-nowrap rounded-lg px-4 text-xs font-semibold transition-colors sm:flex-initial ${
              filter === 'calc'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Avec calculs ({calcCount})
          </button>
        </div>
      </div>

      {/* Subject Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
          <p className="text-sm font-semibold text-slate-900">Aucune matière trouvée</p>
          <p className="mt-1 text-sm text-slate-500">Essaie un autre mot-clé ou affiche toutes les matières.</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setFilter('all');
            }}
            className="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#0F294A] px-5 text-sm font-semibold text-white"
          >
            Tout afficher
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((subject) => {
            const avg = getSubjectAverage(progress, subject.id);
            const qCount = getQuestionsBySubject(subject.id).length;

            return (
              <button
                key={subject.id}
                type="button"
                onClick={() => onSelectSubject(subject.id)}
                className="group flex min-h-[116px] flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 text-left transition-all duration-150 hover:border-slate-300 hover:shadow-xs active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F294A]"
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

                {/* Progress + quiet unboxed metadata */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="flex items-center gap-1.5">
                      <span>{subject.concepts.length} notions</span>
                      <span aria-hidden="true">·</span>
                      <span>{qCount} questions</span>
                      {subject.hasCalculations ? (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 text-slate-700">
                            <Calculator className="h-3 w-3" aria-hidden="true" />
                            <span>Calculs</span>
                          </span>
                        </>
                      ) : null}
                    </span>
                    <span
                      className={`font-semibold tabular-nums ${
                        avg === null
                          ? 'text-slate-400'
                          : avg >= 70
                          ? 'text-emerald-700'
                          : avg >= 50
                          ? 'text-slate-800'
                          : 'text-red-700'
                      }`}
                    >
                      {avg === null ? '—' : `${avg}%`}
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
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
                            ? subject.accentHex
                            : '#B91C1C'
                      }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
