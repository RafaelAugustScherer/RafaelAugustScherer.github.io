const BOOTED_KEY = 'ras-os-booted';

export const wasBooted = (): boolean => {
  try {
    return sessionStorage.getItem(BOOTED_KEY) === '1';
  } catch {
    return false;
  }
};

export const rememberBoot = () => {
  try {
    sessionStorage.setItem(BOOTED_KEY, '1');
  } catch {
    // ignore: private mode / storage disabled
  }
};

export const forgetBoot = () => {
  try {
    sessionStorage.removeItem(BOOTED_KEY);
  } catch {
    // ignore: private mode / storage disabled
  }
};
