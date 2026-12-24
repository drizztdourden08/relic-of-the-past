/* @layer renderer-components @kind logic */
import type { NamesPackViewerWords, RenameRow } from '../../NamesPackViewer.type';

const rowNote = ({ label, value, menuOnly, original, isNew }: RenameRow, words: NamesPackViewerWords): string => {
  if (menuOnly) return words.menuOnly(original ?? label);
  if (isNew) return words.added(label);
  if (original === null) return label;
  return original === value ? words.same : words.changed(original);
};

export { rowNote };
