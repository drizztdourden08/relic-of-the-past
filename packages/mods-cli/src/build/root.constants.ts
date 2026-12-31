/* @layer packages @kind constants */
import { resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '../../../..');
const OUT = resolve(ROOT, 'build/mods-cli');

export { OUT, ROOT };
