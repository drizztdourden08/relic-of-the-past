/* @layer bridge-wasm @kind logic */
import type { DoorNeed } from './door-need.type';
import { NEED_PREFIX } from './route.constants';

const doorNeed = (need: string): DoorNeed | null => {
  if (!need.startsWith(NEED_PREFIX.door)) return null;
  const [, room, door, palace, kind = ''] = need.split(':');
  return { key: `${room}:${door}`, palace: Number(palace), kind };
};

export { doorNeed };
