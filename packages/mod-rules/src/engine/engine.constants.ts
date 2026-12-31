/* @layer packages @kind logic */
const ENGINE_VERSION = 'quickjs-wasi 3.10.0';
const ENGINE_SHA256 = '5444a33a3abf9aadf00fe54ee345911aef39bce9fa2abf5b272ba4154eee17a4';
const COUNTED_SHA256 = '7e171ec91c9090367cd1402252fd004c4106e7235965cd3b505a007cba12d8a4';

const PART = { regexp: 1 << 2, json: 1 << 3, proxy: 1 << 4, mapAndSet: 1 << 5, typedArrays: 1 << 6, promise: 1 << 7, bigInt: 1 << 8, eval: 1 << 1 } as const;
const ENGINE_PARTS = PART.eval | PART.regexp | PART.json | PART.proxy | PART.mapAndSet | PART.typedArrays | PART.promise | PART.bigInt;

const ENGINE_CALLS = [
  'memory', 'stepsLeft', '_initialize', 'qjs_init2', 'qjs_set_memory_limit',
  'qjs_set_max_stack_size', 'qjs_eval', 'qjs_call', 'qjs_is_exception', 'qjs_get_exception',
  'qjs_get_prop_string', 'qjs_get_undefined', 'qjs_get_bytes', 'qjs_get_string', 'qjs_free_cstring',
  'qjs_free_value', 'qjs_new_string', 'wasm_malloc', 'wasm_free',
] as const;

const EVALUATE_FLAGS = { run: 0, 'read-module': 1 | 1 << 5 } as const;

const MOST_STACK_BYTES = 65_536;
const MOST_MEMORY_BYTES = 8 * 1024 * 1024;

const POINTER_BYTES = 4;

const WASI_BAD_FILE = 8;
const WASI_NOT_HERE = 52;
const FIXED_TIME_NS = 1n;
const FIXED_BYTE = 0x42;

export {
  COUNTED_SHA256, ENGINE_CALLS, ENGINE_PARTS, ENGINE_SHA256, ENGINE_VERSION, EVALUATE_FLAGS, FIXED_BYTE, FIXED_TIME_NS, MOST_MEMORY_BYTES, MOST_STACK_BYTES, POINTER_BYTES,
  WASI_BAD_FILE, WASI_NOT_HERE,
};
