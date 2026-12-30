/* @layer shared-game @kind logic */
import { createRng } from '../../rng';
import { MOST_LARGE } from './enemy-choices.constants';
import { drawType } from './draw-type';
import { othersFor } from './others-for';
import type { Rng } from '../../rng';
import type { Drawn, EnemyRoomDraw, EnemySpot } from './enemy-shuffle.type';

const HUNDRED = 100;

const oneKindOf = (rng: Rng, spots: readonly EnemySpot[], { cast }: EnemyRoomDraw): readonly Drawn[] => {
  const every = [...new Set(spots.flatMap(({ others }) => others))];
  const widest = Math.max(...every.map((type) => spots.filter(({ others }) => others.includes(type)).length));
  const best = every.filter((type) => spots.filter(({ others }) => others.includes(type)).length === widest);
  const type = drawType(rng, best, cast);
  if (type === undefined) return [];
  return spots.filter(({ others }) => others.includes(type)).map(({ place: [entry] }) => [entry, type]);
};

const eachOwn = (rng: Rng, spots: readonly EnemySpot[], { cast, percent }: EnemyRoomDraw): readonly Drawn[] => {
  const drawn: Drawn[] = [];
  for (const { place: [entry], others } of spots) {
    const isFull = drawn.filter(([, held]) => cast.groupOf.get(held) === 'large').length >= MOST_LARGE;
    const type = drawType(rng, isFull ? others.filter((other) => cast.groupOf.get(other) !== 'large') : others, cast);
    if (rng.int(HUNDRED) < percent && type !== undefined) drawn.push([entry, type]);
  }
  return drawn;
};

const swapsOfRoom = (draw: EnemyRoomDraw): readonly Drawn[] => {
  const rng = createRng(draw.seed);
  const spots = draw.room.places.map((place) => ({ place, others: othersFor(draw, place) }));
  if (!draw.isOneKind) return eachOwn(rng, spots, draw);
  return rng.int(HUNDRED) < draw.percent ? oneKindOf(rng, spots, draw) : [];
};

export { swapsOfRoom };
