/* @layer packages @kind logic */
interface EngineExports {
  memory: WebAssembly.Memory;
  stepsLeft: WebAssembly.Global<'i32'>;
  _initialize: () => void;
  qjs_init2: (parts: number) => number;
  qjs_set_memory_limit: (bytes: number) => void;
  qjs_set_max_stack_size: (bytes: number) => void;
  qjs_eval: (code: number, length: number, name: number, flags: number) => number;
  qjs_call: (run: number, self: number, count: number, args: number) => number;
  qjs_is_exception: (value: number) => number;
  qjs_get_exception: () => number;
  qjs_get_prop_string: (from: number, name: number) => number;
  qjs_get_undefined: () => number;
  qjs_get_bytes: (value: number, length: number, problem: number) => number;
  qjs_get_string: (value: number) => number;
  qjs_free_cstring: (text: number) => void;
  qjs_free_value: (value: number) => void;
  qjs_new_string: (text: number, length: number) => number;
  wasm_malloc: (bytes: number) => number;
  wasm_free: (at: number) => void;
}

type EvaluateWay = 'run' | 'read-module';

interface Engine {
  stepsLeft: () => number;
  allowSteps: (steps: number) => void;
  memory: () => ArrayBufferLike;
  evaluate: (code: string, name: string, way?: EvaluateWay) => number;
  call: (run: number, args?: readonly number[]) => number;
  property: (from: number, name: string) => number;
  text: (value: number) => string;
  string: (text: string) => number;
  bytesAt: (value: number) => number;
  free: (value: number) => void;
}

interface EngineRoom { memoryBytes: number }

interface EngineText { put: (text: string) => { at: number; length: number }; read: (at: number) => string }

interface CountedEngine { module: WebAssembly.Module; sha256: string }

export type { CountedEngine, Engine, EngineExports, EngineRoom, EngineText, EvaluateWay };
