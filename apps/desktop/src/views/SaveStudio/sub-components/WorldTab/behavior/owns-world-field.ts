/* @layer renderer-components @kind logic */
import type { SaveField } from '@rotp/game-core';
import { DEATHS_ID_PATTERN, WORLD_FIELD_IDS } from '../WorldTab.constants';

const ownsWorldField = ({ id }: SaveField): boolean => WORLD_FIELD_IDS.has(id) || DEATHS_ID_PATTERN.test(id);

export { ownsWorldField };
