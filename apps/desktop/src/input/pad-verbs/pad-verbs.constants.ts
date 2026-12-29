/* @layer renderer-lib @kind constants */
import type { SnesButton } from '@rotp/game-data';
import type { PadVerb } from './pad-verbs.type';

const SNES_OF_VERB: Readonly<Record<PadVerb, SnesButton>> = { confirm: 'A', cancel: 'B', prevScreen: 'L', nextScreen: 'R' };

const HIDDEN_VERBS: readonly PadVerb[] = ['prevScreen', 'nextScreen'];

export { HIDDEN_VERBS, SNES_OF_VERB };
