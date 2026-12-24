/* @layer renderer-components @kind logic */
const freshName = (stem: string, taken: readonly string[]): string => {
  const at = [...taken, ''].findIndex((_unused, index) => !taken.includes(`${stem}-${index + 1}`));
  return `${stem}-${at + 1}`;
};

export { freshName };
