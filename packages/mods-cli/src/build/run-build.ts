/* @layer packages @kind logic */
import { resolve } from 'node:path';
import { buildTool } from './build-tool';

const ROOT = resolve(import.meta.dirname, '../../../..');

await buildTool(ROOT, resolve(ROOT, 'build/mods-cli'));
