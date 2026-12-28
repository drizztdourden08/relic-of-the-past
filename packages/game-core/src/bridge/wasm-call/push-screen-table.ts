/* @layer bridge-wasm @kind logic */
import type { EmscriptenModule } from '../../types';
import { pushBytes } from './push-bytes';

const pushScreenTable = (mod: EmscriptenModule, cId: number, bytes: Uint8Array): boolean =>
  pushBytes(mod, 'WasmSetLanguageScreenTable', bytes, cId);

export { pushScreenTable };
