/* @layer bridge-wasm @kind logic */
const groundColored = (palette: Uint16Array, ground: ReadonlySet<number>): Uint8Array => {
  const colors = new Set([...ground].filter((entry) => entry > 0).map((entry) => palette[entry]));
  return Uint8Array.from(palette, (color, entry) => (ground.has(entry) || (entry > 0 && colors.has(color)) ? 1 : 0));
};

export { groundColored };
