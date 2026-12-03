export const BOTTOM_DEPTH = 2;

export const nestingDepth = (): number => {
  let depth = 0;
  let frame: Window = window;
  while (frame !== frame.parent) {
    frame = frame.parent;
    depth += 1;
  }
  return depth;
};
