/* @layer bridge-wasm @kind logic */
interface BrowRules {
  width: number;
  cliffs: readonly number[];
  isBrow: Uint8Array;
  wanted: Float32Array;
  reach: number;
  isOwn: boolean;
}

const spreadBrow = (levels: Float32Array, { width, cliffs, isBrow, wanted, reach, isOwn }: BrowRules): void => {
  const ways = [1, -1, width, -width];
  const levelBeside = (at: number): number | undefined => {
    const beside = ways.flatMap((way) => (isOwn && isBrow[at + way] !== 1 ? [] : [levels[at + way]]));
    return beside.includes(wanted[at]) ? wanted[at] : beside.find((level) => level === Infinity);
  };
  const isOpen = (at: number): boolean => Number.isNaN(levels[at] ?? 0) && isBrow[at] === 1;
  let edge: readonly number[] = cliffs.filter(isOpen);
  for (let round = 0; round < reach && edge.length > 0; round += 1) {
    const found = edge.flatMap((at) => {
      const level = levelBeside(at);
      return level === undefined ? [] : [{ at, level }];
    });
    for (const { at, level } of found) levels[at] = level;
    edge = [...new Set(found.flatMap(({ at }) => ways.map((way) => at + way)))].filter(isOpen);
  }
};

export { spreadBrow };
