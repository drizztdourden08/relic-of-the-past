/* @layer renderer-components @kind logic */
import { bagsOf } from '../field-values';
import { valueAt } from '../layout-roots';
import type { HudLayout } from '@rotp/hud';
import type { FieldBag } from '../field-values';
import type { RootPath } from '../layout-roots';

const pagesAt = (layout: HudLayout, list: RootPath): readonly FieldBag[] => bagsOf(valueAt(layout, list));

export { pagesAt };
