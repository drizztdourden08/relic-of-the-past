/* @layer packages @kind constants */
import { availableParallelism } from 'node:os';
import { join } from 'node:path';
import { OUT_NAMES } from '../build/build-tool.constants';
import { OUT, ROOT } from '../build/root.constants';

const TOOL = join(OUT, OUT_NAMES.tool);
const EXAMPLES = join(ROOT, 'packages/mods-cli/examples');
const AT_ONCE = Math.max(2, Math.min(6, availableParallelism()));

export { AT_ONCE, EXAMPLES, TOOL };
