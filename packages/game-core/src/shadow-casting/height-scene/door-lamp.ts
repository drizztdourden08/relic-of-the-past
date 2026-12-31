/* @layer bridge-wasm @kind logic */
import { DOOR_LAMP } from './height-scene.constants';
import type { GroundBase, SceneDraft } from './height-scene.type';
import type { SceneLamp } from './scene-lamp.type';

const doorLamp = (lamp: SceneLamp, { width, height, footing, rise }: SceneDraft, { heights, faces }: GroundBase): SceneLamp => {
  const col = Math.floor(lamp.x), cell = lamp.y * width + col, isOnObject = (footing[cell] ?? 0) > 0;
  const foot = isOnObject ? footing[cell] ?? 0 : lamp.y + (faces?.[cell] ?? 0);
  const groundAt = (y: number): number => heights[Math.min(height - 1, Math.round(y)) * width + col] ?? 0;
  const up = isOnObject ? rise[cell] ?? 0 : Math.max(0, groundAt(lamp.y) - groundAt(foot + DOOR_LAMP.before));
  const y = Math.min(height - 1, Math.max(lamp.y, foot) + Math.min(DOOR_LAMP.farthest, DOOR_LAMP.before + up * DOOR_LAMP.lean));
  return { ...lamp, y, height: groundAt(y) + up + DOOR_LAMP.height, radius: lamp.radius + up };
};

export { doorLamp };
