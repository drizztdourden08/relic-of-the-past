/* @layer bridge-wasm @kind logic */
import { numberCall } from '../wasm-call';

const nameEntry = {
  write: (word: number): boolean => numberCall('WasmNameEntryWrite', 0, { argTypes: ['number'], args: [word] }) === 1,
  erase: (): boolean => numberCall('WasmNameEntryErase', 0) === 1,
  moveTo: (box: number): boolean => numberCall('WasmNameEntryMoveTo', 0, { argTypes: ['number'], args: [box] }) === 1,
  end: (): boolean => numberCall('WasmNameEntryEnd', 0) === 1,
  leave: (): boolean => numberCall('WasmNameEntryLeave', 0) === 1,
};

export { nameEntry };
