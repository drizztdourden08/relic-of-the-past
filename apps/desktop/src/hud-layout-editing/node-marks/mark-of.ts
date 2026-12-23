/* @layer renderer-components @kind logic */
import { baseId } from './base-id';
import { markedIds } from './marked-ids';
import type { HudLayout } from '@rotp/hud';
import type { NodeMark } from './node-marks.type';

const markOf = (doc: HudLayout, own: ReadonlySet<string>, toggle: (id: string) => void): NodeMark => {
  const all = new Set(own.size > 0 ? markedIds(doc.screen, own) : []);
  return {
    isOn: (id) => all.has(baseId(id)),
    isInherited: (id) => all.has(baseId(id)) && !own.has(baseId(id)),
    toggle,
  };
};

export { markOf };
