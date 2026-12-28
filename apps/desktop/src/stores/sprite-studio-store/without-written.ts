/* @layer renderer-stores @kind logic */
import type { StudioDrafts } from './sprite-studio-store.type';

const withoutWritten = (drafts: StudioDrafts, written: StudioDrafts): StudioDrafts =>
  Object.fromEntries(Object.entries(drafts).filter(([id, draft]) => !(draft.saved && written[id] === draft)));

export { withoutWritten };
