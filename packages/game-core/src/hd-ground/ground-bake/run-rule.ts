/* @layer bridge-wasm @kind logic */
import { CHANNELS } from './ground-bake.constants';
import type { BakeRule, BakeWork, PixelBox } from './ground-bake.type';

const flagOf = (isOn: boolean): number => (isOn ? 1 : 0);

const texturesFor = ({ kinds, wallInks, surface, layers }: BakeWork['bake'], { pass, reads }: BakeRule): Record<string, WebGLTexture> => {
  if (pass === 'sort') return { u_kinds: kinds };
  return { u_surface: surface, u_entries: wallInks, ...Object.fromEntries(reads.map((name) => [`u_${name}`, layers[name].texture])) };
};

const writeOnly = (gl: WebGL2RenderingContext, writes: string): void => {
  const [red, green, blue, alpha] = CHANNELS.map((channel) => writes.includes(channel)) as [boolean, boolean, boolean, boolean];
  gl.colorMask(red, green, blue, alpha);
};

const runRule = ({ gl, passes, bake, home }: BakeWork, rule: BakeRule, scissor: PixelBox): void => {
  const { width, height, hasSand, isRoom, layers } = bake, { pass, to, writes = 'rgba' } = rule;
  writeOnly(gl, writes);
  passes[pass].run({
    target: layers[to], box: [0, 0, width, height], scissor, textures: texturesFor(bake, rule), vectors: { u_size: [width, height], u_home: home },
    floats: { u_isAside: flagOf(rule.isAside === true), u_hasSand: flagOf(hasSand), u_isRoom: flagOf(isRoom) },
  });
  writeOnly(gl, 'rgba');
};

export { runRule };
