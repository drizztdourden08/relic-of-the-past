/* @layer renderer-components @kind logic */
import { screenRowsOf } from '@app/hud-layout-editing/layout-screens';
import type { ShipTools } from './ship-list.type';

const screenName = ({ layout, t, say }: ShipTools, screen: string): string | undefined => {
  const row = screenRowsOf({ layout, t, say }).find(({ key }) => key === screen);
  return row?.page ? t('hud-editor:root.page', { name: row.name }) : row?.name;
};

export { screenName };
