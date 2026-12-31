/* @layer bridge-wasm @kind logic */
import { ASH_FLAKE, SNOW_FLAKE, WIND } from './snow-fall.constants';
import type { FallFrame, Flake } from './snow-fall.type';

const moveFlake = (flake: Flake, { scene: { cover }, seconds, steps, wind }: FallFrame): void => {
  const isAsh = cover === 'ash', across = wind.x * (isAsh ? ASH_FLAKE.wind : SNOW_FLAKE.wind) + Math.sin(seconds * WIND.speed) * WIND.sway;
  for (let step = 0; step < steps; step += 1) {
    const lift = isAsh ? Math.max(0, Math.sin(seconds * ASH_FLAKE.liftSpeed + flake.x * ASH_FLAKE.liftPlace + flake.tone * ASH_FLAKE.liftTone) - ASH_FLAKE.liftFrom) * ASH_FLAKE.lift : 0;
    flake.z -= flake.fall - lift;
    flake.turn += isAsh ? ASH_FLAKE.turns : SNOW_FLAKE.turns;
    flake.x += (across + Math.sin(flake.turn) * flake.sway) * (isAsh ? 1 : SNOW_FLAKE.slow + flake.shape * SNOW_FLAKE.bySize);
    flake.y += wind.y * WIND.down * WIND.share;
  }
};

export { moveFlake };
