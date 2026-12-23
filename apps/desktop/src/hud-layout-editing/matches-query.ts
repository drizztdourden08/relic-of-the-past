/* @layer renderer-components @kind logic */
const matchesQuery = (query: string, texts: readonly string[]): boolean => {
  const words = query.trim().toLocaleLowerCase();
  return texts.some((text) => text.toLocaleLowerCase().includes(words));
};

export { matchesQuery };
