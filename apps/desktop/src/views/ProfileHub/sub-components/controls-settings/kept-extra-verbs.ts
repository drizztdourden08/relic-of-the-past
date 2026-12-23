/* @layer renderer-components @kind logic */
import { EXTRA_VERBS } from './extra-verbs.constants';
import type { ExtraVerbBindings } from './extra-verbs.type';

const keptExtraVerbs = (from: ExtraVerbBindings): ExtraVerbBindings => {
  const kept: ExtraVerbBindings = {};
  for (const id of EXTRA_VERBS) {
    if (from[id]) kept[id] = from[id];
  }
  return kept;
};

export { keptExtraVerbs };
