const WIPED_KEY = 'ras-os-wiped';

export const isWiped = (): boolean => {
  try {
    return localStorage.getItem(WIPED_KEY) === '1';
  } catch {
    return false;
  }
};

export const rememberWipe = () => {
  try {
    localStorage.setItem(WIPED_KEY, '1');
  } catch {
    // ignore: private mode / storage disabled
  }
};

export const forgetWipe = () => {
  try {
    localStorage.removeItem(WIPED_KEY);
  } catch {
    // ignore: private mode / storage disabled
  }
};
