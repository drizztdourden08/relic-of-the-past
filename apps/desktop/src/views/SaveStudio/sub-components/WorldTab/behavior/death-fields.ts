/* @layer renderer-components @kind logic */
import { ALL_SAVE_FIELDS } from '@rotp/game-core';
import type { SaveField } from '@rotp/game-core';
import { DEATHS_ID_PATTERN } from '../WorldTab.constants';

const DEATH_FIELDS: readonly SaveField[] = ALL_SAVE_FIELDS.filter(({ id }) => DEATHS_ID_PATTERN.test(id));

export { DEATH_FIELDS };
