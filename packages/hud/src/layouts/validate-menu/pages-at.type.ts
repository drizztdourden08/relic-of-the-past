/* @layer shared-hud @kind types */
import type { HudPage } from '../../types/hud-menu';

type PageFields = Omit<HudPage, 'root' | 'pages'>;

export type { PageFields };
