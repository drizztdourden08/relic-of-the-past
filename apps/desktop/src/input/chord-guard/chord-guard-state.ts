/* @layer renderer-lib @kind logic */
import type { ChordGuardState } from './chord-guard.type';

const chordGuardState: ChordGuardState = { until: 0, since: null, isChord: false, isSpent: false, slots: [], tapUntil: 0 };

export { chordGuardState };
