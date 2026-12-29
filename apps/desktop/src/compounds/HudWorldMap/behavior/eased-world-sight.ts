/* @layer renderer-hud @kind logic */
import type { WorldMapSight } from '@rotp/game-core';
import { EASE_MS, SMALLEST_STEP } from '../HudWorldMap.constants';

const easedWorldSight = (now: WorldMapSight | null, wish: WorldMapSight, passed: number): WorldMapSight => {
  if (!now) return wish;
  const part = 1 - Math.exp(-passed / EASE_MS);
  const near = (from: number, to: number): number => (Math.abs(to - from) < SMALLEST_STEP ? to : from + (to - from) * part);
  return { x: near(now.x, wish.x), y: near(now.y, wish.y), tall: Math.exp(near(Math.log(now.tall), Math.log(wish.tall))) };
};

export { easedWorldSight };
