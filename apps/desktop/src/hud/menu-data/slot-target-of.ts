/* @layer renderer-hud @kind logic */
import type { SlotAssignment } from '@rotp/game-data';
import { hudItemOf } from './hud-item-of';

const slotTargetOf = (list: string, entry: string): SlotAssignment | null => {
  if (list === 'swords' || entry === 'sword') return { kind: 'sword' };
  if (list === 'passives' || list === 'gloves' || entry === 'gloves') return { kind: 'action' };
  const hudItem = hudItemOf(list, entry);
  return hudItem > 0 ? { kind: 'item', hudItem } : null;
};

export { slotTargetOf };
