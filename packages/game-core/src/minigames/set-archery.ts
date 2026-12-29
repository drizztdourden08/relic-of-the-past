/* @layer bridge-wasm @kind logic */
import type { EmscriptenModule } from '../types';
import type { ArcheryArm } from './minigame-arms.type';

const setArchery = (mod: EmscriptenModule, { shots, good, bad, speed, pays, goals }: ArcheryArm): boolean => {
  const taken = mod.ccall('WasmSetArchery', 'number', ['number', 'number', 'number', 'number'], [shots, good, bad, speed]) === 1;
  if (!taken) return false;
  pays.forEach((rupees, step) => mod.ccall('WasmSetArcheryPay', null, ['number', 'number'], [step, rupees]));
  goals.forEach(({ hits, inARow }, item) => mod.ccall('WasmSetArcheryGoal', null, ['number', 'number', 'number'], [item, hits, inARow]));
  return true;
};

export { setArchery };
