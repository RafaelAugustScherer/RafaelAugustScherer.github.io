import { isVisitorName, randomVisitorName } from './names';

const NAME_KEY = 'ras-os-visitor';

const readVisitorName = (): string => {
  try {
    const stored = localStorage.getItem(NAME_KEY);
    if (stored && isVisitorName(stored)) return stored;
    const name = randomVisitorName();
    localStorage.setItem(NAME_KEY, name);
    return name;
  } catch {
    return randomVisitorName();
  }
};

export const visitorName = readVisitorName();

export const nameOnScreen = (user: string | null): string => (!user || user === 'guest' ? visitorName : user);
