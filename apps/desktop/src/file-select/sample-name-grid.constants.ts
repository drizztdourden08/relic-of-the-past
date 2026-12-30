/* @layer renderer-hud @kind constants */
import type { NameCellKind } from '@rotp/game-core';
import { SAMPLE_ROWS } from './sample-files.constants';

const COLUMNS = 32;

const LAST_ROW = SAMPLE_ROWS.length - 1;

const CONTROLS: Readonly<Partial<Record<string, NameCellKind>>> = { '<': 'back', '>': 'forward', E: 'end' };

export { COLUMNS, CONTROLS, LAST_ROW };
