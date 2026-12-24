/* @layer renderer-hud @kind types */
import type { Message } from '@drizztdourden08/brock-core/i18n';

interface HudItemTexts {
  name: string;
  rule: string;
  text: string;
}

interface HudItemHead {
  name: Message;
  rule: Message;
}

type HudItemLines = HudItemHead & ({ text: Message } | { place: Message });

type HudItemLineTable = Readonly<Record<string, HudItemLines>>;

type HudItemVariantTable = Readonly<Record<string, Readonly<Record<number, HudItemLines>>>>;

export type { HudItemLineTable, HudItemLines, HudItemTexts, HudItemVariantTable };
