/* @layer renderer-components @kind logic */
import { partNameOfKey } from '../layout-roots';
import { partUses } from '../part-edits';
import type { HudLayout } from '@rotp/hud';
import type { PartPath } from './part-view.type';

const findPath = (layout: HudLayout, name: string, seen: readonly string[] = []): PartPath => {
  const uses = partUses(layout, name).map((place) => ({ place, host: partNameOfKey(place.rootKey) }));
  const direct = uses.find(({ host }) => host === null);
  if (direct) return [direct.place];
  for (const { place, host } of uses) {
    const above = host === null || seen.includes(host) ? [] : findPath(layout, host, [...seen, name]);
    if (above.length > 0) return [...above, place];
  }
  return [];
};

export { findPath };
