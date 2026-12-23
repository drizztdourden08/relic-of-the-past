/* @layer renderer-components @kind logic */
import { freshName } from '../field-values';
import { pagePathsOf, valueAt } from '../layout-roots';
import { newContainer } from '../new-node';
import type { HudLayout, HudPage } from '@rotp/hud';

const blankPage = (layout: HudLayout, title: string): HudPage & Record<string, unknown> => ({
  id: freshName('page', pagePathsOf(layout).map((path) => String(valueAt(layout, [...path, 'id'])))),
  title,
  root: {
    ...newContainer('column'),
    justify: 'center',
    align: 'center',
    size: { w: 'fill', h: 'fill' },
  },
});

export { blankPage };
