/* @layer bridge-wasm @kind logic */
const disarmRunEvents = (): void => {
  Object.assign(window, { __onRunEvent: null });
};

export { disarmRunEvents };
