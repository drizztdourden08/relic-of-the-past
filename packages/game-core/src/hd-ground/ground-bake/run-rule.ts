/* @layer bridge-wasm @kind logic */
import type { BakeRule, BakeWork } from './ground-bake.type';

type PixelBox = readonly [x: number, y: number, width: number, height: number];

const runRule = ({ passes, bake, home }: BakeWork, { pass, to, reads }: BakeRule, scissor: PixelBox): void => {
  const { width, height, kinds, layers } = bake;
  const textures = pass === 'sort' ? { u_kinds: kinds } : Object.fromEntries(reads.map((name) => [`u_${name}`, layers[name].texture]));
  passes[pass].run({ target: layers[to], box: [0, 0, width, height], scissor, textures, vectors: { u_size: [width, height], u_home: home } });
};

export { runRule };
