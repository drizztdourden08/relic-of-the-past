/* @layer bridge-wasm @kind logic */
const emitOverrideFired = (fireId: number): boolean => {
  const hook: unknown = Reflect.get(window, '__onOverrideFired');
  if (typeof hook !== 'function') return false;
  Reflect.apply(hook, window, [fireId]);
  return true;
};

export { emitOverrideFired };
