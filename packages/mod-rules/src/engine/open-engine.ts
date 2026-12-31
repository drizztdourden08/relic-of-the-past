/* @layer packages @kind logic */
import { ENGINE_PARTS, EVALUATE_FLAGS, MOST_MEMORY_BYTES, MOST_STACK_BYTES, POINTER_BYTES } from './engine.constants';
import { engineImports } from './engine-imports';
import { engineText } from './engine-text';
import type { Engine, EngineExports, EngineRoom } from './engine.type';
import { isEngine } from './is-engine';
import { lineInStack } from './line-in-stack';
import { RuleError } from './rule-error';

const started = (module: WebAssembly.Module, steps: number, { memoryBytes }: EngineRoom): EngineExports => {
  let engine: EngineExports | null = null;
  const memory = (): WebAssembly.Memory => {
    if (engine === null) throw new Error('The engine is not there yet.');
    return engine.memory;
  };
  const { exports } = new WebAssembly.Instance(module, engineImports(memory));
  if (!isEngine(exports)) throw new Error('The engine has not the calls this app needs.');
  engine = exports;
  engine.stepsLeft.value = steps;
  engine._initialize();
  if (engine.qjs_init2(ENGINE_PARTS) !== 0) throw new Error('The engine did not start.');
  engine.qjs_set_memory_limit(memoryBytes);
  engine.qjs_set_max_stack_size(MOST_STACK_BYTES);
  return engine;
};

const openEngine = (module: WebAssembly.Module, steps: number, room: EngineRoom = { memoryBytes: MOST_MEMORY_BYTES }): Engine => {
  const engine = started(module, steps, room);
  const texts = engineText(engine);
  const free = (value: number): void => { engine.qjs_free_value(value); };
  const text = (value: number): string => {
    const at = engine.qjs_get_string(value);
    const read = texts.read(at);
    engine.qjs_free_cstring(at);
    return read;
  };
  const withText = <T>(value: string, run: (at: number, length: number) => T): T => {
    const { at, length } = texts.put(value);
    try { return run(at, length); } finally { engine.wasm_free(at); }
  };
  const stackOf = (problem: number): string => {
    const stack = withText('stack', (at) => engine.qjs_get_prop_string(problem, at));
    if (engine.qjs_is_exception(stack) === 0) return text(stack);
    engine.qjs_free_value(engine.qjs_get_exception());
    return '';
  };
  const checked = (value: number): number => {
    if (engine.qjs_is_exception(value) === 0) return value;
    const problem = engine.qjs_get_exception();
    throw new RuleError(text(problem), lineInStack(stackOf(problem)));
  };
  return {
    stepsLeft: () => engine.stepsLeft.value,
    allowSteps: (steps) => { engine.stepsLeft.value = steps; },
    memory: () => engine.memory.buffer,
    evaluate: (code, name, way = 'run') => checked(withText(code, (at, length) => withText(name, (nameAt) => engine.qjs_eval(at, length, nameAt, EVALUATE_FLAGS[way])))),
    call: (run, args = []) => {
      const list = args.length === 0 ? 0 : engine.wasm_malloc(args.length * POINTER_BYTES);
      if (list !== 0) new Uint32Array(engine.memory.buffer, list, args.length).set(args);
      const value = engine.qjs_call(run, engine.qjs_get_undefined(), args.length, list);
      if (list !== 0) engine.wasm_free(list);
      return checked(value);
    },
    property: (from, name) => checked(withText(name, (at) => engine.qjs_get_prop_string(from, at))),
    text,
    string: (value) => withText(value, (at, length) => engine.qjs_new_string(at, length)),
    bytesAt: (value) => {
      const out = engine.wasm_malloc(2 * POINTER_BYTES);
      const at = engine.qjs_get_bytes(value, out, out + POINTER_BYTES);
      engine.wasm_free(out);
      return at;
    },
    free,
  };
};

export { openEngine };
