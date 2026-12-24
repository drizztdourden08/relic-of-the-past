/* @layer renderer-components @kind logic */
import { withLayoutValue } from '../layout-roots';
import type { HudLayout } from '@rotp/hud';
import type { FieldBag } from '../field-values';
import type { RootPath } from '../layout-roots';

const withPages = (layout: HudLayout, list: RootPath, pages: readonly FieldBag[]): HudLayout =>
  withLayoutValue(layout, list, pages.length === 0 && list.length > 2 ? undefined : pages);

export { withPages };
