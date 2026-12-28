/* @layer renderer-components @kind logic */
import { rebasedArt } from './rebased-art';
import { sameArt } from './same-art';
import { HISTORY_LIMIT } from './studio-art.constants';
import type { ArtHistory, StudioArt } from './studio-art.type';

type HistoryStep =
  | { type: 'saved'; art: StudioArt }
  | { type: 'commit'; art: StudioArt }
  | { type: 'amend'; art: StudioArt }
  | { type: 'undo' }
  | { type: 'redo' };

const undo = (history: ArtHistory): ArtHistory => {
  const previous = history.past.at(-1);
  if (!previous) return history;
  return { ...history, past: history.past.slice(0, -1), present: previous, future: [history.present, ...history.future] };
};

const redo = (history: ArtHistory): ArtHistory => {
  const [next, ...future] = history.future;
  if (!next) return history;
  return { ...history, past: [...history.past, history.present], present: next, future };
};

const onSaved = (history: ArtHistory, art: StudioArt): ArtHistory => {
  const present = rebasedArt(history.present, history.saved, art);
  if (history.past.length === 0 || sameArt(present, art)) return { saved: art, past: [], present: art, future: [] };
  return { ...history, saved: art, present, future: [] };
};

const artHistory = (history: ArtHistory, step: HistoryStep): ArtHistory => {
  switch (step.type) {
    case 'saved': return onSaved(history, step.art);
    case 'commit': return { ...history, past: [...history.past, history.present].slice(-HISTORY_LIMIT), present: step.art, future: [] };
    case 'amend': return { ...history, present: step.art };
    case 'undo': return undo(history);
    default: return redo(history);
  }
};

export { artHistory };
