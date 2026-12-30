/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { WAY, WAY_LABEL } from '../setting-blocks/setting-words.constants';
import { areEnemiesOriginal } from './are-enemies-original';
import { ENEMY_AREAS } from './enemy-areas.constants';
import { ENEMY_CHOICES, ENEMY_WAY, EVERY_KIND, GROUP_CHOICES, ROOM_WAY, SHARE_STEP, START_OFTEN } from './enemy-choices.constants';
import { enemyShufflePreview } from './enemy-shuffle-preview';
import { ENEMY_SHUFFLE_PRESETS } from './enemy-shuffle-presets.constants';
import { enemyShuffleProblem } from './enemy-shuffle-problem';
import type { FieldValues, SettingBlock } from '../setting-pattern';
import type { EnemyShuffleCommon, EnemyShuffleFields } from './enemy-shuffle.type';

const isChanged = ({ way }: FieldValues): boolean => way !== ENEMY_WAY.original;

const ENEMY_SHUFFLE_BLOCK: SettingBlock<EnemyShuffleFields, EnemyShuffleCommon> = {
  key: 'enemies',
  label: msg('randomizer-world:block.enemies'),
  help: msg('randomizer-world:block.enemies.help'),
  group: 'enemies',
  places: ENEMY_AREAS,
  sharedStart: true,
  fields: {
    way: {
      kind: 'pick', label: WAY_LABEL, start: ENEMY_WAY.original,
      of: [WAY.original, { value: ENEMY_WAY.fit, label: msg('randomizer-world:block.enemies.way.fit') }],
    },
    share: {
      kind: 'range', label: msg('randomizer-world:block.enemies.share'), min: 0, max: 100, step: SHARE_STEP, start: [100, 100],
      valueText: (value) => `${value} %`, shown: isChanged,
    },
    room: {
      kind: 'pick', label: msg('randomizer-world:block.enemies.room'), start: ROOM_WAY.each, shown: isChanged,
      of: [
        { value: ROOM_WAY.each, label: msg('randomizer-world:block.enemies.room.each') },
        { value: ROOM_WAY.one, label: msg('randomizer-world:block.enemies.room.one') },
      ],
    },
  },
  common: {
    often: { kind: 'shares', label: msg('randomizer-world:block.enemies.often'), of: GROUP_CHOICES, start: START_OFTEN },
    kinds: { kind: 'ticks', label: msg('randomizer-world:block.enemies.kinds'), of: ENEMY_CHOICES, start: EVERY_KIND },
    keys: {
      kind: 'switch', label: msg('randomizer-world:block.enemies.keys'), help: msg('randomizer-world:block.enemies.keys.help'), start: false,
    },
  },
  commonIdle: areEnemiesOriginal,
  presets: ENEMY_SHUFFLE_PRESETS,
  preview: enemyShufflePreview,
  problem: enemyShuffleProblem,
};

export { ENEMY_SHUFFLE_BLOCK };
