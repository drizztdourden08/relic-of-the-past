/* @layer bridge-wasm @kind logic */
const colorOf = (hex: string, strength: number): [number, number, number] => {
  const value = parseInt(hex.slice(1), 16);
  const channel = (shift: number): number => (((value >> shift) & 255) / 255) * strength;
  return [channel(16), channel(8), channel(0)];
};

export { colorOf };
