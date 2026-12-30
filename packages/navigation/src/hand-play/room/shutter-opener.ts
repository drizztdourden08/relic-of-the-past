/* @layer bridge-wasm @kind logic */
import type { RoomFacts } from './room.type';
import {
  BLOCK_DOOR_TAG, DOOR_TAGS, FROM_BEYOND, HOLD_NOTE, HOLD_SWITCH_DOOR, KILL_AREAS, KILL_DOOR_TAG, LAST_BLOCK_DOOR_TAG, TOGGLE_SWITCH_DOOR,
  TORCH_DOOR_TAG,
} from './room-tags.constants';
import { switchText } from './switch-text';
import { torchText } from './torch-text';

const tagText = (tag: number, facts: RoomFacts): string | null => {
  const { switches, weights } = facts;
  const area = KILL_AREAS[tag - KILL_DOOR_TAG];
  if (area) return `defeating every enemy in the ${area}`;
  if (tag >= BLOCK_DOOR_TAG && tag <= LAST_BLOCK_DOOR_TAG) return 'pushing the movable block';
  if (tag === TORCH_DOOR_TAG) return torchText(facts);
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
