/* @layer shared-input @kind logic */
import { defaultSlotList } from '../derive-slots';
import { bindingForPosition } from './binding-for-position';
import { defaultCoreBindings } from './default-core-bindings';
import { QUICK_MENU_POSITION } from './default-modern-bindings.constants';
import type { ResolvedControl } from '@drizztdourden08/brock-input';
import type { ModernBindings } from '@rotp/game-data';

const defaultModernBindings = (controls: readonly ResolvedControl[]): ModernBindings => {
  const byPosition = new Map<string, ResolvedControl>(controls.map(control => [control.position, control]));
  const quickMenu = bindingForPosition(QUICK_MENU_POSITION, byPosition);
  const core = { ...defaultCoreBindings(controls), quickMenu };
  return { core, slots: defaultSlotList(controls, core) };
};

export { defaultModernBindings };
