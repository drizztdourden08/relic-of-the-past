/* @layer shared-asset-extraction @kind constants */
import { PALACE_LINES_NORTH } from './palace-lines-north.constants';
import { PALACE_LINES_SOUTH } from './palace-lines-south.constants';

const PALACE_LINES: Readonly<Partial<Record<string, readonly string[]>>> = { ...PALACE_LINES_NORTH, ...PALACE_LINES_SOUTH };

const PALACE_LINE_COUNT = 14;

export { PALACE_LINE_COUNT, PALACE_LINES };
