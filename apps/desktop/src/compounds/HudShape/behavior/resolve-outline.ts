/* @layer renderer-hud @kind logic */
import { resolveValue } from '@rotp/hud';
import type { HudShapeOutline } from '@rotp/hud';
import type { DrawnOutline } from '../HudShape.type';

const resolveOutline = (
  outline: HudShapeOutline | undefined, scope: Readonly<Record<string, number>>,
): DrawnOutline | undefined => {
  if (!outline) return undefined;
  const reached = resolveValue(outline.of ?? 0, scope);
  const falling = [...outline.steps].sort((a, b) => b.from - a.from);
  const step = falling.find(({ from }) => reached >= from) ?? falling.at(-1);
  if (!step) return undefined;
  return {
    width: resolveValue(outline.width, scope),
    color: step.color,
    rimWidth: resolveValue(outline.rimWidth ?? 0, scope),
  };
};

export { resolveOutline };
