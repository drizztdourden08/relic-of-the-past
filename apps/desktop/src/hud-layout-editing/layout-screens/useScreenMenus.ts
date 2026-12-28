/* @layer renderer-components @kind hook */
import { useT } from '@drizztdourden08/brock-react';
import { bagsOf } from '../field-values';
import { PANELS_PATH, valueAt } from '../layout-roots';
import { addPage } from './add-page';
import { addPanel } from './add-panel';
import { addScreenGroups } from './add-screen-groups';
import { pageMoves } from './page-moves';
import { removePage } from './remove-page';
import { removePanel } from './remove-panel';
import { removeScreen } from './remove-screen';
import { rootKeyOf } from './root-key-of';
import type { MenuGroup, MenuNode } from '@drizztdourden08/tessera/composites';
import type { LayoutChange, RootPath } from '../layout-roots';
import type { PagePlace, RunChange, ScreenRow } from './layout-screens.type';
import type { ScreenMenusInput } from './screen-menus.type';

const useScreenMenus = (input: ScreenMenusInput) => {
  const t = useT();
  const { layout, apply, open } = input;
  const pagesIn = (list: RootPath): number => bagsOf(valueAt(layout, list)).length;

  const run: RunChange = (change, key) => {
    apply(change);
    open(key);
  };

  const insertPage = (list: RootPath): void =>
    run(addPage(list, t('hud-editor:screens.new-page')), rootKeyOf([...list, pagesIn(list)]));

  const removal = (name: string, change: LayoutChange): MenuGroup => ({
    id: 'remove',
    items: [{
      id: 'remove', kind: 'confirm', tone: 'danger', icon: 'trash-2',
      label: t('hud-editor:screens.remove', { name }),
      confirm: t('hud-editor:screens.remove-confirm'),
      onSelect: () => apply(change),
    }],
  });

  const moveItems = (place: PagePlace): MenuNode[] =>
    pageMoves(place, pagesIn([...place.list, place.index - 1, 'pages']))
      .map(({ id, label, allowed, change, lands }) => ({
        id, label: t(label), disabled: !allowed, onSelect: () => run(change, rootKeyOf(lands)),
      }));

  const insideItem = (place: PagePlace): MenuNode => ({
    id: 'inside', icon: 'plus', label: t('hud-editor:screens.page.add-inside'),
    onSelect: () => insertPage([...place.path, 'pages']),
  });

  const insertPanel = (): void => run(addPanel, rootKeyOf([...PANELS_PATH, layout.menu?.panels?.length ?? 0]));

  const groupsFor = ({ name, page, panel, slot }: ScreenRow): readonly MenuGroup[] => {
    if (panel !== undefined) return [removal(name, removePanel(panel))];
    if (page) return [{ id: 'move', items: moveItems(page) }, { id: 'add', items: [insideItem(page)] }, removal(name, removePage(page))];
    return slot ? [removal(name, removeScreen(slot))] : [];
  };

  return { groupsFor, addGroups: addScreenGroups(layout, t, run), insertPage, insertPanel };
};

export { useScreenMenus };
