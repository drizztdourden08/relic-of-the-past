/* @layer bridge-wasm @kind constants */
import { OW_EVENT_BASE, ROOM_FLAGS_BASE } from '../progress-offsets';
import { FOLLOWERS, WORLDS } from './field-choices.constants';
import { fieldFamily } from './field-family';
import { fieldKey } from './field-key';
import { gameField } from './game-field';
import {
  DARK_WORLD_OFFSET, FOLLOWER_DROPPED_OFFSET, FOLLOWER_FLOOR_OFFSET, FOLLOWER_INDOORS_OFFSET, FOLLOWER_OFFSET, FOLLOWER_X_OFFSET,
  FOLLOWER_Y_OFFSET,
} from './save-field-offsets.constants';
import { WORD_WIDTH } from './save-fields.constants';
import type { SaveField } from './save-field.type';

const ROOM_COUNT = (OW_EVENT_BASE - ROOM_FLAGS_BASE) / WORD_WIDTH;
const OVERWORLD_AREA_COUNT = 0x80;
const ROOM_DIGITS = 3;
const AREA_DIGITS = 2;
const MAX_FOLLOWER = 14;

const WORLD_FIELDS: readonly SaveField[] = [
  ...fieldFamily({ id: 'room', group: 'world', owner: 'game', nameKey: fieldKey('save-fields:world.room'), base: ROOM_FLAGS_BASE, count: ROOM_COUNT, bits: true, wide: true, hexDigits: ROOM_DIGITS }),
  ...fieldFamily({ id: 'overworld', group: 'world', owner: 'game', nameKey: fieldKey('save-fields:world.overworld'), base: OW_EVENT_BASE, count: OVERWORLD_AREA_COUNT, bits: true, hexDigits: AREA_DIGITS }),
  gameField({ id: 'world.dark', group: 'world', kind: 'choice', offset: DARK_WORLD_OFFSET, nameKey: fieldKey('save-fields:world.dark'), choices: WORLDS }),
  gameField({ id: 'world.follower', group: 'world', kind: 'choice', offset: FOLLOWER_OFFSET, nameKey: fieldKey('save-fields:world.follower'), choices: FOLLOWERS, range: { min: 0, max: MAX_FOLLOWER } }),
  gameField({ id: 'world.follower-y', group: 'world', kind: 'u16', offset: FOLLOWER_Y_OFFSET, nameKey: fieldKey('save-fields:world.follower-y') }),
  gameField({ id: 'world.follower-x', group: 'world', kind: 'u16', offset: FOLLOWER_X_OFFSET, nameKey: fieldKey('save-fields:world.follower-x') }),
  gameField({ id: 'world.follower-indoors', group: 'world', offset: FOLLOWER_INDOORS_OFFSET, nameKey: fieldKey('save-fields:world.follower-indoors') }),
  gameField({ id: 'world.follower-floor', group: 'world', offset: FOLLOWER_FLOOR_OFFSET, nameKey: fieldKey('save-fields:world.follower-floor') }),
  gameField({ id: 'world.follower-dropped', group: 'world', offset: FOLLOWER_DROPPED_OFFSET, nameKey: fieldKey('save-fields:world.follower-dropped') }),
];

export { WORLD_FIELDS };
