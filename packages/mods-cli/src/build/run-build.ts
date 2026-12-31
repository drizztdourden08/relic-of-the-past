/* @layer packages @kind logic */
import { buildTool } from './build-tool';
import { OUT, ROOT } from './root.constants';

await buildTool(ROOT, OUT);
