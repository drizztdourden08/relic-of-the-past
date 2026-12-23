/* @layer shared-input @kind logic */
import { defaultSlotList } from '../derive-slots';
import { bindingForPosition } from './binding-for-position';
import { defaultCoreBindings } from './default-core-bindings';
import { EXTRA_VERB_POSITIONS, EXTRA_VERBS } from './default-modern-bindings.constants';
import type { ResolvedControl } from '@drizztdourden08/brock-input';
import type { ModernBindings } from '@rotp/game-data';

const defaultModernBindings = (controls: readonly ResolvedControl[]): ModernBindings => {
  const byPosition = new Map<string, ResolvedControl>(controls.map(control => [control.position, control]));
  const core = defaultCoreBindings(controls);
  for (const verb of EXTRA_VERBS) core[verb] = bindingForPosition(EXTRA_VERB_POSITIONS[verb], byPosition);
  return { core, slots: defaultSlotList(controls, core) };
};

export { defaultModernBindings };
