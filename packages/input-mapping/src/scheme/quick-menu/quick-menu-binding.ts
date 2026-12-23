/* @layer shared-input @kind logic */
import { CORE_VERBS } from '../default-modern-bindings/default-modern-bindings.constants';
import { sameControl } from '../same-control';
import { DEFAULT_QUICK_MENU } from './quick-menu.constants';
import type { InputBinding, ModernBindings, ModernScheme } from '@rotp/game-data';

const quickMenuBinding = (
  bindings: ModernBindings,
  scheme: ModernScheme,
  others: readonly InputBinding[],
): InputBinding | null => {
  const { core, slots } = bindings;
  const wanted = core.quickMenu ?? DEFAULT_QUICK_MENU;
  if (wanted.type === 'none') return null;
  const filled = slots.filter(slot => (scheme.assignments[slot.index]?.kind ?? 'none') !== 'none');
  const taken = [...CORE_VERBS.map(verb => core[verb]), ...filled.map(slot => slot.binding), ...others];
  return taken.some(binding => sameControl(binding, wanted)) ? null : wanted;
};

export { quickMenuBinding };
