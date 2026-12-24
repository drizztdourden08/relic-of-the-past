/* @layer renderer-components @kind logic */
import { layoutLabel } from '../layout-label';
import { missingScreens } from './missing-screens';
import { addScreen } from './screen-edits';
import type { MenuGroup } from '@drizztdourden08/tessera/composites';
import type { HudLayout } from '@rotp/hud';
import type { Translate } from '../translate.type';
import type { RunChange } from './layout-screens.type';

const addScreenGroups = (layout: HudLayout, t: Translate, run: RunChange): readonly MenuGroup[] =>
  missingScreens(layout).map(({ kind, sources }) => ({
    id: kind.slot,
    label: t(kind.label),
    items: sources.map((source) => ({
      id: `${kind.slot}-${source.id}`,
      icon: kind.icon,
      label: t('hud-editor:screens.from', { name: layoutLabel(source, t) }),
      onSelect: () => run(addScreen(kind.slot, source), kind.key),
    })),
  }));

export { addScreenGroups };
