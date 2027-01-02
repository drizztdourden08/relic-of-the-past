/* @layer shared-game @kind constants */
import type { GbaTechnique } from './gba.type';

const TECHNIQUE_IN_CORE: Readonly<Record<GbaTechnique, string>> = { pool: 'riddles', riddles: 'riddles', master: 'master', start: 'start' };

export { TECHNIQUE_IN_CORE };
