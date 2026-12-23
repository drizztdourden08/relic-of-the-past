/* @layer renderer-components @kind logic */
import { screenRowsOf } from '../layout-screens';
import type { PlaceNaming } from './place-name.type';

const screenName = ({ layout, t, say }: PlaceNaming, screen: string): string | undefined => {
  const row = screenRowsOf({ layout, t, say }).find(({ key }) => key === screen);
  return row?.page ? t('hud-editor:root.page', { name: row.name }) : row?.name;
};

export { screenName };
