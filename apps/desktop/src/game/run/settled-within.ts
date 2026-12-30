/* @layer bridge-wasm @kind logic */
const settledWithin = (work: Promise<unknown>, limitMs: number): Promise<boolean> => new Promise((resolve) => {
  const limit = setTimeout(() => resolve(false), limitMs);
  void work.finally(() => {
    clearTimeout(limit);
    resolve(true);
  });
});

export { settledWithin };
