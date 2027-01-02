/* @layer bridge-wasm @kind logic */
import { fitFineLayer } from '../gl-passes';
import type { SceneWindow } from '../height-scene';
import { BEAM_REACH, BEAM_SIDE, SUN_FACES } from './renderer.constants';
import type { Renderer } from './renderer-state.type';
import type { LightColor, RoomDay, SceneSlot } from './renderer.type';

const times = (color: LightColor, share: number, tint: LightColor = [1, 1, 1]): number[] => color.map((part, at) => part * share * (tint[at] ?? 1));

const sunAt = ([across, down]: SceneWindow['faces'], { way, rise }: RoomDay): { share: number; lean: number; steep: number } => {
  const into = way[0] * across + way[1] * down, along = across === 0 ? way[0] : way[1];
  const part = Math.min(1, Math.max(0, (into - SUN_FACES.from) / (SUN_FACES.full - SUN_FACES.from))), deep = Math.max(into, SUN_FACES.from);
  return {
    share: part * part * (3 - 2 * part), lean: Math.max(-SUN_FACES.widest, Math.min(SUN_FACES.widest, along / deep)),
    steep: Math.min(SUN_FACES.steepest, rise / deep),
  };
};

const boxOf = ({ x, y, faces: [across, down], foot, halfWidth }: SceneWindow, { width, height }: { width: number; height: number }) => {
  const wide = halfWidth + BEAM_SIDE;
  const near = foot - BEAM_REACH.behind, far = foot + BEAM_REACH.ahead;
  const along = across === 0 ? x : y, sign = across + down;
  const [from, to] = [sign * near, sign * far].sort((one, other) => one - other);
  const cut = (value: number, size: number): number => Math.min(size, Math.max(0, Math.round(value)));
  const [left, right] = across === 0 ? [along - wide, along + wide] : [from ?? 0, to ?? 0];
  const [top, bottom] = across === 0 ? [from ?? 0, to ?? 0] : [along - wide, along + wide];
  return [cut(left, width), cut(top, height), Math.max(0, cut(right, width) - cut(left, width)), Math.max(0, cut(bottom, height) - cut(top, height))] as const;
};

const bakeBeams = ({ gl, passes }: Renderer, { scene, textures, layers, baked }: SceneSlot, day: RoomDay): void => {
  if (!scene) return;
  const key = Object.values(day).join();
  if (baked.beams === key) return;
  const { width, height } = scene;
  const target = layers.beams = fitFineLayer(gl, layers.beams, width, height);
  gl.bindFramebuffer(gl.FRAMEBUFFER, target.framebuffer);
  gl.clearColor(0, 0, 0, 1);
  gl.clear(gl.COLOR_BUFFER_BIT);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE);
  for (const window of scene.windows) {
    const { x, y, faces, foot, doorway, hasGlass, gain, color, share } = window, sun = sunAt(faces, day);
    passes.beam.run({
      target, box: [0, 0, width, height], scissor: boxOf(window, { width, height }),
      textures: { u_surface: textures.surface, u_plan: textures.plan, u_glass: textures.glass },
      vectors: { u_size: [width, height], u_face: faces, u_middle: [x, y], u_sunlight: times(day.sun, share * gain * sun.share), u_skylight: times(day.sky, share, color), u_doorlight: [...day.door] },
      floats: { u_foot: foot, u_doorway: doorway, u_lean: sun.lean, u_steep: sun.steep, u_soft: day.soft, u_hasGlass: hasGlass && sun.share > 0 ? 1 : 0 },
    });
  }
  gl.disable(gl.BLEND);
  baked.beams = key;
};

export { bakeBeams };
