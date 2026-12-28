/* @layer renderer-hud @kind logic */
import { TILE_STEPS, UNEVEN_EVERY, UNEVEN_REST } from '../sub-components/FramePlate.constants';

const drawsEvenLines = (tile: number): boolean => tile % 2 === 0 && tile % UNEVEN_EVERY !== UNEVEN_REST;

const frameTile = (wanted: number): number => {
  const tile = Math.round(wanted);
  return TILE_STEPS.map((step) => tile + step).find(drawsEvenLines) ?? tile;
};

export { frameTile };
