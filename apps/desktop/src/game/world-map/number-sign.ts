/* @layer renderer-lib @kind logic */
import type { WorldMark } from '@app/compounds/HudWorldMap/HudWorldMap.type';
import type { WorldSignName } from '@rotp/game-core';
import { FIRST_NUMBER, LAST_NUMBER } from './mark-pictures.constants';

const numberSign = ({ number }: WorldMark): WorldSignName | null =>
  (number !== undefined && number >= FIRST_NUMBER && number <= LAST_NUMBER ? (`number-${number}` as WorldSignName) : null);

export { numberSign };
