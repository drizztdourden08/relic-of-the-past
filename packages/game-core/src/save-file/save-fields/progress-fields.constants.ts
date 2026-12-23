/* @layer bridge-wasm @kind constants */
import { MAP_ICON_STEPS, START_POINTS, STORY_STEPS } from './field-choices.constants';
import { fieldKey } from './field-key';
import { gameField } from './game-field';
import { MAP_ICONS_OFFSET, PROGRESS_FLAGS_OFFSET, PROGRESS_INDICATOR_OFFSET, SIDE_PROGRESS_OFFSET, START_POINT_OFFSET } from './save-field-offsets.constants';
import type { SaveField } from './save-field.type';

const MAX_MAP_ICONS = 8;
const MAX_START_POINT = 5;

const PROGRESS_FIELDS: readonly SaveField[] = [
  gameField({ id: 'progress.story', group: 'progress', kind: 'choice', offset: PROGRESS_INDICATOR_OFFSET, nameKey: fieldKey('save-fields:progress.story'), choices: STORY_STEPS }),
  gameField({ id: 'progress.story-flags', group: 'progress', offset: PROGRESS_FLAGS_OFFSET, bits: true, nameKey: fieldKey('save-fields:progress.story-flags') }),
  gameField({ id: 'progress.map-icons', group: 'progress', kind: 'choice', offset: MAP_ICONS_OFFSET, nameKey: fieldKey('save-fields:progress.map-icons'), choices: MAP_ICON_STEPS, range: { min: 0, max: MAX_MAP_ICONS } }),
  gameField({ id: 'progress.start-point', group: 'progress', kind: 'choice', offset: START_POINT_OFFSET, nameKey: fieldKey('save-fields:progress.start-point'), choices: START_POINTS, range: { min: 0, max: MAX_START_POINT } }),
  gameField({ id: 'progress.side-flags', group: 'progress', offset: SIDE_PROGRESS_OFFSET, bits: true, nameKey: fieldKey('save-fields:progress.side-flags') }),
];

export { PROGRESS_FIELDS };
