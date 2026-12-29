/* @layer shared-together @kind logic */
const wordBytes = (value: number): [number, number] => [value & 0xff, (value >> 8) & 0xff];

export { wordBytes };
