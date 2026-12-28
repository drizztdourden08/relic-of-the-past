/* @layer bridge-wasm @kind logic */
import type { RoomFacts } from './room.type';
import {
  BLOCK_DOOR_TAG, DOOR_TAGS, FROM_BEYOND, HOLD_NOTE, HOLD_SWITCH_DOOR, KILL_AREAS, KILL_DOOR_TAG, ROOM_AREA, TOGGLE_SWITCH_DOOR,
} from './room-tags.constants';
import { switchText } from './switch-text';

const tagText = (tag: number, { switches, weights }: RoomFacts): string | null => {
  const area = KILL_AREAS[tag - KILL_DOOR_TAG];
  if (area) return `defeating every enemy in the ${area}`;
  if (tag >= BLOCK_DOOR_TAG && tag <= BLOCK_DOOR_TAG + ROOM_AREA) return 'pushing the movable block';
  if (tag === TOGGLE_SWITCH_DOOR) return switchText(switches);
  if (tag === HOLD_SWITCH_DOOR) {
    const statues = weights.map(({ x, y }) => `${x},${y}`).join(' or ');
    return `${switchText(switches)}, ${HOLD_NOTE}${statues ? `: push the statue at ${statues} on it` : ''}`;
  }
  return DOOR_TAGS[tag] ?? null;
};

const shutterOpener = (facts: RoomFacts): string => {
  const ways = facts.tags.flatMap((tag) => tagText(tag, facts) ?? []);
  return ways.length === 0 ? FROM_BEYOND : ways.join(', or ');
};

export { shutterOpener };
