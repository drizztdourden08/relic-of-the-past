/* @layer bridge-wasm @kind logic */
import type { BakeRule, BakeWork } from './ground-bake.type';

type PixelBox = readonly [x: number, y: number, width: number, height: number];

const runRule = ({ gl, passes, bake, home }: BakeWork, { pass, to, reads, isAside = false }: BakeRule, scissor: PixelBox): void => {
  const { width, height, kinds, layers } = bake;
  const textures = pass === 'sort' ? { u_kinds: kinds } : Object.fromEntries(reads.map((name) => [`u_${name}`, layers[name].texture]));
  if (isAside) gl.colorMask(false, false, true, false);
  passes[pass].run({ target: layers[to], box: [0, 0, width, height], scissor, textures, vectors: { u_size: [width, height], u_home: home }, floats: { u_isAside: isAside ? 1 : 0 } });
  if (isAside) gl.colorMask(true, true, true, true);
};

export { runRule };
