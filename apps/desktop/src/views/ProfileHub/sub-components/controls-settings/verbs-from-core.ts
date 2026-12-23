/* @layer renderer-components @kind logic */
import type { VerbBindings } from '@drizztdourden08/brock-input';
import type { CoreBindings } from '@rotp/game-data';
import { keptExtraVerbs } from './kept-extra-verbs';

const verbsFromCore = (core: CoreBindings): VerbBindings => {
  const { quickMenu, triggerLeft, triggerRight, ...verbs } = core;
  return { ...verbs, ...keptExtraVerbs({ quickMenu, triggerLeft, triggerRight }) };
};

export { verbsFromCore };
