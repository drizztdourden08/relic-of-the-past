/* @layer renderer-components @kind logic */
import type { ModernSlot } from '@rotp/game-data';
import type { HudControllerKind } from '@rotp/hud';
import { keyboardModernBindings } from '@rotp/input-mapping';
import { sampleSlot } from '../sample-state/sample-slot';
import { FULL_PAD, GAMECUBE_ICONS, SLOTS_OF_KIND } from './sample-pads.constants';

const padSlots = (kind: HudControllerKind): readonly ModernSlot[] => {
  if (kind === 'keyboard') return keyboardModernBindings().slots;
  return (SLOTS_OF_KIND[kind] ?? FULL_PAD).map((position, at) => {
    const slot = sampleSlot(at + 1, position, position);
    const key = kind === 'gamecube' ? GAMECUBE_ICONS[position] : undefined;
    return key ? { ...slot, icon: { key, path: null, label: position } } : slot;
  });
};

export { padSlots };
