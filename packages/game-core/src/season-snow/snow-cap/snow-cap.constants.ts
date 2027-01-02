/* @layer bridge-wasm @kind constants */
const CAP = { most: 2.3, perTick: 0.0042, usualFall: 0.3, fastest: 3, shaken: 0.35, moves: 0.12, rows: 7 } as const;
const PLANT = { depth: 6.4, rows: 11 } as const;
const SHAKE = { many: 4, z: 17, up: 0.55, spread: 0.55 } as const;

export { CAP, PLANT, SHAKE };
