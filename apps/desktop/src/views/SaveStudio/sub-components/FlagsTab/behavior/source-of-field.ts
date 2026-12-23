/* @layer renderer-components @kind logic */
import type { SaveField } from '@rotp/game-core';
import { FIELD_PREFIX, FLAG_SOURCES } from '../FlagsTab.constants';
import type { FlagSource } from '../FlagsTab.type';

/** The list a field belongs to: a room word, an overworld byte or a ledger byte. Null for any other field. */
const sourceOfField = ({ id }: SaveField): FlagSource | null => FLAG_SOURCES.find((source) => id.startsWith(FIELD_PREFIX[source])) ?? null;

export { sourceOfField };
