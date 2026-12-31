/* @layer shared-game @kind logic */
const textLeaves = (table: unknown): readonly string[] => {
  if (typeof table === 'string') return [table];
  return typeof table === 'object' && table !== null ? Object.values(table).flatMap(textLeaves) : [];
};

export { textLeaves };
