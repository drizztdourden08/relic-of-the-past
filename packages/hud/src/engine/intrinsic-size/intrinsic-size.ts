/* @layer shared-hud @kind logic */
import { FLAT_MAGIC_SIZE, MAGIC_SIZE } from '../../layouts/element-sizes';
import { drawnTextSize, resolveTextContent, textIntrinsicSize } from '../resolve-text';
import { resolveValue } from '../../data/resolve-value';
import { SPRITE_BOX_BY_FILE, poseCanvasSize } from '@rotp/game-data';
import { FIXED_SIZES, HEART_SHAPE_SIZE, TILE_SIZE } from './intrinsic-size.constants';
import type { HudElementSpec } from '../../types/hud-node';
import type { MeasureContext } from '../engine.type';
import type { Size } from '../../layouts/geometry.type';

const spriteSize = (spec: Extract<HudElementSpec, { type: 'sprite' }>): Size => {
  const box = spec.box ?? (typeof spec.file === 'string' ? SPRITE_BOX_BY_FILE[spec.file] : undefined);
  return box ? { ...box } : { ...TILE_SIZE };
};

const shapeSize = (spec: Extract<HudElementSpec, { type: 'shape' }>): Size => {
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
