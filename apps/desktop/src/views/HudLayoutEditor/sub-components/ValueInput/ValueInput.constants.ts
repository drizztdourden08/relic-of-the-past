/* @layer renderer-components @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { HudInputKind } from '@rotp/hud';

const NOT_A_NUMBER = msg('hud-editor:value-input.not-a-number');
const STRIDE = 8;
const SCRUB_TRAVEL = 4;

const VALUE_KINDS: readonly HudInputKind[] = ['value', 'expression'];
const GATE_KINDS: readonly HudInputKind[] = ['expression'];

export { GATE_KINDS, VALUE_KINDS, NOT_A_NUMBER, SCRUB_TRAVEL, STRIDE };
