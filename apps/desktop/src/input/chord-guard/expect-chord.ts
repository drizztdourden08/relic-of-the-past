/* @layer renderer-lib @kind logic */
import { GUARD_MS } from './chord-guard.constants';
import { chordGuardState } from './chord-guard-state';

const expectChord = (): void => {
  chordGuardState.until = performance.now() + GUARD_MS;
};

export { expectChord };
