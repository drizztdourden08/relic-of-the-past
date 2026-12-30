/* @layer bridge-wasm @kind logic */
import type { EntityLights } from '../../entity-light-types';
import type { MovingLight } from '../../shadow-casting/moving-lights';
import type { SpriteGlow } from '../../shadow-casting/renderer';
import type { Burning } from './light-source.type';
import { ownKindId } from './own-kind-id';

const lightOf = (id: string, { light, spot, way, carrier, ground, share }: Burning, entities: EntityLights): MovingLight | null => {
  const kind = ownKindId(light);
  if (kind === null) return null;
  const ahead = light.spot.ahead;
  const x = spot.x + (way?.[0] ?? 0) * ahead, y = spot.y + (way?.[1] ?? 0) * ahead;
  const foot = Math.max(ground + (way?.[1] ?? 0) * ahead, y);
  return { id, kind, x, y: foot, lift: foot - y + light.spot.up, way, share: share * entities.strength, carrier };
};

const glowOf = (id: string, { light, spot, carrier, share }: Burning, entities: EntityLights): SpriteGlow | null => {
  const { glow } = light;
  if (!glow) return null;
  return {
    id, carrier, x: spot.x, y: spot.y, radius: spot.radius + glow.spread, color: glow.color,
    strength: glow.strength * share * entities.glowStrength, effect: glow.effect,
  };
};

const shineOf = (id: string, burning: Burning, entities: EntityLights): { light: MovingLight | null; glow: SpriteGlow | null } => ({
  light: lightOf(id, burning, entities), glow: glowOf(id, burning, entities),
});

export { shineOf };
