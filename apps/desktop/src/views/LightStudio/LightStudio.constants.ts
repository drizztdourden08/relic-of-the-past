/* @layer renderer-components @kind constants */
import type { GlowEffect, PartMaterial, PartOutline, PartShape } from '@rotp/game-core';
import type { GroundMode, StagePicture, StageTool } from '@app/stores/light-stage-store';

const STAGE_TOOLS: readonly StageTool[] = ['select', 'object', 'tiles', 'outline', 'ground', 'lamp'];
const STAGE_PICTURES: readonly StagePicture[] = ['light', 'plain', 'height'];
const GROUND_MODES: readonly GroundMode[] = ['brush', 'fill', 'slope', 'sky', 'erase'];
const AREA_MODES: ReadonlySet<GroundMode> = new Set(['fill', 'sky']);
const PART_SHAPES: readonly PartShape[] = ['block', 'roof', 'round', 'upright', 'flat', 'stepped'];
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
const LONGEST_FRONT = 96;
const LONGEST_REACH = 200;
const WIDEST_GLOW = 32;
const GLOW_EFFECTS: readonly GlowEffect[] = ['soft', 'gem', 'fire', 'frost', 'spark'];
const TOOL_KEYS: Readonly<Record<string, StageTool>> = { 1: 'select', 2: 'object', 3: 'tiles', 4: 'outline', 5: 'ground', 6: 'lamp' };
const ARROWS: Readonly<Record<string, readonly [number, number]>> = {
  ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1],
};

const LOWEST = -24;
const HIGHEST = 96;
const LOW_COLOR = [22, 26, 62] as const;
const MIDDLE_COLOR = [70, 122, 140] as const;
const HIGH_COLOR = [255, 226, 150] as const;

const SUN_HIGHEST = 90;
const SUN_LOWEST = 8;
const DEGREE = Math.PI / 180;

const MIN_SIDE = 2;

const COARSE = 8;

const LABEL_ZOOM = 2.4;

const GROUND_VALUES = { brush: 'level', fill: 'level', slope: null, sky: 'sky', erase: 'none' } as const;

const SIDE_MARGIN = 8;
const SIDE_SMALLEST = 32;

export {
  AREA_MODES, ARROWS, COARSE, DEGREE, DETAIL_PANEL_WIDTH, GLOW_EFFECTS, GROUND_MODES, GROUND_VALUES, HANDLE_PX, HIGHEST, HIGH_COLOR, LABEL_ZOOM, LAMP_PICK_PX,
  LONGEST_FRONT, LONGEST_REACH, LOWEST, LOW_COLOR, MIDDLE_COLOR, MIN_SIDE, OBJECT_PANEL_WIDTH, PART_MATERIALS, PART_OUTLINES,
  PART_SHAPES, READ_EVERY_MS, SIDE_MARGIN, SIDE_SMALLEST, STAGE_PICTURES, STAGE_TOOLS, SUN_HIGHEST, SUN_LOWEST, SUN_MARGIN_PX,
  SUN_RADIUS_PX, TOOL_KEYS, WIDEST_GLOW, ZOOM_MAX, ZOOM_MIN, ZOOM_RATE,
};
