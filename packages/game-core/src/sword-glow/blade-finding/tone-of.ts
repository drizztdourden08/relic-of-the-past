/* @layer bridge-wasm @kind logic */
import { CHANNEL } from '../sword-glow.constants';
import type { Tone } from '../sword-glow.type';

const toneOf = (word: number): Tone => {
  const channels = [0, 1, 2].map((at) => ((word >> (at * CHANNEL.bits)) & CHANNEL.most) / CHANNEL.most), most = Math.max(...channels, 1 / CHANNEL.most);
  const [red = 0, green = 0, blue = 0] = channels.map((value) => value / most);
  return [red, green, blue];
};

export { toneOf };
