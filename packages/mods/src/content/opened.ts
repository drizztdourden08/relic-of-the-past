/* @layer packages @kind logic */
const opened = (content: object | null): string[] => {
  if (content === null) throw new Error('The pack cannot be read.');
  return [];
};

export { opened };
