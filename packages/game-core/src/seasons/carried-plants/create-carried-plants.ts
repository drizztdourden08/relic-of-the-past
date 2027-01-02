/* @layer bridge-wasm @kind logic */
import { placeDice } from '../season-land/place-dice';
import { DICE_TURNS } from '../season-land/season-land.constants';
import { MOST_CARRIED, TILE_PX } from './carried-plants.constants';
import type { CarriedFrame, CarriedPlant, OwnDice } from './carried-plants.type';
import { isLifted } from './is-lifted';

const onGrid = (value: number): number => Math.round(value / TILE_PX) * TILE_PX;

const diceAt = (x: number, y: number): OwnDice => [placeDice(onGrid(x), onGrid(y), DICE_TURNS.first), placeDice(onGrid(x), onGrid(y), DICE_TURNS.second)];

const createCarriedPlants = (): ((frame: CarriedFrame) => readonly CarriedPlant[]) => {
  const known = new Map<number, OwnDice>();
  return ({ casts, left, top }) => {
    const found = casts.flatMap((cast, at) => (isLifted(cast) ? [{ cast, number: at + 1 }] : [])).slice(0, MOST_CARRIED);
    for (const slot of known.keys()) if (!found.some(({ cast }) => cast.slot === slot)) known.delete(slot);
    return found.map(({ cast, number }) => {
      const own = known.get(cast.slot) ?? diceAt(left + cast.left, top + cast.top);
      known.set(cast.slot, own);
      return { number, left: cast.left, top: cast.top, own };
    });
  };
};

export { createCarriedPlants };
