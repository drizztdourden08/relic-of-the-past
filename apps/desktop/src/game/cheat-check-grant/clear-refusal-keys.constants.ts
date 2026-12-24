/* @layer bridge-wasm @kind constants */
import type { MarkRefusal } from '@rotp/randomizer';

const CLEAR_REFUSAL_KEYS = {
  'no-detection': 'randomizer:clear-refusal.no-detection',
  'not-a-chest': 'randomizer:clear-refusal.not-a-chest',
  counter: 'randomizer:clear-refusal.counter',
  'no-key': 'randomizer:clear-refusal.no-key',
  'no-mask': 'randomizer:clear-refusal.no-mask',
  mismatch: 'randomizer:clear-refusal.mismatch',
} as const satisfies Readonly<Record<MarkRefusal, string>>;

export { CLEAR_REFUSAL_KEYS };
