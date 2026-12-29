/* @layer renderer-lib @kind logic */
import type { WorldMark } from '@app/compounds/HudWorldMap/HudWorldMap.type';
import type { WorldSignName } from '@rotp/game-core';
import { FLAP_MS, FLAPS, USUAL_SIGN } from './mark-pictures.constants';

const flapAt = (now: number): WorldSignName => FLAPS[Math.floor(now / FLAP_MS) % FLAPS.length] ?? 'bird-sits';

const markSign = ({ kind, sign, isChosen }: WorldMark, now: number, isStill: boolean): WorldSignName | null => {
  if (kind === 'hero') return null;
  if (kind === 'bird' && isChosen && !isStill) return flapAt(now);
  return sign ?? USUAL_SIGN[kind];
};

export { markSign };
