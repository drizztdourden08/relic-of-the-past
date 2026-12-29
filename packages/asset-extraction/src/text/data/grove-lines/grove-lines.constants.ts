/* @layer shared-asset-extraction @kind constants */
import { GROVE_LINES_JAPANESE } from './grove-lines-japanese.constants';
import { GROVE_LINES_NORTH } from './grove-lines-north.constants';
import { GROVE_LINES_SOUTH } from './grove-lines-south.constants';
import type { GroveLanguage } from './grove-lines.type';

const GROVE_LINES: Readonly<Record<GroveLanguage, readonly string[]>> = {
  ...GROVE_LINES_NORTH, ...GROVE_LINES_SOUTH, ja: GROVE_LINES_JAPANESE,
};

export { GROVE_LINES };
