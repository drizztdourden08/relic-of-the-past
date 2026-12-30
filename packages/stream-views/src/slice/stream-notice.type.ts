/* @layer shared-types @kind types */
import type { HudNoticeValues } from '@rotp/hud';

interface StreamNoticePart { text: string; tone?: string }

interface StreamCard { checkId: string; item: string | null; foreignItem: string | null; picture: string | null }

interface StreamNotice {
  id: string;
  kind: string;
  text: string;
  parts: readonly StreamNoticePart[];
  values?: HudNoticeValues;
  card?: StreamCard;
  more?: readonly string[];
}

export type { StreamCard, StreamNotice, StreamNoticePart };
