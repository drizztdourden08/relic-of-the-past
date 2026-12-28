/* @layer renderer-lib @kind logic */
import type { KeyboardTarget } from '@drizztdourden08/tessera/composites';
import { NAMED_CODE, NUMPAD_CODE, TARGETS } from './key-places.constants';

const targetOfCode = (code: string): KeyboardTarget | null => {
  const named = NAMED_CODE.exec(code);
  const digit = NUMPAD_CODE.exec(code)?.[1];
  const target = named?.[1] ?? named?.[2] ?? (digit ? `numpad-${digit}` : TARGETS[code]);
  return (target ?? null) as KeyboardTarget | null;
};

export { targetOfCode };
