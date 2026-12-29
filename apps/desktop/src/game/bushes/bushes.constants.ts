/* @layer bridge-wasm @kind constants */
import type { BushRules } from '@rotp/randomizer';

const BUSH_WAY: Readonly<Record<BushRules['way'], number>> = { original: 0, moved: 1, custom: 2 };

export { BUSH_WAY };
