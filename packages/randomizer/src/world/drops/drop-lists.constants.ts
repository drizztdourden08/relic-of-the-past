/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { SHARED_PLACE } from '../setting-pattern';
import type { SettingChoice, SettingPlace, SettingShares } from '../setting-pattern';
import type { DropId, DropListId } from './drops.type';

const DROP_PLACES: readonly (SettingPlace & { id: DropListId })[] = [
  { id: 'hearts', label: msg('randomizer-world:block.drops.hearts') },
  { id: 'rupees', label: msg('randomizer-world:block.drops.rupees') },
  { id: 'magic', label: msg('randomizer-world:block.drops.magic') },
  { id: 'bombs', label: msg('randomizer-world:block.drops.bombs') },
  { id: 'arrows', label: msg('randomizer-world:block.drops.arrows') },
  { id: 'mixed', label: msg('randomizer-world:block.drops.mixed') },
  { id: 'rich', label: msg('randomizer-world:block.drops.rich') },
  { id: 'ground', label: msg('randomizer-world:block.drops.ground') },
];

const ALL_DROPS: SettingPlace = { id: SHARED_PLACE.id, label: msg('randomizer-world:block.drops.all') };

const DROP_CHOICES: readonly (SettingChoice & { value: DropId })[] = [
  { value: 'heart', label: msg('randomizer-world:block.bushes.content.heart') },
  { value: 'fairy', label: msg('randomizer-world:block.bushes.content.fairy') },
  { value: 'rupee', label: msg('randomizer-world:block.bushes.content.rupee') },
  { value: 'blue-rupee', label: msg('randomizer-world:block.bushes.content.blue-rupee') },
  { value: 'red-rupee', label: msg('randomizer-world:block.drops.red-rupee') },
  { value: 'magic', label: msg('randomizer-world:block.bushes.content.magic') },
  { value: 'full-magic', label: msg('randomizer-world:block.drops.full-magic') },
  { value: 'bomb', label: msg('randomizer-world:block.bushes.content.bomb') },
  { value: 'bombs-4', label: msg('randomizer-world:block.drops.bombs-4') },
  { value: 'bombs-8', label: msg('randomizer-world:block.drops.bombs-8') },
  { value: 'arrows-5', label: msg('randomizer-world:block.drops.arrows-5') },
  { value: 'arrows-10', label: msg('randomizer-world:block.drops.arrows-10') },
];

const START_DROP_SHARES: SettingShares = {
  'heart': 20, 'fairy': 2, 'rupee': 20, 'blue-rupee': 13, 'red-rupee': 5, 'magic': 12, 'full-magic': 5,
  'bomb': 10, 'bombs-4': 2, 'bombs-8': 1, 'arrows-5': 8, 'arrows-10': 2,
};

const ORIGINAL_LISTS: Readonly<Record<DropListId, readonly DropId[]>> = {
  hearts: ['heart', 'heart', 'heart', 'heart', 'rupee', 'heart', 'heart', 'rupee'],
  rupees: ['blue-rupee', 'rupee', 'blue-rupee', 'red-rupee', 'blue-rupee', 'rupee', 'blue-rupee', 'blue-rupee'],
  magic: ['full-magic', 'magic', 'magic', 'blue-rupee', 'full-magic', 'magic', 'heart', 'magic'],
  bombs: ['bomb', 'bomb', 'bomb', 'bombs-4', 'bomb', 'bomb', 'bombs-8', 'bomb'],
  arrows: ['arrows-5', 'heart', 'arrows-5', 'arrows-10', 'arrows-5', 'heart', 'arrows-5', 'arrows-10'],
  mixed: ['magic', 'rupee', 'heart', 'arrows-5', 'magic', 'bomb', 'rupee', 'heart'],
  rich: ['heart', 'fairy', 'full-magic', 'red-rupee', 'bombs-8', 'heart', 'red-rupee', 'arrows-10'],
  ground: ['red-rupee', 'blue-rupee', 'rupee', 'magic', 'red-rupee', 'blue-rupee', 'rupee', 'magic'],
};

const DROPS_PER_LIST = 8;

const DROP_WAY = { original: 'original', moved: 'moved', custom: 'custom' } as const;

export { ALL_DROPS, DROP_CHOICES, DROP_PLACES, DROP_WAY, DROPS_PER_LIST, ORIGINAL_LISTS, START_DROP_SHARES };
