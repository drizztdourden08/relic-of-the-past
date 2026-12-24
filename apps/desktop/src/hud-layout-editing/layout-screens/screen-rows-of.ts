/* @layer renderer-components @kind logic */
import { SCREEN_KEY, pagePathsOf, valueAt } from '../layout-roots';
import { wordsAt } from '../words-text';
import { PAGE_ICON, PLAY_ICON, SCREEN_KINDS } from './layout-screens.constants';
import { pagePlaceOf } from './page-place-of';
import type { HudLayout, HudWords } from '@rotp/hud';
import type { RootPath } from '../layout-roots';
import type { Translate } from '../translate.type';
import type { ScreenRow } from './layout-screens.type';

interface RowsInput { layout: HudLayout; t: Translate; say: (words: HudWords) => string }

const pageRow = ({ layout, say }: RowsInput, path: RootPath): ScreenRow => ({
  key: [...path, 'root'].join('.'),
  depth: (path.length - 1) / 2,
  name: wordsAt(layout, [...path, 'title'], say) || String(valueAt(layout, [...path, 'id']) ?? ''),
  icon: PAGE_ICON,
  page: pagePlaceOf(layout, path),
});

const screenRowsOf = (input: RowsInput): readonly ScreenRow[] => {
  const { layout, t } = input;
  const kinds = SCREEN_KINDS
    .filter(({ slot }) => layout[slot] !== undefined)
    .map(({ slot, key, label, hint, icon }) => ({ key, depth: 0, name: t(label), hint: t(hint), icon, slot }));
  return [
    { key: SCREEN_KEY, depth: 0, name: t('hud-editor:root.screen'), hint: t('hud-editor:screens.hint.screen'), icon: PLAY_ICON },
    ...kinds,
    ...pagePathsOf(layout).map((path) => pageRow(input, path)),
  ];
};

export { screenRowsOf };
