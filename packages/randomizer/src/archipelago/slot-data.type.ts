/* @layer shared-game @kind types */
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { TelepathicHint } from '../world/telepathic-hints';

interface RotpPreRolled {
  pondDemands?: unknown;
  shopPrices?: unknown;
  capacity?: unknown;
  deliverable?: unknown;
}

interface RotpSlotData {
  worldVersion: string;
  seed?: string;
  options: Record<string, string | number | boolean>;
  medallions: { mire: string; turtleRock: string };
  preRolled?: RotpPreRolled;
  telepathicHints?: readonly TelepathicHint[];
  deathLink: boolean;
}

type ParsedSlotData =
  | { kind: 'ok'; slotData: RotpSlotData }
  | { kind: 'malformed' }
  | { kind: 'version'; message: Message };

export type { ParsedSlotData, RotpPreRolled, RotpSlotData };
