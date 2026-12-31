/* @layer bridge-wasm @kind logic */
import type { CoreExports, SecondCore } from './second-core.type';
import { OWN_ROOM, PAGE } from './second-core.constants';
import { stubImports } from './stub-imports';

const callsOf = (exports: WebAssembly.Exports): CoreExports =>
  Object.fromEntries(Object.entries(exports).flatMap(([name, value]) => (typeof value === 'function' ? [[name, (...args: number[]): number => Number(Reflect.apply(value, undefined, args))]] : [])));

const openSecondCore = async (module: WebAssembly.Module): Promise<SecondCore> => {
  const box: { memory?: WebAssembly.Memory } = {};
  const memory = (): WebAssembly.Memory => {
    if (box.memory === undefined) throw new Error('The second core has no memory yet');
    return box.memory;
  };
  const { exports } = await WebAssembly.instantiate(module, stubImports(module, memory));
  if (!(exports.memory instanceof WebAssembly.Memory)) throw new Error('The second core gives out no memory');
  box.memory = exports.memory;
  const calls = callsOf(exports);

  const call = (name: string, ...args: number[]): number => {
    const run = calls[name];
    if (run === undefined) throw new Error(`The second core has no ${name}`);
    return run(...args);
  };
  const bytes = (): Uint8Array => new Uint8Array(memory().buffer);
  const copyFrom = (from: Uint8Array, end: number, spare: number): number => {
    const free = Math.ceil((end + OWN_ROOM) / PAGE) * PAGE;
    const missing = Math.ceil((Math.max(free + spare, from.length) - memory().buffer.byteLength) / PAGE);
    if (missing > 0) memory().grow(missing);
    bytes().set(from.subarray(0, end));
    return free;
  };
  return { call, bytes, copyFrom };
};

export { openSecondCore };
