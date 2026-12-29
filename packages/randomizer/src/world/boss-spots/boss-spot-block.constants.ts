/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { DUNGEON_ITEM_CHOICES } from '../dungeon-items/dungeon-item-choices.constants';
import { ORIGINAL_PRESET } from '../setting-blocks/setting-words.constants';
import { BOSS_SETTING_PLACES } from './boss-places.constants';
import { bossSpotPreview } from './boss-spot-preview';
import type { SettingBlock } from '../setting-pattern';
import type { BossSpotCommon, BossSpotFields } from './boss-spots.type';

const EVERY_KIND = DUNGEON_ITEM_CHOICES.map(({ value }) => value);

const BOSS_SPOT_BLOCK: SettingBlock<BossSpotFields, BossSpotCommon> = {
  key: 'boss_items',
  label: msg('randomizer-world:block.boss-items'),
  help: msg('randomizer-world:block.boss-items.help'),
  group: 'dungeon-items',
  places: BOSS_SETTING_PLACES,
  fields: {
    reward: {
      kind: 'pick',
      label: msg('randomizer-world:block.boss-items.reward'),
      of: [
        { value: 'shuffled', label: msg('randomizer-world:block.boss-items.reward.shuffled') },
        { value: 'container', label: msg('randomizer-world:block.boss-items.reward.container') },
      ],
      start: 'shuffled',
    },
    refused: {
      kind: 'ticks', label: msg('randomizer-world:block.boss-items.refused'), of: DUNGEON_ITEM_CHOICES, start: [],
      shown: ({ reward }) => reward === 'shuffled',
    },
  },
  presets: [
    ORIGINAL_PRESET,
    {
      id: 'no-dungeon-items',
      label: msg('randomizer-world:block.boss-items.preset.none'),
      help: msg('randomizer-world:block.boss-items.preset.none.help'),
      place: { refused: EVERY_KIND },
    },
    {
      id: 'heart-containers',
      label: msg('randomizer-world:block.boss-items.preset.hearts'),
      help: msg('randomizer-world:block.boss-items.preset.hearts.help'),
      place: { reward: 'container' },
    },
  ],
  preview: bossSpotPreview,
};

export { BOSS_SPOT_BLOCK };
