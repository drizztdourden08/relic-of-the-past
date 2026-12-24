/* @layer shared-input @kind logic */
import type { ModernSlot } from '@rotp/game-data';
import type { ExtraVerb } from '../default-modern-bindings/default-modern-bindings.type';
import type { ExtraVerbUse } from './extra-verbs.type';

const slotsBefore = (verb: ExtraVerb, { bindings, scheme }: ExtraVerbUse): readonly ModernSlot[] => {
  const { core, slots } = bindings;
  if (verb === 'quickMenu') return slots.filter(({ index }) => (scheme.assignments[index]?.kind ?? 'none') !== 'none');
  return core.confirm.type === 'keyboard' ? slots : [];
};

export { slotsBefore };
