/* @layer bridge-wasm @kind logic */
import type { GameSettings } from '@rotp/features';

const cheatsPermitted = (s: GameSettings): boolean => s.cheatsEnabled && (!s.runTimerEnabled || s.runCheatsAllowed);

export { cheatsPermitted };
