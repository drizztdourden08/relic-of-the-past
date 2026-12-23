/* @layer renderer-components @kind logic */
import type { VerbBindings } from '@drizztdourden08/brock-input';
import type { CoreBindings } from '@rotp/game-data';
import { CORE_VERBS, EXTRA_VERBS } from '@rotp/input-mapping';

const verbsFromCore = (core: CoreBindings): VerbBindings => {
  const verbs: VerbBindings = {};
  for (const verb of [...CORE_VERBS, ...EXTRA_VERBS]) {
    const binding = core[verb];
    if (binding) verbs[verb] = binding;
  }
  return verbs;
};

export { verbsFromCore };
