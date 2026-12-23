/* @layer renderer-components @kind constants */
import type { DecodedLine, TextGroupId } from '@rotp/languages';

const NO_LINES: DecodedLine[] = [];
const NO_VALUES: Record<string, string> = {};
const FIRST_GROUP: TextGroupId = 'pause-names';

const BAKED_GROUPS: readonly TextGroupId[] = [];

export { NO_LINES, NO_VALUES, FIRST_GROUP, BAKED_GROUPS };
