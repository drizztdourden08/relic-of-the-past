/* @layer renderer-components @kind types */
import type { HudLayout } from '@rotp/hud';
import type { ScreenKind } from './layout-screens.type';

interface MissingScreen { kind: ScreenKind; sources: readonly HudLayout[] }

export type { MissingScreen };
