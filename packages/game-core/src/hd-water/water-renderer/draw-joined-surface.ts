/* @layer bridge-wasm @kind logic */
import type { WaterField } from '../water-field';
import { numberTexture } from '../water-field';
import { ENTRY_COUNT } from '../water-ground';
import type { WaterPlace } from '../water-ground';
import { paletteTexture } from './palette-texture';
import { partScissor } from './part-scissor';
import { surfaceInputs } from './surface-inputs';
import type { SurfaceDraw, WaterGl } from './water-renderer.type';

const drawJoinedSurface = (water: WaterGl, draw: SurfaceDraw, place: WaterPlace, { field, ripples }: { field: WaterField; ripples: WebGLTexture | null }): void => {
  const { scene, pass, target, isScreen } = draw, { width, height } = scene.mask, whole = { target, isFlipped: target.framebuffer === null, box: [0, 0, width, height] as const };
  if (isScreen) pass.run({ ...whole, ...surfaceInputs(water, { ...draw, strength: 0 }, { place, field, ripples, isFirst: true }) });
  for (const part of place.ground.parts ?? []) {
    const scissor = partScissor(part, place, scene, target);
    if (!scissor) continue;
    const palette = part.area === scene.area ? scene.colors.palette : part.palette;
    paletteTexture(water.gl, palette, water.palette);
    numberTexture(water.gl, { data: part.kinds.classes, width: ENTRY_COUNT, height: 1 }, water.kinds);
    const own = { ...draw, scene: { ...scene, colors: { ...scene.colors, palette } } };
    pass.run({ ...whole, scissor, ...surfaceInputs(water, own, { place, field: { ...field, kinds: water.kinds }, ripples, isFirst: false }) });
  }
};

export { drawJoinedSurface };
