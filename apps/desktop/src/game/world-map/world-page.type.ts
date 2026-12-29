/* @layer renderer-lib @kind types */
import type { HudMenuData } from '@rotp/hud';
import type { HudWorldView } from '@app/compounds/HudWorldMap';

interface WorldPage { numbers: HudMenuData['numbers']; view: HudWorldView }

export type { WorldPage };
