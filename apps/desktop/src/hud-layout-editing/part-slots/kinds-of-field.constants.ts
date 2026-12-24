/* @layer renderer-components @kind constants */
import { HUD_INPUT_KINDS } from '@rotp/hud';

const PRESSES = HUD_INPUT_KINDS.find(({ kind }) => kind === 'press')?.choices ?? [];
const SETTING_TYPES: ReadonlySet<string> = new Set(['choice', 'flag', 'integer', 'step']);

export { PRESSES, SETTING_TYPES };
