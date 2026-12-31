/* @layer packages @kind logic */
import type { EngineExports, EngineText } from './engine.type';

const engineText = (engine: EngineExports): EngineText => ({
  put: (text) => {
    const bytes = new TextEncoder().encode(text);
    const at = engine.wasm_malloc(bytes.length + 1);
    const room = new Uint8Array(engine.memory.buffer, at, bytes.length + 1);
    room.set(bytes);
    room[bytes.length] = 0;
    return { at, length: bytes.length };
  },
  read: (at) => {
    const bytes = new Uint8Array(engine.memory.buffer);
    return new TextDecoder().decode(bytes.subarray(at, bytes.indexOf(0, at)));
  },
});

export { engineText };
