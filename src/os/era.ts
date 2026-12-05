import { academicExperience, professionalExperience } from '../data/experience';

const YEAR_KEY = 'ras-os-year';
const FIRST_PORTFOLIO_YEAR = 2022;

export type Era = 'os' | 'dos' | 'none';

export const THIS_YEAR = Math.max(new Date().getFullYear(), FIRST_PORTFOLIO_YEAR);
export const EARLIEST_YEAR = 2010;

const records = [...academicExperience, ...professionalExperience]
  .map((entry) => ({ ...entry, year: Number.parseInt(entry.date, 10) }))
  .sort((a, b) => a.year - b.year);

export const recordsUntil = (year: number) => records.filter((record) => record.year <= year);

export const eraOf = (year: number): Era => {
  if (year >= FIRST_PORTFOLIO_YEAR) return 'os';
  return recordsUntil(year).length > 0 ? 'dos' : 'none';
};

export const readYear = (): number => {
  try {
    const stored = Number.parseInt(localStorage.getItem(YEAR_KEY) ?? '', 10);
    return stored >= EARLIEST_YEAR && stored <= THIS_YEAR ? stored : THIS_YEAR;
  } catch {
    return THIS_YEAR;
  }
};

export const rememberYear = (year: number) => {
  try {
    if (year === THIS_YEAR) localStorage.removeItem(YEAR_KEY);
    else localStorage.setItem(YEAR_KEY, String(year));
  } catch {
    // ignore: private mode / storage disabled
  }
};
