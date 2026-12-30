/* @layer bridge-wasm @kind logic */
import type { LightFlicker } from '../../shadow-casting-types';

const seedOf = (id: string): number => Array.from(id).reduce((sum, letter) => (sum * 31 + letter.charCodeAt(0)) % 9973, 7);

const flickerOf = (id: string, { amount, speed }: LightFlicker, time: number): number => {
  const at = (time / 1000) * speed + seedOf(id);
  const wave = Math.sin(at * 6.1) * 0.45 + Math.sin(at * 13.7 + 1.9) * 0.33 + Math.sin(at * 29.3 + 4.1) * 0.22;
  return 1 + amount * wave;
};

export { flickerOf };
