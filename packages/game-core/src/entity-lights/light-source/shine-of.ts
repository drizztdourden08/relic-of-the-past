/* @layer bridge-wasm @kind logic */
import type { EntityLightProject } from '../../entity-light-types';
import type { MovingLight } from '../../shadow-casting/moving-lights';
import type { Burning, EffectGlow } from './light-source.type';

const lightOf = (id: string, { light, spot, way, carrier, ground, share }: Burning, project: EntityLightProject): MovingLight | null => {
  if (light.kind === null) return null;
  const ahead = light.spot.ahead;
  const x = spot.x + (way?.[0] ?? 0) * ahead, y = spot.y + (way?.[1] ?? 0) * ahead;
  const foot = Math.max(ground + (way?.[1] ?? 0) * ahead, y);
  return { id, kind: light.kind, x, y: foot, lift: foot - y + light.spot.up, way, share: share * project.strength, carrier };
};

const glowOf = (id: string, { light, spot, carrier, share }: Burning, project: EntityLightProject): EffectGlow | null => {
  const { glow } = light;
  if (!glow) return null;
  return {
    id, carrier, x: spot.x, y: spot.y, radius: spot.radius + glow.spread, color: glow.color,
    strength: glow.strength * share * project.glowStrength, effect: glow.effect,
  };
};

const shineOf = (id: string, burning: Burning, project: EntityLightProject): { light: MovingLight | null; glow: EffectGlow | null } => ({
  light: lightOf(id, burning, project), glow: glowOf(id, burning, project),
});

export { shineOf };
