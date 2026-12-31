/* @layer renderer-app @kind logic */
import { PING_EVERY_MS, SILENT_AFTER_MS } from './box.constants';

const watchPulse = (ping: () => void, onSilent: () => void): { heard: () => void; stop: () => void } => {
  let last = performance.now();
  const timer = setInterval(() => {
    if (performance.now() - last > SILENT_AFTER_MS) onSilent();
    else ping();
  }, PING_EVERY_MS);
  return { heard: () => { last = performance.now(); }, stop: () => clearInterval(timer) };
};

export { watchPulse };
