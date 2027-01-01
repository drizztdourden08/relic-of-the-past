/* @layer bridge-wasm @kind logic */
let lastWrite = Promise.resolve();

const queueSramWrite = <T>(write: () => Promise<T>): Promise<T> => {
  const next = lastWrite.then(write);
  lastWrite = next.then(() => undefined, () => undefined);
  return next;
};

export { queueSramWrite };
