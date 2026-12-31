/* @layer bridge-wasm @kind logic */
import { CHANNELS } from './ground-bake.constants';
import type { BakeRule, BakeWork, PixelBox } from './ground-bake.type';

const runRule = ({ gl, passes, bake, home }: BakeWork, { pass, to, reads, isAside = false, writes = isAside ? 'b' : 'rgba' }: BakeRule, scissor: PixelBox): void => {
  const { width, height, kinds, entries, surface, hasSand, isRoom, layers } = bake;
  const textures: Record<string, WebGLTexture> = pass === 'sort' ? { u_kinds: kinds } : { u_surface: surface, u_entries: entries, ...Object.fromEntries(reads.map((name) => [`u_${name}`, layers[name].texture])) };
  const [red = true, green = true, blue = true, alpha = true] = CHANNELS.map((channel) => writes.includes(channel));
  gl.colorMask(red, green, blue, alpha);
  passes[pass].run({ target: layers[to], box: [0, 0, width, height], scissor, textures, vectors: { u_size: [width, height], u_home: home }, floats: { u_isAside: isAside ? 1 : 0, u_hasSand: hasSand ? 1 : 0, u_isRoom: isRoom ? 1 : 0 } });
  gl.colorMask(true, true, true, true);
};

export { runRule };
