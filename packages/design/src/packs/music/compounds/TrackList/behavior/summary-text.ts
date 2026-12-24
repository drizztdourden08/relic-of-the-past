/* @layer renderer-components @kind logic */
import type { PackSummaryLine, TrackListWords } from '../TrackList.type';

const summaryText = (summary: PackSummaryLine, words: TrackListWords): string => [
  words.trackCount(summary.tracks),
  words.soundCount(summary.sounds),
  words.fileCount(summary.files),
  ...(summary.deluxe ? [words.deluxe] : []),
].join(' · ');

export { summaryText };
