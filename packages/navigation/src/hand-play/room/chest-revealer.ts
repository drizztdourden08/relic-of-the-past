/* @layer bridge-wasm @kind logic */
import type { RoomFacts } from './room.type';
import { CHEST_TAGS, KILL_AREAS, KILL_CHEST_TAG, SWITCH_CHEST } from './room-tags.constants';
import { switchText } from './switch-text';

const chestRevealer = ({ tags, switches }: RoomFacts): string | null => {
  const [way] = tags.flatMap((tag) => {
    if (tag === SWITCH_CHEST) return [`${switchText(switches)} is pressed`];
    const area = KILL_AREAS[tag - KILL_CHEST_TAG];
    if (area) return [`every enemy in the ${area} is defeated`];
    return CHEST_TAGS[tag] ?? [];
  });
  return way ?? null;
};

export { chestRevealer };
