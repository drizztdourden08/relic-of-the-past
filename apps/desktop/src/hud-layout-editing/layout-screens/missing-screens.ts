/* @layer renderer-components @kind logic */
import { BUILT_IN_LAYOUTS } from '@rotp/hud';
import { SCREEN_KINDS } from './layout-screens.constants';
import type { HudLayout } from '@rotp/hud';
import type { ScreenKind } from './layout-screens.type';

interface MissingScreen { kind: ScreenKind; sources: readonly HudLayout[] }

const missingScreens = (layout: HudLayout): readonly MissingScreen[] => SCREEN_KINDS
  .filter(({ slot }) => layout[slot] === undefined)
  .map((kind) => ({ kind, sources: BUILT_IN_LAYOUTS.filter((source) => source[kind.slot] !== undefined) }));

export { missingScreens };
