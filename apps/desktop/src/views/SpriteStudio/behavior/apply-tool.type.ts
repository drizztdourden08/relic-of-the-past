/* @layer renderer-components @kind types */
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

export type { ToolInput, ToolResult };
