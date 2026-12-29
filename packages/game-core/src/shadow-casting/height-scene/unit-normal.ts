/* @layer bridge-wasm @kind logic */
const unitNormal = (east: number, south: number, up: number): { normalX: number; normalY: number } => {
  const length = Math.hypot(east, south, up);
  return { normalX: east / length, normalY: south / length };
};

export { unitNormal };
