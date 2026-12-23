/* @layer shared-game @kind logic */
const sameJson = (a: unknown, b: unknown): boolean => JSON.stringify(a) === JSON.stringify(b);

export { sameJson };
