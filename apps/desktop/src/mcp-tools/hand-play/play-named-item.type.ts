/* @layer renderer-app @kind types */
import type { DevToolResult } from '../dev-tools/dev-tools.type';
import type { Pad } from './hand-play.type';

interface ItemPads {
  menu: Pad;
  play: Pad;
}

interface NamedItem {
  item: string;
  direction: string | undefined;
  frames: number;
  then: number;
}

type ItemReport = DevToolResult & { item?: string; selectedSlot?: number; partial?: boolean };

export type { ItemPads, ItemReport, NamedItem };
