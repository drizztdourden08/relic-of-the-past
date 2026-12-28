/* @layer renderer-components @kind logic */
import { fillHits } from './fill-hits';
import { mirrorCell } from './mirror-cell';
import { setPixels } from './set-pixels';
import type { PictureHit, PictureLayout, PicturePoint, StudioArt, StudioTool } from './studio-art.type';

type ToolInput = {
  tool: StudioTool;
  layout: PictureLayout;
  art: StudioArt;
  point: PicturePoint;
  hit: PictureHit;
  color: number;
  fresh: boolean;
};

type ToolResult = { art?: StudioArt; color?: number };

const ACTIONS: Readonly<Record<StudioTool, (input: ToolInput) => ToolResult>> = {
  pencil: ({ art, hit, color }) => ({ art: setPixels(art, [hit], color) }),
  erase: ({ art, hit }) => ({ art: setPixels(art, [hit], 0) }),
  fill: ({ art, layout, point, color, fresh }) => (fresh ? { art: setPixels(art, fillHits(layout, art, point), color) } : {}),
  pick: ({ art, hit }) => ({ color: art.cells[hit.cell]?.[hit.index] ?? 0 }),
  select: () => ({}),
  mirror: ({ art, hit, fresh }) => (fresh ? { art: mirrorCell(art, hit.cell) } : {}),
};

const applyTool = (input: ToolInput): ToolResult => ACTIONS[input.tool](input);

export { applyTool };
