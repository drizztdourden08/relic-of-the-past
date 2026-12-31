/* @layer packages @kind logic */
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const run = promisify(execFile);

const runTool = (tool: string, words: readonly string[]): Promise<{ stdout: string; stderr: string }> =>
  run(process.execPath, [tool, ...words], { windowsHide: true, maxBuffer: 16 * 1024 * 1024 });

export { runTool };
