/* @layer shared-run @kind logic */
import type { ProofCore } from './proof-core.type';

const callCore = (core: ProofCore, name: string, ...args: number[]): number =>
  Number(core.ccall(name, 'number', args.map(() => 'number'), args));

export { callCore };
