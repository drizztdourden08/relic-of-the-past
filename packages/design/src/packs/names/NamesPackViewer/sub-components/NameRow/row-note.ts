/* @layer renderer-components @kind logic */
import type { NamesPackViewerWords, RenameRow } from '../../NamesPackViewer.type';

const rowNote = ({ label, value, original, isNew }: RenameRow, words: NamesPackViewerWords): string => {
  if (isNew) return words.added(label);
  if (original === null) return label;
  return original === value ? words.same : words.changed(original);
};

export { rowNote };
