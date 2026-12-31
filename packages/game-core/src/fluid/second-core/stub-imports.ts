/* @layer bridge-wasm @kind logic */
import { PAGE } from './second-core.constants';

const stubImports = (module: WebAssembly.Module, memory: () => WebAssembly.Memory): WebAssembly.Imports => {
  const known: Record<string, (...args: number[]) => number> = {
    fd_write: (_file = 0, parts = 0, count = 0, written = 0) => {
      const view = new DataView(memory().buffer);
      let total = 0;
      for (let i = 0; i < count; i += 1) total += view.getUint32(parts + i * 8 + 4, true);
      view.setUint32(written, total, true);
      return 0;
    },
    emscripten_resize_heap: (wanted = 0) => {
      const missing = Math.ceil((wanted - memory().buffer.byteLength) / PAGE);
      if (missing > 0) memory().grow(missing);
      return 1;
    },
  };
  const imports: Record<string, Record<string, WebAssembly.ImportValue>> = {};
  for (const { module: group, name, kind } of WebAssembly.Module.imports(module)) {
    if (kind !== 'function') throw new Error(`The core asks for ${group}.${name}, a ${kind}`);
    (imports[group] ??= {})[name] = known[name] ?? (() => 0);
  }
  return imports;
};

export { stubImports };
