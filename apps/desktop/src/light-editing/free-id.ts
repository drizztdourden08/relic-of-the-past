/* @layer renderer-app @kind logic */
const freeId = (stem: string, taken: readonly { id: string }[]): string => {
  const used = new Set(taken.map(({ id }) => id));
  let number = taken.length + 1;
  while (used.has(`${stem}-${String(number)}`)) number += 1;
  return `${stem}-${String(number)}`;
};

export { freeId };
