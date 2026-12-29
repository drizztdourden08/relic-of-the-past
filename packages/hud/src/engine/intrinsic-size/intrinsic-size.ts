/* @layer shared-hud @kind logic */
import { FLAT_MAGIC_SIZE, MAGIC_SIZE } from '../../layouts/element-sizes';
import { drawnTextSize, resolveTextContent, textIntrinsicSize } from '../resolve-text';
import { HUD_ART } from '../../data/art';
import { resolveValue } from '../../data/resolve-value';
import { SPRITE_BOX_BY_FILE, poseCanvasSize } from '@rotp/game-data';
import { FIXED_SIZES, HEART_SHAPE_SIZE, TILE_SIZE } from './intrinsic-size.constants';
import type { HudElementSpec } from '../../types/hud-node';
import type { MeasureContext } from '../engine.type';
import type { Size } from '../../layouts/geometry.type';

const spriteSize = (spec: Extract<HudElementSpec, { type: 'sprite' }>): Size => {
  const { file, box: asked } = spec;
  const box = asked ?? (typeof file === 'string' ? HUD_ART[file] ?? SPRITE_BOX_BY_FILE[file] : undefined);
  return box ? { w: box.w, h: box.h } : { ...TILE_SIZE };
};

const shapeSize = (spec: Extract<HudElementSpec, { type: 'shape' }>): Size => {
  const drawn = spec.pictures && HUD_ART[spec.pictures.full];
  if (drawn) return { w: drawn.w, h: drawn.h };
  if (spec.shape === 'heart') return { ...HEART_SHAPE_SIZE };
  return spec.look === 'flat' ? { ...FLAT_MAGIC_SIZE } : { ...MAGIC_SIZE };
};

const heroSize = (spec: Extract<HudElementSpec, { type: 'hero' }>, ctx: MeasureContext): Size => {
  const { width, height } = poseCanvasSize();
  const zoom = resolveValue(spec.zoom, ctx.scope ?? {});
  return { w: width * zoom, h: height * zoom };
};

const textSize = (spec: Extract<HudElementSpec, { type: 'text' }>, ctx: MeasureContext): Size => {
  const text = resolveTextContent(spec, ctx.scope ?? {}, ctx.words);
  return ctx.menu ? drawnTextSize(text, spec) : textIntrinsicSize(text, spec.face);
};

const intrinsicSize = (spec: HudElementSpec, ctx: MeasureContext = {}): Size => {
  if (spec.type === 'shape') return shapeSize(spec);
  if (spec.type === 'sprite') return spriteSize(spec);
  if (spec.type === 'text') return textSize(spec, ctx);
  if (spec.type === 'hero') return heroSize(spec, ctx);
  return { ...FIXED_SIZES[spec.type] };
};

export { intrinsicSize };
