/* @layer packages @kind logic */
import { FIXED_BYTE, FIXED_TIME_NS, WASI_BAD_FILE, WASI_NOT_HERE } from './engine.constants';

const nothing = (): number => 0;

const engineImports = (memory: () => WebAssembly.Memory): WebAssembly.Imports => ({
  env: {
    host_call: nothing, host_interrupt: nothing, host_promise_rejection: nothing,
    host_module_normalize: nothing, host_module_load: nothing, host_get_timezone_offset: nothing,
  },
  wasi_snapshot_preview1: {
    clock_time_get: (_clock: number, _precision: bigint, at: number) => {
      new DataView(memory().buffer).setBigUint64(at, FIXED_TIME_NS, true);
      return 0;
    },
    random_get: (at: number, count: number) => {
      new Uint8Array(memory().buffer, at, count).fill(FIXED_BYTE);
      return 0;
    },
    fd_write: () => WASI_BAD_FILE,
    fd_fdstat_get: () => WASI_BAD_FILE,
    fd_close: () => WASI_NOT_HERE,
    fd_seek: () => WASI_NOT_HERE,
  },
});

export { engineImports };
