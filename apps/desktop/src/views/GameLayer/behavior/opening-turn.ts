/* @layer renderer-components @kind logic */
const turns = { last: Promise.resolve() };

const openingTurn = (): Promise<void> => {
  turns.last = turns.last.then(() => new Promise((resolve) => { requestAnimationFrame(() => { resolve(); }); }));
  return turns.last;
};

export { openingTurn };
