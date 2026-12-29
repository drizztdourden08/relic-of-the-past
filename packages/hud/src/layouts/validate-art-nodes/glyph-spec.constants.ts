/* @layer shared-hud @kind constants */
import { elementKindOf } from '../../schema';

const SOURCES = ['position', 'slot', 'press'] as const;

const LOOK_FIELDS = (elementKindOf('glyph')?.fields ?? []).filter(({ name }) => name === 'live');

export { LOOK_FIELDS, SOURCES };
