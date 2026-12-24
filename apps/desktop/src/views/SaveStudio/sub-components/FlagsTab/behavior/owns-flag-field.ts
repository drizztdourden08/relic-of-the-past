/* @layer renderer-components @kind logic */
import type { SaveField } from '@rotp/game-core';
import { sourceOfField } from './source-of-field';

const ownsFlagField = (field: SaveField): boolean => sourceOfField(field) !== null;

export { ownsFlagField };
