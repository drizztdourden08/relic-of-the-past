/* @layer shared-game @kind logic */
import { itemAt } from '../../checked-access';
import { createRng } from '../../rng';
import { drawRange, drawShare, settingOfPlace, settingOfValues } from '../setting-pattern';
import { DROP_BLOCK } from './drop-block.constants';
import { DROPS_PER_LIST, DROP_CHOICES, DROP_PLACES, DROP_WAY, ORIGINAL_LISTS } from './drop-lists.constants';
import type { PartialOptionValues } from '../options.type';
import type { DropId, DropListId, DropSetting, SeedDropList, SeedDrops } from './drops.type';

const isDrop = (value: string | undefined): value is DropId => DROP_CHOICES.some((choice) => choice.value === value);

const newListOf = (seed: string, { contents }: DropSetting): readonly DropId[] => {
  const rng = createRng(seed);
  return Array.from({ length: DROPS_PER_LIST }, () => drawShare(rng, contents)).filter(isDrop);
};

const movedListsOf = (seed: string, moved: readonly DropListId[]): ReadonlyMap<DropListId, readonly DropId[]> => {
  const sources = createRng(seed).shuffle(moved);
  return new Map(moved.map((id, at) => [id, ORIGINAL_LISTS[itemAt(sources, at)]]));
};

const dropsOfSeed = (seed: string, values: PartialOptionValues): SeedDrops | undefined => {
  const block = settingOfValues(DROP_BLOCK, values);
  const settings = DROP_PLACES.map(({ id }) => ({ id, setting: settingOfPlace(block, id) }));
  const moved = movedListsOf(
    `${seed}:drops:moved`, settings.filter(({ setting }) => setting.way === DROP_WAY.moved).map(({ id }) => id),
  );
  const changed = settings.flatMap(({ id, setting }): readonly (readonly [DropListId, SeedDropList])[] => {
    const drops = setting.way === DROP_WAY.custom ? newListOf(`${seed}:drops:${id}`, setting) : moved.get(id) ?? [];
    const chance = drawRange(createRng(`${seed}:drops:${id}:chance`), setting.chance);
    if (drops.length === 0 && !setting.odds) return [];
    return [[id, { ...(drops.length === 0 ? {} : { drops }), ...(setting.odds ? { chance } : {}) }]];
  });
  return changed.length === 0 ? undefined : Object.fromEntries(changed);
};

export { dropsOfSeed };
