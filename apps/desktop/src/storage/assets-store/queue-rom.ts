/* @layer renderer-lib @kind logic */
const tails = new Map<string, Promise<unknown>>();

const queueRom = <Result>(romFile: string, task: () => Promise<Result>): Promise<Result> => {
  const run = (tails.get(romFile) ?? Promise.resolve()).then(task);
  const tail = run.catch(() => undefined);
  tails.set(romFile, tail);
  void tail.then(() => {
    if (tails.get(romFile) === tail) tails.delete(romFile);
  });
  return run;
};

export { queueRom };
