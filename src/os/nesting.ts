export const BOTTOM_DEPTH = 2;

const parentIsThisSite = (frame: Window): boolean => {
  try {
    return frame.parent.location.origin === window.location.origin;
  } catch {
    return false;
  }
};

export const nestingDepth = (): number => {
  let depth = 0;
  let frame: Window = window;
  while (frame !== frame.parent && parentIsThisSite(frame)) {
    frame = frame.parent;
    depth += 1;
  }
  return depth;
};
