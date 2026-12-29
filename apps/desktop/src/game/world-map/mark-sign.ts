/* @layer renderer-lib @kind logic */
import type { WorldMark } from '@app/compounds/HudWorldMap/HudWorldMap.type';
import type { WorldSignName } from '@rotp/game-core';
import { FIRST_NUMBER, FLAP_MS, FLAPS, LAST_NUMBER, USUAL_SIGN } from './mark-pictures.constants';

const flapAt = (now: number): WorldSignName => FLAPS[Math.floor(now / FLAP_MS) % FLAPS.length] ?? 'bird-sits';

const markSign = ({ kind, sign, isChosen }: WorldMark, now: number, isStill: boolean): WorldSignName | null => {
  if (kind === 'hero') return null;
  if (kind === 'bird' && isChosen && !isStill) return flapAt(now);
  return sign ?? USUAL_SIGN[kind];
};

const numberSign = ({ number }: WorldMark): WorldSignName | null =>
  (number !== undefined && number >= FIRST_NUMBER && number <= LAST_NUMBER ? (`number-${number}` as WorldSignName) : null);

export { markSign, numberSign };
