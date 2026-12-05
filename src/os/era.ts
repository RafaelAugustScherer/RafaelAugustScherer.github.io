import { academicExperience, professionalExperience } from '../data/experience';

const YEAR_KEY = 'ras-os-year';
export const FIRST_PORTFOLIO_YEAR = 2022;

export type Era = 'os' | 'classic' | 'dos' | 'none';

export const THIS_YEAR = Math.max(new Date().getFullYear(), FIRST_PORTFOLIO_YEAR);

const TURNING_POINTS = [2014, 2015, 2017, 2018, 2020, 2021, 2022, 2023, 2024];
export const YEARS = [...TURNING_POINTS.filter((year) => year < THIS_YEAR), THIS_YEAR];
export const yearKey = (year: number) => (year === THIS_YEAR ? 'now' : String(year));

const records = [...academicExperience, ...professionalExperience]
  .map((entry) => ({ ...entry, year: Number.parseInt(entry.date, 10) }))
  .sort((a, b) => a.year - b.year);

export const recordsUntil = (year: number) => records.filter((record) => record.year <= year);

export const eraOf = (year: number): Era => {
  if (year === THIS_YEAR) return 'os';
  if (year >= FIRST_PORTFOLIO_YEAR) return 'classic';
  return recordsUntil(year).length > 0 ? 'dos' : 'none';
};

export const readYear = (): number => {
  try {
    const stored = Number.parseInt(localStorage.getItem(YEAR_KEY) ?? '', 10);
    return YEARS.includes(stored) ? stored : THIS_YEAR;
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
