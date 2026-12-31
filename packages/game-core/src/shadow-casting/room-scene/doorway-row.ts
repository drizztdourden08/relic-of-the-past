/* @layer bridge-wasm @kind logic */
const doorwayRow = (y: number, down: number, out: number): number => y - down * out - (down > 0 ? 1 : 0);

export { doorwayRow };
