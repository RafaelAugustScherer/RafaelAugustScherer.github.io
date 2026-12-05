const FALLOUT_KEY = 'ras-os-fallout';

export const hasFallout = (): boolean => {
  try {
    return localStorage.getItem(FALLOUT_KEY) === '1';
  } catch {
    return false;
  }
};

export const rememberFallout = () => {
  try {
    localStorage.setItem(FALLOUT_KEY, '1');
  } catch {
    // ignore: private mode / storage disabled
  }
};

export const forgetFallout = () => {
  try {
    localStorage.removeItem(FALLOUT_KEY);
  } catch {
    // ignore: private mode / storage disabled
  }
};
