/* @layer bridge-wasm @kind logic */
import { fitFineLayer, fitLayer } from '../gl-passes';
import type { Layer } from '../gl-passes';
import type { Renderer } from './renderer-state.type';
import type { ShownPlace } from './renderer.type';
import { seamShare } from './seam-share';

const bakeSeam = ({ gl, passes }: Renderer, part: ShownPlace, shown: readonly ShownPlace[]): void => {
  const { slot, scene, place } = part, { layers, textures, baked } = slot, { light } = layers;
  const other = shown.find((beside) => beside.slot !== slot), besideLight = other?.slot.layers.light;
  const share = other ? seamShare(part, other) : 0;
  if (!light || !other || !besideLight || share <= 0) {
    baked.seam = '';
    return;
  }
  const left = place.left - other.place.left, top = place.top - other.place.top;
  const key = [baked.light, other.slot.baked.light, left, top, share].join();
  if (baked.seam === key) return;
  const size = [scene.width, scene.height] as const, theirs = other.slot.textures;
  const mixed = (target: Layer, own: WebGLTexture, besideOwn: WebGLTexture, isShape: number): void => passes.seam.run({
    target, box: [0, 0, ...size],
    textures: { u_own: own, u_besideOwn: besideOwn, u_marks: textures.marksAndLand, u_besideMarks: theirs.marksAndLand, u_surface: textures.surface, u_besideSurface: theirs.surface },
    vectors: { u_size: size, u_beside: [left, top, left + other.scene.width, top + other.scene.height] }, floats: { u_share: share, u_isShape: isShape },
  });
  mixed(layers.seam = fitLayer(gl, layers.seam, light.width, light.height), light.texture, besideLight.texture, 0);
  mixed(layers.shape = fitFineLayer(gl, layers.shape, ...size), textures.surface, theirs.surface, 1);
  baked.seam = key;
};

export { bakeSeam };
