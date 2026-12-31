/* @layer bridge-wasm @kind logic */
import type { EntityLights } from '../../entity-light-types';
import type { MovingLight } from '../../shadow-casting/moving-lights/moving-lights.type';
import type { SpriteGlow } from '../../shadow-casting/renderer';
import { faintKindId } from './faint-kind-id';
import { GUARD_LAMP, WIDEST_HAND_PX } from './light-source.constants';
import type { Burning, ShineIn } from './light-source.type';
import { ownKindId } from './own-kind-id';

const lightOf = (id: string, { light, spot, way, carrier, ground, share }: Burning, { entities, isDark }: ShineIn): MovingLight | null => {
  const kind = (isDark ? faintKindId(light) : null) ?? ownKindId(light);
  if (kind === null) return null;
  const ahead = light.spot.ahead;
  const x = spot.x + (way?.[0] ?? 0) * ahead, y = spot.y + (way?.[1] ?? 0) * ahead;
  const foot = Math.max(ground + (way?.[1] ?? 0) * ahead, y);
  return { id, kind, x, y: foot, lift: foot - y + light.spot.up, way, share: share * entities.strength, carrier, isItself: light.isItself, isPlain: light.isCarried === true || light.kind === GUARD_LAMP };
};

const glowOf = (id: string, { light, spot, way, carrier, share }: Burning, entities: EntityLights): SpriteGlow | null => {
  const { glow } = light;
  if (!glow) return null;
  const beside = Math.min(light.spot.ahead, WIDEST_HAND_PX);
  return {
    id, carrier, x: spot.x + (way?.[0] ?? 0) * beside, y: spot.y + (way?.[1] ?? 0) * beside, radius: spot.radius + glow.spread, color: glow.color,
    strength: glow.strength * share * entities.glowStrength, effect: glow.effect,
  };
};

const shineOf = (id: string, burning: Burning, where: ShineIn): { light: MovingLight | null; glow: SpriteGlow | null } => ({
  light: lightOf(id, burning, where), glow: glowOf(id, burning, where.entities),
});

export { shineOf };
