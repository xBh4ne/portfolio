type SmoothScrollInstance = {
  scrollTo: (
    target: number | string | Element,
    options?: {
      offset?: number;
      duration?: number;
      immediate?: boolean;
      lock?: boolean;
      force?: boolean;
    },
  ) => void;
  stop: () => void;
  start: () => void;
};

let instance: SmoothScrollInstance | null = null;

export function setSmoothScrollInstance(next: SmoothScrollInstance | null) {
  instance = next;
}

export function scrollToPosition(
  target: number | Element,
  smooth: boolean,
  duration = 1.15,
) {
  if (!instance) return false;
  instance.scrollTo(target, { duration, immediate: !smooth });
  return true;
}

export function lockSmoothScroll(locked: boolean) {
  if (!instance) return;
  if (locked) instance.stop();
  else instance.start();
}
