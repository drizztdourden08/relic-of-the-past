/* @layer renderer-components @kind logic */
import type { SaveField } from '@rotp/game-core';
import { sourceOfField } from './source-of-field';

/** The fields the Flags tab edits: the room words, the overworld bytes and the bytes of the event ledger. */
const ownsFlagField = (field: SaveField): boolean => sourceOfField(field) !== null;

export { ownsFlagField };
