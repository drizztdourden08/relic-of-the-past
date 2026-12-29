/* @layer shared-game @kind logic */
import { createRng } from '../../rng';
import { VANILLA_MEDALLIONS } from '../item-groups';
import { drawTicked, settingOfPlace, settingOfValues } from '../setting-pattern';
import { MEDALLION_BLOCK } from './medallion-block.constants';
import { MEDALLION_BY_VALUE } from './medallion-choices.constants';
import { MIRE, TURTLE_ROCK } from './medallion-places.constants';
import { medallionStreamOf } from './medallion-stream-of';
import type { PartialOptionValues } from '../options.type';
import type { MedallionPlaceSetting } from './medallion-block.type';
import type { MedallionAsked, MedallionPair } from './medallion-pair.type';
import type { MedallionDraw } from './medallions-of-seed.type';

const ORIGINAL: MedallionPair = VANILLA_MEDALLIONS;

const idsOf = (values: readonly string[]) => values.flatMap((value) => MEDALLION_BY_VALUE[value] ?? []);

const settledOf = ({ way, which }: MedallionPlaceSetting, original: MedallionAsked): MedallionAsked | undefined => {
  if (way === 'open') return 'open';
  if (way === 'chosen') return MEDALLION_BY_VALUE[which] ?? original;
  return way === 'by-seed' ? undefined : original;
};

const medallionsOfSeed = (seed: string, values: PartialOptionValues): MedallionPair => {
  const setting = settingOfValues(MEDALLION_BLOCK, values);
  const places = [
    { place: MIRE, original: ORIGINAL.mire, own: settingOfPlace(setting, MIRE) },
    { place: TURTLE_ROCK, original: ORIGINAL.turtleRock, own: settingOfPlace(setting, TURTLE_ROCK) },
  ];
  const asked = new Map(places.flatMap(({ place, original, own }) => {
    const settled = settledOf(own, original);
    return settled === undefined ? [] : [[place, settled] as const];
  }));
  const draws: MedallionDraw[] = places
    .filter(({ place }) => !asked.has(place))
    .map(({ place, own }) => ({ place, from: idsOf(own.drawn) }))
    .sort((one, other) => one.from.length - other.from.length);
  const rng = createRng(medallionStreamOf(seed));
  for (const { place, from } of draws) {
    const taken = new Set(asked.values());
    const free = setting.common.same ? from : from.filter((medallion) => !taken.has(medallion));
    const drawn = drawTicked(rng, free.length > 0 ? free : from);
    if (drawn !== undefined) asked.set(place, drawn);
  }
  return { mire: asked.get(MIRE) ?? ORIGINAL.mire, turtleRock: asked.get(TURTLE_ROCK) ?? ORIGINAL.turtleRock };
};

export { medallionsOfSeed };
