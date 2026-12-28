/* @layer renderer-components @kind constants */
import type { ToolInput, ToolResult } from './apply-tool.type';
import { fillHits } from './fill-hits';
import { mirrorCell } from './mirror-cell';
import { setPixels } from './set-pixels';
import type { StudioTool } from './studio-art.type';

const ACTIONS: Readonly<Record<StudioTool, (input: ToolInput) => ToolResult>> = {
  pencil: ({ art, hit, color }) => ({ art: setPixels(art, [hit], color) }),
  erase: ({ art, hit }) => ({ art: setPixels(art, [hit], 0) }),
  fill: ({ art, layout, point, color, fresh }) => (fresh ? { art: setPixels(art, fillHits(layout, art, point), color) } : {}),
  pick: ({ art, hit }) => ({ color: art.cells[hit.cell]?.[hit.index] ?? 0 }),
  select: () => ({}),
  mirror: ({ art, hit, fresh }) => (fresh ? { art: mirrorCell(art, hit.cell) } : {}),
};

export { ACTIONS };
