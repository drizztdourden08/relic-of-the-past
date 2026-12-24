/* @layer bridge-wasm @kind logic */
import type { DevCore } from './dev-tools.type';

const coreNumberCall = (core: DevCore, exportName: string, ...args: number[]): number =>
  core.ccall(exportName, 'number', args.map(() => 'number'), args);

export { coreNumberCall };
