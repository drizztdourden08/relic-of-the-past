/* @layer renderer-lib @kind logic */
const line: { last: Promise<unknown> } = { last: Promise.resolve() };

const inTurn = <T>(work: () => Promise<T>): Promise<T> => {
  const mine = line.last.then(work);
  line.last = mine.catch(() => undefined);
  return mine;
};

export { inTurn };
