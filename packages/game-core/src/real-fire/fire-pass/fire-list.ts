/* @layer bridge-wasm @kind logic */
import { phaseOf } from '../../shadow-casting/flame-sway';
import type { FlameNow } from '../../shadow-casting/flame-sway';
import { drifting } from '../fire-air';
import { firePieces } from '../pieces';
import type { BurningFire } from '../real-fire.type';
import { coalFires } from './coal-fires';
import type { FireList, FireStep } from './create-fire-pass.type';
import { PIECE_FLOATS } from './fire-pass.constants';
import { fireRow } from './fire-row';
import { powerOf } from './power-of';

const fireList = (fires: readonly BurningFire[], flame: FlameNow, { air, time, set }: FireStep): FireList => {
  const rows: number[] = [], pieces: number[] = [], driftAt = drifting(air.trail);
  let made = 0;
  const burn = ({ spot, size }: BurningFire): void => {
    const { id, beat, shape: { halfWidth, height, below = 0, cover } } = spot;
    const texels = firePieces({ seed: phaseOf(id), wide: halfWidth, tall: height * air.tall, below, size, lean: air.lean, isRow: cover === 'pot', driftAt }, time, set);
    rows.push(...fireRow(spot, { size, row: made, power: powerOf(texels.slice(0, set.hearts * PIECE_FLOATS), beat, flame) }));
    pieces.push(...texels);
    made += 1;
  };
  for (const fire of fires) {
    const coals = fire.spot.shape.cover === 'coals' ? coalFires(fire, flame) : null;
    if (coals) rows.push(...coals.row);
    if (coals?.small) burn(coals.small);
    if (!coals) burn(fire);
  }
  return { rows: Float32Array.from(rows), pieces: Float32Array.from(pieces), made };
};

export { fireList };
