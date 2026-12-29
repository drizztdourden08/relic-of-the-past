/* @layer shared-types @kind types */
import type { StreamCard } from './stream-notice.type';

interface TrackerArea { name: string; taken: number; total: number }

interface TrackerSlice {
  items: readonly string[];
  taken: number;
  total: number;
  areas: readonly TrackerArea[];
  cards: readonly StreamCard[];
}

export type { TrackerArea, TrackerSlice };
