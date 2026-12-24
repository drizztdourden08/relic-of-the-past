/* @layer renderer-app @kind types */
import type { Point } from '@rotp/game-core';

interface ActionScene {
  key: string;
  world: Point;
  changing: boolean;
  dialogueOpen: boolean;
  carrying: boolean;
  pickup: boolean;
}

type ActionEffect =
  | 'screen-change' | 'item' | 'dialogue' | 'dialogue-closed' | 'lifted' | 'released' | 'moved' | 'none';

export type { ActionEffect, ActionScene };
