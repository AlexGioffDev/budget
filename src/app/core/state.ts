import { Service, computed, effect, signal } from '@angular/core';

const STORAGE_KEY = 'budget-months';
const INITIAL_BUDGET = 44;

export interface MonthData {
  entrate: number;
  uscite: number;
}

export interface MonthSummary {
  key: string;
  year: number;
  month: number;
  entrate: number;
  uscite: number;
  saldo: number;
}

export interface YearSummary {
  year: number;
  months: MonthSummary[];
  entrate: number;
  uscite: number;
  saldo: number;
}

type Months = Record<string, MonthData>;

function currentKey(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
}

function loadMonths(): Months {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function addAmount(months: Months, field: keyof MonthData, amount: number): Months {
  const key = currentKey();
  const current = months[key] ?? { entrate: 0, uscite: 0 };
  return { ...months, [key]: { ...current, [field]: current[field] + amount } };
}

@Service()
export class State {
  private readonly _months = signal<Months>(loadMonths());

  // lista dei mesi, dal più recente, con saldo calcolato
  readonly months = computed<MonthSummary[]>(() =>
    Object.entries(this._months())
      .map(([key, data]) => ({
        key,
        year: Number(key.slice(0, 4)),
        month: Number(key.slice(5)),
        entrate: data.entrate,
        uscite: data.uscite,
        saldo: data.entrate - data.uscite,
      }))
      .sort((a, b) => b.key.localeCompare(a.key)),
  );

  // budget generale su tutti i mesi
  readonly total = computed(() => {
    const all = this.months();
    const entrate = all.reduce((sum, m) => sum + m.entrate, 0);
    const uscite = all.reduce((sum, m) => sum + m.uscite, 0);
    return { entrate, uscite, saldo: INITIAL_BUDGET + entrate - uscite };
  });

  // mesi raggruppati per anno, con totale di ogni anno
  readonly years = computed<YearSummary[]>(() => {
    const byYear = new Map<number, MonthSummary[]>();

    for (const m of this.months()) {
      byYear.set(m.year, [...(byYear.get(m.year) ?? []), m]);
    }

    return [...byYear.entries()]
      .map(([year, months]) => {
        const entrate = months.reduce((sum, m) => sum + m.entrate, 0);
        const uscite = months.reduce((sum, m) => sum + m.uscite, 0);
        return { year, months, entrate, uscite, saldo: entrate - uscite };
      })
      .sort((a, b) => b.year - a.year);
  });

  constructor() {
    effect(() => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this._months()));
    });
  }

  addEntrata(amount: number) {
    if (!Number.isFinite(amount) || amount <= 0) return;
    this._months.update((m) => addAmount(m, 'entrate', amount));
  }

  addUscita(amount: number) {
    if (!Number.isFinite(amount) || amount <= 0) return;
    this._months.update((m) => addAmount(m, 'uscite', amount));
  }
}
