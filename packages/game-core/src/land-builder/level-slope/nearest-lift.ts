/* @layer bridge-wasm @kind logic */
const nearestLift = (lifts: readonly (number | null)[], at: number): number => {
  for (let away = 0; away < lifts.length; away += 1) {
    const before = lifts[at - away] ?? null, after = lifts[at + away] ?? null;
    if (before !== null || after !== null) return before ?? after ?? 0;
  }
  return 0;
};

export { nearestLift };
