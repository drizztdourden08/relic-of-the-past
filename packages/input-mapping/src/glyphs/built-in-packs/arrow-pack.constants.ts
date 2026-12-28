/* @layer shared-input @kind constants */
import type { SdlButtonName } from '@rotp/game-data';

const ARROW_KEYS: readonly (readonly [SdlButtonName, string])[] = [
  ['DPAD_UP', 'ArrowUp'], ['DPAD_DOWN', 'ArrowDown'], ['DPAD_LEFT', 'ArrowLeft'], ['DPAD_RIGHT', 'ArrowRight'],
];

export { ARROW_KEYS };
