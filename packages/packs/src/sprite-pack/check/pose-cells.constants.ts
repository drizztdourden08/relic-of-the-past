/* @layer shared-storage @kind constants */
import { SPRITE_SHEET_COLUMNS } from '@rotp/hub-contracts';

const BIG_PART = 16;

const BIG_STEPS: readonly number[] = [0, 1, SPRITE_SHEET_COLUMNS, SPRITE_SHEET_COLUMNS + 1];

export { BIG_PART, BIG_STEPS };
