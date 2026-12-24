/* @layer renderer-app @kind types */
import type { DevCore } from '@rotp/game-core';
import type { ButtonPlay, Pad } from './hand-play.type';

interface ActionOrder {
  core: DevCore;
  pad: Pad;
  action: string;
  play: ButtonPlay;
}

export type { ActionOrder };
