/* @layer renderer-components @kind logic */
import type { HudLayout } from '@rotp/hud';
import type { PartRename } from './part-view.type';

const renamedPart = (before: HudLayout, after: HudLayout): PartRename | null => {
  const old = Object.entries(before.parts ?? {});
  const next = Object.entries(after.parts ?? {});
  const moved = old.flatMap(([from, part], at) => {
    const [to, same] = next[at] ?? [from, part];
    return from === to ? [] : [{ from, to, isSame: JSON.stringify(part) === JSON.stringify(same) }];
  });
  const [only] = moved;
  if (!only?.isSame || moved.length > 1 || old.length !== next.length) return null;
  return { from: only.from, to: only.to };
};

export { renamedPart };
