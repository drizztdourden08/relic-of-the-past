/* @layer shared-input @kind logic */
import { defaultSlotList } from '../derive-slots';
import { bindingForPosition } from './binding-for-position';
import { defaultCoreBindings } from './default-core-bindings';
import { EXTRA_VERB_POSITIONS } from './default-modern-bindings.constants';
import type { ResolvedControl } from '@drizztdourden08/brock-input';
import type { ModernBindings } from '@rotp/game-data';

const defaultModernBindings = (controls: readonly ResolvedControl[]): ModernBindings => {
  const byPosition = new Map<string, ResolvedControl>(controls.map(control => [control.position, control]));
  const core = {
    ...defaultCoreBindings(controls),
    quickMenu: bindingForPosition(EXTRA_VERB_POSITIONS.quickMenu, byPosition),
    triggerLeft: bindingForPosition(EXTRA_VERB_POSITIONS.triggerLeft, byPosition),
    triggerRight: bindingForPosition(EXTRA_VERB_POSITIONS.triggerRight, byPosition),
  };
  return { core, slots: defaultSlotList(controls, core) };
};

export { defaultModernBindings };
