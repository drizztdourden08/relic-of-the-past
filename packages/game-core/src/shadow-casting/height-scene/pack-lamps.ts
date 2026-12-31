/* @layer bridge-wasm @kind logic */
import { doorLamp } from './door-lamp';
import type { GroundBase, SceneDraft } from './height-scene.type';
import type { SceneLamp } from './scene-lamp.type';

const packLamps = (lamps: readonly SceneLamp[], draft: SceneDraft, base: GroundBase): SceneLamp[] => {
  const { width, height } = draft;
  const inside = (value: number, size: number): number => Math.min(size - 1, Math.max(0, Math.round(value)));
  const groundAt = ({ x, y }: SceneLamp): number => base.heights[inside(y, height) * width + inside(x, width)] ?? 0;
  return lamps.map((lamp) => (lamp.isDoor ? doorLamp(lamp, draft, base) : { ...lamp, height: lamp.height + groundAt(lamp) }));
};

export { packLamps };
