/* @layer bridge-wasm @kind logic */
import type { SimDoor } from '../../simulation/types/interactable.type';
import { doorFront } from '../exits/door-front';
import { LOOKING_AWAY } from './watched-door-text.constants';

const watchedDoorText = (door: SimDoor): string => {
  const { walk } = doorFront(door);
  const away = LOOKING_AWAY[walk];
  return `Link looking away: it is open only while he faces ${away}. Hold B with the sword so that he keeps facing ${away}, then walk ${walk}`;
};

export { watchedDoorText };
