/* @layer renderer-components @kind constants */
import type { PartMaterial, PartOutline, PartShape } from '@rotp/game-core';
import type { GroundMode, StagePicture, StageTool } from '@app/stores/light-stage-store';

const STAGE_TOOLS: readonly StageTool[] = ['select', 'object', 'tiles', 'outline', 'ground', 'lamp'];
const STAGE_PICTURES: readonly StagePicture[] = ['light', 'plain', 'height'];
const GROUND_MODES: readonly GroundMode[] = ['brush', 'fill', 'slope', 'erase'];
const PART_SHAPES: readonly PartShape[] = ['block', 'roof', 'round', 'upright', 'flat'];
const PART_OUTLINES: readonly PartOutline[] = ['pixels', 'box', 'oval'];
const PART_MATERIALS: readonly PartMaterial[] = ['solid', 'leaves', 'water', 'glow'];
const OBJECT_PANEL_WIDTH = 300;
const DETAIL_PANEL_WIDTH = 340;
const ZOOM_MIN = 0.4;
const ZOOM_MAX = 12;
const ZOOM_RATE = 1.0015;
const HANDLE_PX = 9;
const SUN_RADIUS_PX = 52;
const SUN_MARGIN_PX = 76;
const READ_EVERY_MS = 300;
const LAMP_PICK_PX = 10;
const SIDE_SCALE = 4;
const LONGEST_FRONT = 96;
const LONGEST_REACH = 200;
const TOOL_KEYS: Readonly<Record<string, StageTool>> = { 1: 'select', 2: 'object', 3: 'tiles', 4: 'outline', 5: 'ground', 6: 'lamp' };
const ARROWS: Readonly<Record<string, readonly [number, number]>> = {
  ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1],
};

export {
  ARROWS, DETAIL_PANEL_WIDTH, GROUND_MODES, HANDLE_PX, LAMP_PICK_PX, LONGEST_FRONT, LONGEST_REACH, OBJECT_PANEL_WIDTH, PART_MATERIALS,
  PART_OUTLINES, PART_SHAPES, READ_EVERY_MS, SIDE_SCALE, STAGE_PICTURES, STAGE_TOOLS, SUN_MARGIN_PX, SUN_RADIUS_PX, TOOL_KEYS, ZOOM_MAX,
  ZOOM_MIN, ZOOM_RATE,
};
