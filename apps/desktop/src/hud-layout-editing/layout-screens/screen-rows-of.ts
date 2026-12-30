/* @layer renderer-components @kind logic */
import { SCREEN_KEY, pagePathsOf, panelPathsOf, valueAt } from '../layout-roots';
import { wordsAt } from '../words-text';
import { FILES_SLOT, PAGE_ICON, PANEL_ICON, PLAY_ICON, SCREEN_KINDS } from './layout-screens.constants';
import { pagePlaceOf } from './page-place-of';
import { rootKeyOf } from './root-key-of';
import type { RootPath } from '../layout-roots';
import type { ScreenRow } from './layout-screens.type';
import type { RowsInput } from './screen-rows-of.type';

const pageRow = ({ layout, say }: RowsInput, path: RootPath): ScreenRow => ({
  key: rootKeyOf(path),
  depth: (path.length - 1) / 2,
  name: wordsAt(layout, [...path, 'title'], say) || String(valueAt(layout, [...path, 'id']) ?? ''),
  icon: PAGE_ICON,
  page: pagePlaceOf(layout, path),
});

const screenRowsOf = (input: RowsInput): readonly ScreenRow[] => {
  const { layout, t } = input;
  const kindRows = (isFiles: boolean): ScreenRow[] => SCREEN_KINDS
    .filter(({ slot }) => layout[slot] !== undefined && (slot === FILES_SLOT) === isFiles)
    .map(({ slot, key, label, hint, icon }) => ({ key, depth: 0, name: t(label), hint: t(hint), icon, slot }));
  const pageRows = (isFiles: boolean): ScreenRow[] => pagePathsOf(layout)
    .filter(([slot]) => (slot === FILES_SLOT) === isFiles).map((path) => pageRow(input, path));
  return [
    { key: SCREEN_KEY, depth: 0, name: t('hud-editor:root.screen'), hint: t('hud-editor:screens.hint.screen'), icon: PLAY_ICON },
    ...kindRows(false),
    ...pageRows(false),
    ...panelPathsOf(layout).map((path, at) => ({
      key: rootKeyOf(path), depth: 1, name: String(valueAt(layout, [...path, 'id']) ?? ''),
      hint: t('hud-editor:screens.hint.panel'), icon: PANEL_ICON, panel: at,
    })),
    ...kindRows(true),
    ...pageRows(true),
  ];
};

export { screenRowsOf };
