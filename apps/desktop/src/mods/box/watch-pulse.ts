/* @layer renderer-app @kind logic */
import { MOD_APP_LIMITS } from '@rotp/mods';
import { PING_EVERY_MS } from './box.constants';

const watchPulse = (ping: () => void, onSilent: () => void): { heard: () => void; stop: () => void } => {
  let last = performance.now();
  const timer = setInterval(() => {
    if (performance.now() - last > MOD_APP_LIMITS.silentAfterMs) onSilent();
    else ping();
  }, PING_EVERY_MS);
  return { heard: () => { last = performance.now(); }, stop: () => clearInterval(timer) };
};

export { watchPulse };
