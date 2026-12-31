/* @layer bridge-wasm @kind logic */
const disarmSeenEvents = (): void => {
  Object.assign(window, { __onItemSeen: null, __onSeedLineSaid: null });
};

export { disarmSeenEvents };
