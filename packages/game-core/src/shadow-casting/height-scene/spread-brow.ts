/* @layer bridge-wasm @kind logic */
interface BrowRules {
  width: number;
  cliffs: readonly number[];
  isBrow: Uint8Array;
  wanted: Float32Array;
  reach: number;
}

const spreadBrow = (levels: Float32Array, { width, cliffs, isBrow, wanted, reach }: BrowRules): void => {
  const ways = [1, -1, width, -width];
  const isTop = (level: number | undefined, at: number): boolean => level === wanted[at] || level === Infinity;
  let edge: readonly number[] = cliffs;
  for (let round = 0; round < reach && edge.length > 0; round += 1) {
    const found = edge.filter((at) => Number.isNaN(levels[at] ?? 0) && isBrow[at] === 1 && ways.some((way) => isTop(levels[at + way], at)));
    const next = new Set<number>();
    for (const at of found) {
      levels[at] = ways.some((way) => levels[at + way] === wanted[at]) ? wanted[at] ?? 0 : Infinity;
      for (const way of ways) next.add(at + way);
    }
    edge = [...next];
  }
};

export { spreadBrow };
