/* @layer bridge-wasm @kind logic */
const thickOnly = (isHole: Uint8Array, width: number, core: number): Uint8Array => {
  const thick = new Uint8Array(isHole.length), rows = isHole.length / width;
  const block = Array.from({ length: core * core }, (_, at) => Math.floor(at / core) * width + (at % core));
  for (const cell of isHole.keys()) {
    if ((cell % width) + core > width || Math.floor(cell / width) + core > rows) continue;
    if (block.every((step) => isHole[cell + step] === 1)) for (const step of block) thick[cell + step] = 1;
  }
  return thick;
};

const takeHole = (left: Uint8Array, width: number, first: number): number[] => {
  const hole = [first];
  left[first] = 0;
  for (const cell of hole) {
    const col = cell % width, beside = [col > 0 ? cell - 1 : -1, col < width - 1 ? cell + 1 : -1, cell - width, cell + width];
    const next = beside.filter((at) => left[at] === 1);
    for (const at of next) left[at] = 0;
    hole.push(...next);
  }
  return hole;
};

const widestHole = (isHole: Uint8Array, width: number, core: number): number[] => {
  const left = thickOnly(isHole, width, core);
  let widest: number[] = [];
  for (const first of left.keys()) {
    const hole = left[first] === 1 ? takeHole(left, width, first) : [];
    if (hole.length > widest.length) widest = hole;
  }
  return widest;
};

export { widestHole };
