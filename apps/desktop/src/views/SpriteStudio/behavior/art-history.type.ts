/* @layer renderer-components @kind types */
import type { StudioArt } from './studio-art.type';

type HistoryStep =
  | { type: 'saved'; art: StudioArt }
  | { type: 'commit'; art: StudioArt }
  | { type: 'amend'; art: StudioArt }
  | { type: 'undo' }
  | { type: 'redo' };

export type { HistoryStep };
