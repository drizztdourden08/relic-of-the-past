/* @layer renderer-components @kind logic */
import { BUILT_IN_LAYOUTS, isLargeLayout } from '@rotp/hud';
import { SCREEN_KINDS } from './layout-screens.constants';
import type { HudLayout } from '@rotp/hud';
import type { MissingScreen } from './missing-screens.type';

const sourcesFor = ({ id, basedOn = id }: HudLayout): readonly HudLayout[] =>
  BUILT_IN_LAYOUTS.filter((source) => isLargeLayout(basedOn) || !isLargeLayout(source.id));

const missingScreens = (layout: HudLayout): readonly MissingScreen[] => SCREEN_KINDS
  .filter(({ slot }) => layout[slot] === undefined)
  .map((kind) => ({ kind, sources: sourcesFor(layout).filter((source) => source[kind.slot] !== undefined) }));

export { missingScreens };
