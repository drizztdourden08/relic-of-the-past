/* @layer bridge-wasm @kind logic */
import { createLayer, movedLayer } from '../../shadow-casting/gl-passes';
import type { Layer } from '../../shadow-casting/gl-passes';
import { rectMoved, rectShared, rectsWithout } from '../../shadow-casting/joined-land';
import type { Rect } from '../../shadow-casting/joined-land';
import { TILE_PX } from '../../shadow-casting/area-tiles';
import { clearBox, dropBake, runRule } from '../ground-bake';
import type { GroundBake, GroundPasses, LayerName } from '../ground-bake';
import type { BakeJob, JoinedBake, JoinedState } from './create-joined-bake.type';
import { emptyNumbers } from './empty-numbers';
import { jobsOver } from './jobs-over';
import { JOB_PIXELS_PER_PICTURE } from './joined-ground.constants';
import type { JoinedGround, JoinedPart } from './joined-ground.type';
import { layPart } from './lay-part';
import { openJoinedBake } from './open-joined-bake';

const boxOf = ({ left, top, right, bottom }: Rect): [number, number, number, number] => [left, top, right - left, bottom - top];

const createJoinedBake = (gl: WebGL2RenderingContext, passes: GroundPasses): JoinedBake => {
  const now: JoinedState = { bake: null, window: null, laid: new Map(), jobs: [], isWhole: false, spares: new Map() };

  const run = (budget: number): void => {
    const { bake, window } = now;
    let left = budget;
    while (bake && window && now.jobs.length > 0 && left > 0) {
      const { rule, box } = now.jobs.shift() as BakeJob, size = boxOf(box);
      if (rule) runRule({ gl, passes, bake, home: [window.left, window.top] }, rule, size);
      else clearBox(gl, bake, size);
      left -= rule ? size[2] * size[3] : 0;
    }
  };

  const drop = (): void => {
    if (now.bake) dropBake(gl, now.bake);
    for (const { framebuffer, texture } of now.spares.values()) {
      gl.deleteFramebuffer(framebuffer);
      gl.deleteTexture(texture);
    }
    now.spares.clear();
    Object.assign(now, { bake: null, window: null, laid: new Map(), jobs: [], isWhole: false });
  };

  const moveLayers = (bake: GroundBake, across: number, down: number): void => {
    const moved = (layer: Layer): Layer => (layer.width === 1 ? layer : movedLayer(gl, now.spares, { layer, sort: 'colors', across, down, create: () => createLayer(gl, layer.width, layer.height) }));
    for (const name of Object.keys(bake.layers) as LayerName[]) bake.layers[name] = moved(bake.layers[name]);
    for (const [texture, isWide] of [[bake.kinds, false], [bake.entries, false], [bake.clean, false], [bake.wallInks, false], [bake.surface, true]] as const) emptyNumbers(gl, { width: bake.width, height: bake.height, isWide }, texture);
  };

  const opened = ({ window, parts, isRoom = false }: JoinedGround): GroundBake | null => {
    const settings = parts[0]?.ground.surface.parts, { bake, window: before } = now, width = window.right - window.left, height = window.bottom - window.top;
    if (!settings) return null;
    const overlap = before && rectShared(before, window);
    if (bake && before && overlap && bake.width === width && bake.height === height) return bake;
    drop();
    now.bake = openJoinedBake(gl, window, settings, isRoom);
    return now.bake;
  };

  const place = (bake: GroundBake, { window, parts }: JoinedGround): void => {
    const whole: Rect = { left: 0, top: 0, right: bake.width, bottom: bake.height }, before = now.window, hasMoved = before !== null && before !== window;
    const [across, down] = before ? [window.left - before.left, window.top - before.top] : [0, 0];
    if (hasMoved) {
      run(Infinity);
      moveLayers(bake, across, down);
    }
    now.window = window;
    const kept = before && rectMoved(whole, -across, -down), rectOf = ({ home, ground }: JoinedPart): Rect | null => rectShared(whole, rectMoved({ left: 0, top: 0, right: ground.width, bottom: ground.height }, home[0] - window.left, home[1] - window.top));
    const fresh: Rect[] = before ? [...rectsWithout(whole, kept)] : [whole];
    for (const part of parts) {
      const known = now.laid.get(part.key), box = rectOf(part), isSame = known?.ground === part.ground && known.version === part.version;
      if (!box || (isSame && !hasMoved)) continue;
      layPart(gl, bake, part, window);
      if (isSame) continue;
      const { changed, home } = part, isPatch = known?.ground === part.ground && known.version + 1 === part.version && changed !== null;
      fresh.push(isPatch ? rectMoved({ left: changed.left * TILE_PX, top: changed.top * TILE_PX, right: changed.right * TILE_PX, bottom: changed.bottom * TILE_PX }, home[0] - window.left, home[1] - window.top) : box);
    }
    now.laid = new Map(parts.map(({ key, ground, version }) => [key, { ground, version }]));
    if (fresh.includes(whole)) now.jobs = [...jobsOver(bake, whole)];
    else for (const part of fresh) now.jobs.push(...jobsOver(bake, part));
  };

  return {
    follow: (joined) => {
      const bake = opened(joined);
      if (!bake) return null;
      bake.hasSand = joined.parts.some(({ ground }) => ground.surface.hasSand);
      const isSame = joined.window === now.window && joined.parts.length === now.laid.size && joined.parts.every(({ key, ground, version }) => now.laid.get(key)?.ground === ground && now.laid.get(key)?.version === version);
      if (!isSame) place(bake, joined);
      run(JOB_PIXELS_PER_PICTURE);
      now.isWhole ||= now.jobs.length === 0;
      return now.isWhole ? bake : null;
    },
    dispose: drop,
  };
};

export { createJoinedBake };
