/* @layer bridge-wasm @kind logic */
import { packPackedBytes } from '@rotp/asset-extraction';
import { compressMarkedStrings, prepareLine, sessionPool } from '@rotp/game-core';
import type { EmscriptenModule, ReceiptLine } from '@rotp/game-core';
import type { DialogueCharset } from '@rotp/game-data';
import { log } from '../../../log-bus';
import { heldLines } from './held-lines';

const bytesOf = (line: ReceiptLine, charset: DialogueCharset, code: string): Uint8Array => {
  try {
    return compressMarkedStrings([prepareLine(line, charset)], code)[0] ?? new Uint8Array();
  } catch (error) {
    log.app(`A line of a mod could not be written: ${String(error)}`, 'error');
    return new Uint8Array();
  }
};

const sendModLines = (mod: EmscriptenModule, charset: DialogueCharset, code: string): void => {
  const { modLines } = sessionPool;
  if (modLines.length === 0 && !heldLines.any) return;
  const packed = packPackedBytes(modLines.map((line) => bytesOf(line, charset, code)));
  mod.ccall('WasmSetModLines', 'number', ['array', 'number'], [packed, packed.length]);
  heldLines.any = modLines.length > 0;
};

export { sendModLines };
