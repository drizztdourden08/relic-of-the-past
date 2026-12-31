/* @layer bridge-wasm @kind logic */
const listenForHandheldSleep = (onSleep: (isAsleep: boolean) => void): (() => void) => {
  const tellAfterFrame = (isAsleep: boolean): void => queueMicrotask(() => onSleep(isAsleep));
  Object.assign(window, { __onHandheldSleep: tellAfterFrame });
  return () => { Object.assign(window, { __onHandheldSleep: null }); };
};

export { listenForHandheldSleep };
