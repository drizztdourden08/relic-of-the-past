/* @layer renderer-components @kind logic */
import { coverOf } from '@rotp/game-core';
import { partIsOn } from '@app/game/picture-parts';

const hasWinter = (area: number): boolean => partIsOn(coverOf(area) === 'ash' ? 'darkWinter' : 'winter');

export { hasWinter };
