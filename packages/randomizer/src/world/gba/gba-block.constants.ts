/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { ORIGINAL_PRESET } from '../setting-blocks/setting-words.constants';
import { GBA_KEY } from './gba-keys.constants';
import { gbaPreview } from './gba-preview';
import { gbaProblem } from './gba-problem';
import { gbaText } from './gba-texts';
import { RIDDLE_COUNT, TECHNIQUE_OFF } from './gba.constants';
import type { SettingBlock, SwitchField } from '../setting-pattern';
import type { GbaCommon, GbaFields } from './gba.type';
import type { GbaTextKey } from './gba-texts.type';

const switchOf = (label: GbaTextKey, help: GbaTextKey): SwitchField =>
  ({ kind: 'switch', label: gbaText(label), help: gbaText(help), start: false });

const GBA_BLOCK: SettingBlock<GbaFields, GbaCommon> = {
  key: GBA_KEY,
  label: msg('randomizer-world:block.gba'),
  help: gbaText('help'),
  group: 'world',
  places: [],
  fields: {},
  common: {
    technique: {
      kind: 'pick', label: gbaText('technique'), help: gbaText('technique.help'),
      of: [
        { value: TECHNIQUE_OFF, label: gbaText('technique.off') },
        { value: 'pool', label: gbaText('technique.pool') },
        { value: 'riddles', label: gbaText('technique.riddles') },
        { value: 'master', label: gbaText('technique.master') },
        { value: 'start', label: gbaText('technique.start') },
      ],
      start: TECHNIQUE_OFF,
    },
    riddles: switchOf('riddles', 'riddles.help'),
    riddle_items: {
      kind: 'number', label: gbaText('riddle_items'), help: gbaText('riddle_items.help'),
      min: 0, max: RIDDLE_COUNT, start: RIDDLE_COUNT, shown: ({ riddles }) => riddles === true,
    },
    bee_shop: switchOf('bee_shop', 'bee_shop.help'),
    hammer_rocks: switchOf('hammer_rocks', 'hammer_rocks.help'),
    mimic_eyegores: switchOf('mimic_eyegores', 'mimic_eyegores.help'),
    ice_puzzle: switchOf('ice_puzzle', 'ice_puzzle.help'),
    hidden_room_closed: switchOf('hidden_room_closed', 'hidden_room_closed.help'),
    palace_heroes: switchOf('palace_heroes', 'palace_heroes.help'),
  },
  presets: [
    ORIGINAL_PRESET,
    {
      id: 'quest', label: gbaText('preset.quest'), help: gbaText('preset.quest.help'),
      common: { technique: 'pool', riddles: true, riddle_items: RIDDLE_COUNT },
    },
    {
      id: 'cartridge', label: gbaText('preset.cartridge'), help: gbaText('preset.cartridge.help'),
      common: {
        technique: 'riddles', riddles: true, riddle_items: 0, bee_shop: true, hammer_rocks: true, mimic_eyegores: true, ice_puzzle: true,
        hidden_room_closed: true,
      },
    },
  ],
  preview: gbaPreview,
  problem: gbaProblem,
};

export { GBA_BLOCK };
