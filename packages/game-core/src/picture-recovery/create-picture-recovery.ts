/* @layer bridge-wasm @kind logic */
import { ATTEMPT_DELAYS_MS, BURST_LIMIT, BURST_WINDOW_MS } from './picture-recovery.constants';
import type { PictureRecovery, PictureRecoveryHost } from './picture-recovery.type';
import { webglReady } from './webgl-ready';

const createPictureRecovery = ({ rebuild, onFailed }: PictureRecoveryHost): PictureRecovery => {
  let rebuiltAt: number[] = [];
  let timer: number | null = null;

  const stop = (): void => {
    if (timer !== null) window.clearTimeout(timer);
    timer = null;
  };

  const losesTooOften = (now: number): boolean => {
    rebuiltAt = rebuiltAt.filter((at) => now - at < BURST_WINDOW_MS);
    return rebuiltAt.length >= BURST_LIMIT;
  };

  const attempt = (index: number): void => {
    const delay = ATTEMPT_DELAYS_MS[index];
    if (delay === undefined || losesTooOften(performance.now())) {
      onFailed();
      return;
    }
    timer = window.setTimeout(() => {
      timer = null;
      if (!webglReady()) {
        attempt(index + 1);
        return;
      }
      rebuiltAt.push(performance.now());
      rebuild();
    }, delay);
  };

  return {
    lost: () => {
      if (timer === null) attempt(0);
    },
    reload: () => {
      stop();
      rebuiltAt = [];
      rebuild();
    },
    stop,
  };
};

export { createPictureRecovery };
