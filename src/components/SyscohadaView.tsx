import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookMarked,
  FileSpreadsheet,
  Search,
  ShieldCheck,
  X
} from 'lucide-react';
import {
  ACCOUNTING_PRINCIPLES,
  FINANCIAL_STATEMENTS_DATA,
  SYSCOHADA_ACCOUNTS,
  SYSCOHADA_CLASSES
} from '../data/syscohada';

interface SyscohadaViewProps {
  onBack: () => void;
  backLabel?: string;
}

type SyscohadaTab = 'plan' | 'etats' | 'principes';

function normalizeSearch(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export function SyscohadaView({
  onBack,
  backLabel = 'Retour'
}: SyscohadaViewProps) {
  const [subTab, setSubTab] = useState<SyscohadaTab>('plan');
  const [query, setQuery] = useState('');
  const [selectedClass, setSelectedClass] = useState<number | 'all'>('all');
  const [onlyImportant, setOnlyImportant] = useState(false);

  const filteredAccounts = useMemo(() => {
    const q = normalizeSearch(query);
    return SYSCOHADA_ACCOUNTS.filter((acc) => {
      if (selectedClass !== 'all' && acc.classNum !== selectedClass) return false;
      if (onlyImportant && !acc.important) return false;
      if (!q) return true;
      const haystack = normalizeSearch(
        `${acc.code} ${acc.label} ${acc.keywords ?? ''} ${acc.exampleEntry ?? ''}`
      );
      return haystack.includes(q);
    });
  }, [query, selectedClass, onlyImportant]);

  const activeClassInfo =
    selectedClass === 'all'
      ? null
      : SYSCOHADA_CLASSES.find((c) => c.num === selectedClass) ?? null;

  return (
    <div className="mx-auto max-w-4xl space-y-6 animate-fade-in">
      {/* Back button */}
      <button
        type="button"
        onClick={onBack}
        className="inline-flex min-h-[44px] items-center gap-2 rounded-xl px-2 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-200/70 hover:text-slate-900"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>{backLabel}</span>
      </button>

      {/* Header */}
      <header className="space-y-2 rounded-2xl bg-[#0F294A] p-5 text-white sm:p-6">
        <p className="text-xs font-medium text-blue-200">
          Référentiel OHADA · Accessible hors ligne
        </p>
        <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
          SYSCOHADA révisé
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-blue-100 sm:text-[15px]">
          Plan comptable des classes 1 à 9, recherche rapide par numéro ou mot-clé, états financiers en FCFA et principes comptables expliqués simplement.
        </p>
      </header>

      {/* Segmented tabs */}
      <div
        role="tablist"
        aria-label="Sections SYSCOHADA révisé"
        className="grid grid-cols-3 gap-1 rounded-xl bg-slate-200/75 p-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected={subTab === 'plan'}
          onClick={() => setSubTab('plan')}
          className={`flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg px-2 text-xs font-semibold transition-colors sm:text-sm ${
            subTab === 'plan'
              ? 'bg-white text-[#0F294A] shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <BookMarked className="h-4 w-4 shrink-0" />
          <span className="truncate">Plan comptable</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={subTab === 'etats'}
          onClick={() => setSubTab('etats')}
          className={`flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg px-2 text-xs font-semibold transition-colors sm:text-sm ${
            subTab === 'etats'
              ? 'bg-white text-[#0F294A] shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <FileSpreadsheet className="h-4 w-4 shrink-0" />
          <span className="truncate">États financiers</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={subTab === 'principes'}
          onClick={() => setSubTab('principes')}
          className={`flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg px-2 text-xs font-semibold transition-colors sm:text-sm ${
            subTab === 'principes'
              ? 'bg-white text-[#0F294A] shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <ShieldCheck className="h-4 w-4 shrink-0" />
          <span className="truncate">Principes</span>
        </button>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* TAB 1: PLAN COMPTABLE (Classes 1 à 9 + recherche hors ligne)       */}
      {/* ------------------------------------------------------------------ */}
      {subTab === 'plan' ? (
        <section className="space-y-4">
          {/* Search & essentials toggle */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Chercher un numéro (ex. 521, 701) ou un mot (TVA, Wave, client...)"
                className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F294A] focus:outline-none focus:ring-2 focus:ring-[#0F294A]/15"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Effacer la recherche"
                  className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                >
                  <X className="h-4 w-4" />
                </button>
              ) : null}
            </div>

            <button
              type="button"
              onClick={() => setOnlyImportant((prev) => !prev)}
              className={`inline-flex min-h-[48px] shrink-0 items-center justify-center rounded-xl border px-4 text-xs font-semibold transition-colors sm:text-sm ${
                onlyImportant
                  ? 'border-[#0F294A] bg-[#0F294A] text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              Essentiels DUT1
            </button>
          </div>

          {/* Class filter row */}
          <div className="flex gap-1.5 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setSelectedClass('all')}
              className={`min-h-[40px] shrink-0 rounded-lg border px-3.5 text-xs font-semibold transition-colors ${
                selectedClass === 'all'
                  ? 'border-[#0F294A] bg-[#0F294A] text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              Toutes (1–9)
            </button>
            {SYSCOHADA_CLASSES.map((cls) => (
              <button
                key={cls.num}
                type="button"
                onClick={() => setSelectedClass(cls.num)}
                className={`min-h-[40px] shrink-0 rounded-lg border px-3 text-xs font-semibold transition-colors tabular-nums ${
                  selectedClass === cls.num
                    ? 'border-[#0F294A] bg-[#0F294A] text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                Cl. {cls.num}
              </button>
            ))}
          </div>

          {/* Selected class overview */}
          {activeClassInfo ? (
            <div className="rounded-2xl border border-blue-200 bg-[#EEF3F9] p-4 space-y-1">
              <p className="text-xs font-semibold text-[#0F294A] tabular-nums">
                Classe {activeClassInfo.num} · {activeClassInfo.shortTitle}
              </p>
              <h2 className="text-base font-bold text-slate-900">{activeClassInfo.title}</h2>
              <p className="text-sm text-slate-700">{activeClassInfo.description}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {SYSCOHADA_CLASSES.map((cls) => (
                <button
                  key={cls.num}
                  type="button"
                  onClick={() => setSelectedClass(cls.num)}
                  className="flex min-h-[56px] items-center gap-3 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-left transition-colors hover:border-[#0F294A]/40 hover:bg-slate-50"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EEF3F9] font-mono text-sm font-bold text-[#0F294A] tabular-nums">
                    {cls.num}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-slate-900">
                      {cls.shortTitle}
                    </p>
                    <p className="truncate text-[11px] text-slate-500">
                      Voir les comptes
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* Result count */}
          <p className="text-xs font-semibold text-slate-500 tabular-nums">
            {filteredAccounts.length} compte{filteredAccounts.length > 1 ? 's' : ''} affiché{filteredAccounts.length > 1 ? 's' : ''}
          </p>

          {/* Accounts list */}
          {filteredAccounts.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
              <p className="text-sm font-semibold text-slate-900">Aucun compte trouvé</p>
              <p className="mt-1 text-sm text-slate-500">
                Essaie un autre code (ex. 411, 521, 601) ou réinitialise les filtres.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSelectedClass('all');
                  setOnlyImportant(false);
                }}
                className="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#0F294A] px-5 text-sm font-semibold text-white"
              >
                Réinitialiser
              </button>
            </div>
          ) : (
            <div className="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white">
              {filteredAccounts.map((acc) => (
                <div key={acc.code} className="space-y-1.5 p-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <div className="flex min-w-0 items-baseline gap-2.5">
                      <span className="shrink-0 font-mono text-[15px] font-bold text-[#0F294A] tabular-nums">
                        {acc.code}
                      </span>
                      <span className="text-[15px] font-semibold text-slate-900">
                        {acc.label}
                      </span>
                    </div>
                    <p className="shrink-0 text-xs text-slate-500 tabular-nums">
                      Classe {acc.classNum}
                      <span aria-hidden="true"> · </span>
                      Solde{' '}
                      <span
                        className={`font-semibold ${
                          acc.normalBalance === 'Débiteur'
                            ? 'text-slate-800'
                            : acc.normalBalance === 'Créditeur'
                            ? 'text-emerald-700'
                            : 'text-amber-700'
                        }`}
                      >
                        {acc.normalBalance.toLowerCase()}
                      </span>
                    </p>
                  </div>
                  {acc.exampleEntry ? (
                    <p className="rounded-lg bg-slate-50 px-3 py-2 text-xs leading-relaxed text-slate-700">
                      <span className="font-semibold text-slate-900">Exemple : </span>
                      {acc.exampleEntry}
                    </p>
                  ) : null}
                </div>
              ))}
            </div>
          )}
        </section>
      ) : null}

      {/* ------------------------------------------------------------------ */}
      {/* TAB 2: ÉTATS FINANCIERS (Bilan, Résultat, TFT, Notes annexes)      */}
      {/* ------------------------------------------------------------------ */}
      {subTab === 'etats' ? (
        <section className="space-y-6">
          {/* Bilan */}
          <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="space-y-1">
              <h2 className="text-lg font-bold text-slate-900">
                1. {FINANCIAL_STATEMENTS_DATA.bilan.title}
              </h2>
              <p className="text-sm text-slate-600">{FINANCIAL_STATEMENTS_DATA.bilan.note}</p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {/* Actif */}
              <div className="overflow-hidden rounded-xl border border-slate-200">
                <div className="bg-[#0F294A] px-4 py-2.5 text-xs font-bold text-white">
                  {FINANCIAL_STATEMENTS_DATA.bilan.leftTitle}
                </div>
                <div className="divide-y divide-slate-200 bg-white">
                  {FINANCIAL_STATEMENTS_DATA.bilan.leftRows.map((row) => (
                    <div
                      key={row.label}
                      className="flex items-start justify-between gap-3 px-4 py-2.5 text-sm"
                    >
                      <span className="text-slate-700">{row.label}</span>
                      <span className="shrink-0 font-mono text-xs font-semibold text-slate-900 tabular-nums">
                        {row.value}
                      </span>
                    </div>
                  ))}
                  <div className="flex items-center justify-between gap-3 bg-[#EEF3F9] px-4 py-3 text-sm font-bold text-[#0F294A]">
                    <span>Total Actif</span>
                    <span className="font-mono text-xs tabular-nums">
                      {FINANCIAL_STATEMENTS_DATA.bilan.leftTotal}
                    </span>
                  </div>
                </div>
              </div>

              {/* Passif */}
              <div className="overflow-hidden rounded-xl border border-slate-200">
                <div className="bg-[#0F294A] px-4 py-2.5 text-xs font-bold text-white">
                  {FINANCIAL_STATEMENTS_DATA.bilan.rightTitle}
                </div>
                <div className="divide-y divide-slate-200 bg-white">
                  {FINANCIAL_STATEMENTS_DATA.bilan.rightRows.map((row) => (
                    <div
                      key={row.label}
                      className="flex items-start justify-between gap-3 px-4 py-2.5 text-sm"
                    >
                      <span className="text-slate-700">{row.label}</span>
                      <span className="shrink-0 font-mono text-xs font-semibold text-slate-900 tabular-nums">
                        {row.value}
                      </span>
                    </div>
                  ))}
                  <div className="flex items-center justify-between gap-3 bg-[#EEF3F9] px-4 py-3 text-sm font-bold text-[#0F294A]">
                    <span>Total Passif</span>
                    <span className="font-mono text-xs tabular-nums">
                      {FINANCIAL_STATEMENTS_DATA.bilan.rightTotal}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Compte de résultat */}
          <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="space-y-1">
              <h2 className="text-lg font-bold text-slate-900">
                2. {FINANCIAL_STATEMENTS_DATA.resultat.title}
              </h2>
              <p className="text-sm text-slate-600">{FINANCIAL_STATEMENTS_DATA.resultat.note}</p>
            </div>
            <div className="divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200">
              {FINANCIAL_STATEMENTS_DATA.resultat.rows.map((row) => (
                <div
                  key={row.label}
                  className={`flex flex-col gap-0.5 px-4 py-3 text-sm sm:flex-row sm:items-center sm:justify-between ${
                    row.highlight ? 'bg-emerald-50 font-bold text-emerald-950' : 'bg-white text-slate-800'
                  }`}
                >
                  <span>{row.label}</span>
                  <span
                    className={`shrink-0 font-mono text-xs tabular-nums ${
                      row.highlight ? 'font-bold text-emerald-800' : 'font-semibold text-slate-900'
                    }`}
                  >
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* TFT */}
          <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="space-y-1">
              <h2 className="text-lg font-bold text-slate-900">
                3. {FINANCIAL_STATEMENTS_DATA.tft.title}
              </h2>
              <p className="text-sm text-slate-600">{FINANCIAL_STATEMENTS_DATA.tft.note}</p>
            </div>
            <div className="divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200">
              {FINANCIAL_STATEMENTS_DATA.tft.rows.map((row, idx) => {
                const isTotal = idx === FINANCIAL_STATEMENTS_DATA.tft.rows.length - 1;
                return (
                  <div
                    key={row.label}
                    className={`flex flex-col gap-0.5 px-4 py-3 text-sm sm:flex-row sm:items-center sm:justify-between ${
                      isTotal ? 'bg-[#EEF3F9] font-bold text-[#0F294A]' : 'bg-white text-slate-800'
                    }`}
                  >
                    <span>{row.label}</span>
                    <span className="shrink-0 font-mono text-xs font-semibold tabular-nums">
                      {row.value}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Notes annexes */}
          <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="space-y-1">
              <h2 className="text-lg font-bold text-slate-900">
                4. {FINANCIAL_STATEMENTS_DATA.notes.title}
              </h2>
              <p className="text-sm text-slate-600">{FINANCIAL_STATEMENTS_DATA.notes.note}</p>
            </div>
            <ul className="space-y-2 text-sm leading-relaxed text-slate-700">
              {FINANCIAL_STATEMENTS_DATA.notes.items.map((item, idx) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-slate-100 font-mono text-[11px] font-bold text-[#0F294A] tabular-nums">
                    {idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {/* ------------------------------------------------------------------ */}
      {/* TAB 3: PRINCIPES COMPTABLES (6 principes fondamentaux)             */}
      {/* ------------------------------------------------------------------ */}
      {subTab === 'principes' ? (
        <section className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {ACCOUNTING_PRINCIPLES.map((principle, idx) => (
            <div
              key={principle.name}
              className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5"
            >
              <div className="space-y-2">
                <p className="text-xs font-semibold text-slate-500 tabular-nums">
                  Principe {idx + 1} / {ACCOUNTING_PRINCIPLES.length}
                </p>
                <h2 className="text-base font-bold text-[#0F294A]">{principle.name}</h2>
                <p className="text-sm leading-relaxed text-slate-700">{principle.summary}</p>
              </div>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 text-xs leading-relaxed text-emerald-950">
                <span className="font-bold">Exemple : </span>
                {principle.example}
              </div>
            </div>
          ))}
        </section>
      ) : null}
    </div>
  );
}
