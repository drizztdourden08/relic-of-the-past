/* @layer renderer-app @kind types */
import type { ActionEffect } from './action-scene.type';
import type { LinkStatus } from './link-status.type';

interface ActionNeed {
  holds: (link: LinkStatus) => boolean;
  refusal: string;
}

interface ActionGoal {
  effects: readonly ActionEffect[];
  miss: string;
}

export type { ActionGoal, ActionNeed };
